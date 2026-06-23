import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { text, voice = 'onyx', language = 'ar' } = await req.json()

    const openaiApiKey = Deno.env.get("OPENAI_API_KEY")
    if (!openaiApiKey) {
      return new Response(JSON.stringify({ error: "OPENAI_API_KEY not configured" }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    // Preprocess Arabic text for better pronunciation
    let processedText = text;
    if (language === 'ar') {
      processedText = text
        .replace(/صحة/g, 'صِحَّة')
        .replace(/طبيب/g, 'طَبِيب')
        .replace(/مريض/g, 'مَرِيض')
        .replace(/علاج/g, 'عِلاج')
        .replace(/دواء/g, 'دَوَاء')
        .replace(/،/g, '، ')
        .replace(/؛/g, '؛ ')
        .replace(/؟/g, '؟ ')
        .replace(/!/g, '! ');
    }

    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1-hd',
        input: processedText,
        voice: voice, // 'onyx' or 'nova' for Arabic
        response_format: 'mp3',
        speed: 0.9, // Slightly slower for clarity in medical advice
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      return new Response(JSON.stringify({ error: error.error?.message || 'TTS Error' }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    const audioBlob = await response.blob()
    
    return new Response(audioBlob, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'audio/mpeg',
      },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  }
})
