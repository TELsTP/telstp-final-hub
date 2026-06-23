# Telemedicine Portal Hub - System Architecture Design

## Project Overview

The Telemedicine Portal Hub is a comprehensive platform designed to provide medical assistance to underserved populations in Egypt and beyond. The system consists of two main portals:

1. **My-wellnessAi** - Patient Portal (inspired by docai.live)
2. **My-AssisstAi** - Doctor Portal (inspired by medcol.io)

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Layer                           │
├─────────────────────────────────────────────────────────────┤
│  My-wellnessAi Portal    │    My-AssisstAi Portal          │
│  (Patient Interface)     │    (Doctor Interface)           │
│  - React.js              │    - React.js                   │
│  - Responsive Design     │    - Professional Dashboard     │
│  - Arabic/English        │    - Medical Tools              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway Layer                        │
├─────────────────────────────────────────────────────────────┤
│  - Authentication & Authorization                           │
│  - Rate Limiting                                           │
│  - Request Routing                                         │
│  - CORS Handling                                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend Services Layer                    │
├─────────────────────────────────────────────────────────────┤
│  Node.js/Express.js Application Server                     │
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │  Patient Service │  │  Doctor Service │                 │
│  │  - Symptom Check │  │  - Diagnosis    │                 │
│  │  - Health Advice │  │  - Research     │                 │
│  │  - Records Mgmt  │  │  - Protocols    │                 │
│  └─────────────────┘  └─────────────────┘                 │
│                                                             │
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │   AI Service    │  │   Auth Service  │                 │
│  │  - OpenAI API   │  │  - JWT Tokens   │                 │
│  │  - Medical KB   │  │  - User Mgmt    │                 │
│  │  - Continuous   │  │  - Role-based   │                 │
│  │    Learning     │  │    Access       │                 │
│  └─────────────────┘  └─────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer                               │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │   MongoDB       │  │   Redis Cache   │                 │
│  │  - User Data    │  │  - Sessions     │                 │
│  │  - Medical Rec  │  │  - AI Responses │                 │
│  │  - AI Logs      │  │  - Temp Data    │                 │
│  └─────────────────┘  └─────────────────┘                 │
│                                                             │
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │  Medical KB     │  │  File Storage   │                 │
│  │  - Protocols    │  │  - Documents    │                 │
│  │  - Guidelines   │  │  - Images       │                 │
│  │  - Research     │  │  - Reports      │                 │
│  └─────────────────┘  └─────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 External Integrations                       │
├─────────────────────────────────────────────────────────────┤
│  - OpenAI API (GPT-4, GPT-3.5)                            │
│  - Medical Databases (PubMed, WHO, etc.)                   │
│  - Firebase Integration                                     │
│  - SMS/Email Services                                       │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Backend
- **Runtime**: Node.js 20.x
- **Framework**: Express.js
- **Database**: MongoDB (Primary), Redis (Cache)
- **Authentication**: JWT (JSON Web Tokens)
- **AI Integration**: OpenAI API
- **File Storage**: Local filesystem with cloud backup option

### Frontend
- **Framework**: React.js 18.x
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Internationalization**: i18next (Arabic/English)

### DevOps & Deployment
- **Containerization**: Docker
- **Process Manager**: PM2
- **Reverse Proxy**: Nginx
- **SSL**: Let's Encrypt
- **Monitoring**: Custom logging system




## Database Schema Design

### MongoDB Collections

#### 1. Users Collection
```javascript
{
  _id: ObjectId,
  email: String,
  password: String, // hashed
  role: String, // "patient" | "doctor" | "admin"
  profile: {
    firstName: String,
    lastName: String,
    dateOfBirth: Date,
    gender: String,
    phone: String,
    address: {
      street: String,
      city: String,
      governorate: String,
      country: String
    },
    language: String, // "ar" | "en"
    avatar: String // file path
  },
  medicalProfile: {
    // For patients
    allergies: [String],
    chronicConditions: [String],
    medications: [String],
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    },
    // For doctors
    specialization: String,
    licenseNumber: String,
    hospital: String,
    experience: Number,
    certifications: [String]
  },
  preferences: {
    notifications: Boolean,
    dataSharing: Boolean,
    language: String
  },
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date,
  isActive: Boolean
}
```

#### 2. Medical Records Collection
```javascript
{
  _id: ObjectId,
  patientId: ObjectId, // Reference to Users
  doctorId: ObjectId, // Reference to Users (optional)
  type: String, // "consultation" | "lab_result" | "prescription" | "diagnosis"
  title: String,
  description: String,
  symptoms: [String],
  diagnosis: String,
  treatment: String,
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String
  }],
  attachments: [{
    filename: String,
    filepath: String,
    fileType: String,
    uploadDate: Date
  }],
  aiAnalysis: {
    confidence: Number,
    recommendations: [String],
    riskLevel: String, // "low" | "medium" | "high"
    followUpRequired: Boolean
  },
  createdAt: Date,
  updatedAt: Date,
  isPrivate: Boolean
}
```

#### 3. AI Conversations Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // Reference to Users
  sessionId: String,
  portal: String, // "wellness" | "assist"
  messages: [{
    role: String, // "user" | "assistant"
    content: String,
    timestamp: Date,
    metadata: {
      confidence: Number,
      sources: [String],
      processingTime: Number
    }
  }],
  context: {
    medicalHistory: [ObjectId], // References to Medical Records
    currentSymptoms: [String],
    urgencyLevel: String
  },
  summary: String,
  recommendations: [String],
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean
}
```

#### 4. Medical Knowledge Base Collection
```javascript
{
  _id: ObjectId,
  category: String, // "protocol" | "guideline" | "research" | "drug_info"
  title: String,
  content: String,
  tags: [String],
  source: String,
  author: String,
  publishDate: Date,
  lastUpdated: Date,
  language: String,
  icdCodes: [String],
  specialties: [String],
  evidenceLevel: String, // "A" | "B" | "C" | "D"
  isActive: Boolean,
  downloadCount: Number,
  rating: Number
}
```

#### 5. System Logs Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  action: String,
  endpoint: String,
  method: String,
  statusCode: Number,
  responseTime: Number,
  userAgent: String,
  ipAddress: String,
  errorMessage: String,
  timestamp: Date,
  metadata: Object
}
```

#### 6. AI Training Data Collection
```javascript
{
  _id: ObjectId,
  conversationId: ObjectId,
  userFeedback: {
    rating: Number, // 1-5
    helpful: Boolean,
    comments: String
  },
  aiResponse: String,
  correctResponse: String, // If provided by medical professional
  category: String,
  isTrainingData: Boolean,
  reviewedBy: ObjectId, // Reference to doctor who reviewed
  createdAt: Date
}
```

### Redis Cache Structure

#### Session Management
```
session:{sessionId} -> {
  userId: ObjectId,
  role: String,
  lastActivity: timestamp,
  preferences: Object
}
```

#### AI Response Cache
```
ai_cache:{hash} -> {
  response: String,
  confidence: Number,
  timestamp: Date,
  ttl: 3600 // 1 hour
}
```

#### Rate Limiting
```
rate_limit:{userId}:{endpoint} -> {
  count: Number,
  resetTime: timestamp
}
```

## API Endpoints Design

### Authentication Endpoints
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
POST /api/auth/forgot-password
POST /api/auth/reset-password
GET  /api/auth/verify-email
```

### Patient Portal (My-wellnessAi) Endpoints
```
GET    /api/wellness/profile
PUT    /api/wellness/profile
POST   /api/wellness/chat
GET    /api/wellness/chat/history
POST   /api/wellness/symptoms/check
GET    /api/wellness/records
POST   /api/wellness/records
PUT    /api/wellness/records/:id
DELETE /api/wellness/records/:id
POST   /api/wellness/upload
GET    /api/wellness/recommendations
POST   /api/wellness/feedback
```

### Doctor Portal (My-AssisstAi) Endpoints
```
GET    /api/assist/profile
PUT    /api/assist/profile
POST   /api/assist/diagnosis
POST   /api/assist/research
GET    /api/assist/protocols
GET    /api/assist/protocols/:id
POST   /api/assist/protocols/search
GET    /api/assist/guidelines
GET    /api/assist/patients (if managing patients)
GET    /api/assist/analytics
POST   /api/assist/case-review
GET    /api/assist/knowledge-base
POST   /api/assist/knowledge-base/contribute
```

### Admin Endpoints
```
GET    /api/admin/users
GET    /api/admin/analytics
GET    /api/admin/logs
POST   /api/admin/knowledge-base
PUT    /api/admin/knowledge-base/:id
DELETE /api/admin/knowledge-base/:id
GET    /api/admin/ai-training
POST   /api/admin/ai-training/review
```

### AI Service Endpoints (Internal)
```
POST   /api/ai/chat
POST   /api/ai/diagnosis
POST   /api/ai/research
POST   /api/ai/analyze-document
POST   /api/ai/generate-summary
GET    /api/ai/knowledge-search
POST   /api/ai/feedback
```


## Security Architecture

### Data Protection
- **Encryption at Rest**: AES-256 encryption for sensitive data
- **Encryption in Transit**: TLS 1.3 for all communications
- **HIPAA Compliance**: Strict adherence to HIPAA guidelines
- **GDPR Compliance**: Full compliance with European data protection regulations
- **Data Anonymization**: Personal identifiers removed from AI training data

### Authentication & Authorization
- **JWT Tokens**: Secure token-based authentication
- **Role-Based Access Control (RBAC)**: Different permissions for patients, doctors, and admins
- **Multi-Factor Authentication**: Optional 2FA for enhanced security
- **Session Management**: Secure session handling with automatic timeout

### API Security
- **Rate Limiting**: Prevent abuse and ensure fair usage
- **Input Validation**: Comprehensive validation of all inputs
- **SQL Injection Prevention**: Parameterized queries and input sanitization
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **API Key Management**: Secure handling of external API keys

## AI Integration Architecture

### OpenAI Integration
```javascript
// AI Service Configuration
const aiConfig = {
  provider: 'openai',
  models: {
    chat: 'gpt-4-turbo',
    analysis: 'gpt-4',
    embedding: 'text-embedding-ada-002'
  },
  maxTokens: {
    wellness: 2000,
    assist: 4000
  },
  temperature: 0.3, // Conservative for medical advice
  systemPrompts: {
    wellness: 'You are a medical AI assistant...',
    assist: 'You are a clinical decision support AI...'
  }
}
```

### Continuous Learning System
```javascript
// Learning Pipeline
const learningPipeline = {
  dataCollection: {
    userInteractions: true,
    feedbackScores: true,
    correctionsByDoctors: true
  },
  dataProcessing: {
    anonymization: true,
    qualityFiltering: true,
    biasDetection: true
  },
  modelUpdating: {
    frequency: 'weekly',
    validationRequired: true,
    rollbackCapability: true
  }
}
```

### Medical Knowledge Base Integration
- **PubMed API**: Access to latest medical research
- **WHO Guidelines**: Integration with World Health Organization protocols
- **Local Medical Protocols**: Egyptian medical standards and protocols
- **Drug Databases**: Comprehensive medication information
- **ICD-10 Codes**: International classification of diseases

## Firebase Integration Strategy

### Project Structure for TELsTP Integration
```
TELsTP/
├── tawas-now/
│   ├── telemedicine/
│   │   ├── wellness-portal/
│   │   │   ├── src/
│   │   │   ├── public/
│   │   │   └── package.json
│   │   ├── assist-portal/
│   │   │   ├── src/
│   │   │   ├── public/
│   │   │   └── package.json
│   │   ├── backend/
│   │   │   ├── functions/
│   │   │   ├── config/
│   │   │   └── package.json
│   │   └── shared/
│   │       ├── components/
│   │       ├── utils/
│   │       └── types/
│   └── firebase.json
```

### Firebase Services Integration
- **Authentication**: Firebase Auth for user management
- **Firestore**: Real-time database for chat and notifications
- **Cloud Functions**: Serverless functions for AI processing
- **Cloud Storage**: File storage for medical documents
- **Hosting**: Static site hosting for frontend
- **Analytics**: User behavior and system performance tracking

### Migration Strategy
1. **Phase 1**: Deploy standalone version for testing
2. **Phase 2**: Create Firebase-compatible package
3. **Phase 3**: Integrate with existing TELsTP structure
4. **Phase 4**: Full deployment within Firebase ecosystem

## Performance Optimization

### Caching Strategy
- **Redis Cache**: Frequently accessed data and AI responses
- **CDN**: Static assets and images
- **Database Indexing**: Optimized queries for fast retrieval
- **API Response Caching**: Cache non-sensitive API responses

### Scalability Considerations
- **Horizontal Scaling**: Load balancing across multiple servers
- **Database Sharding**: Distribute data across multiple databases
- **Microservices**: Separate services for different functionalities
- **Auto-scaling**: Automatic resource allocation based on demand

### Monitoring & Analytics
- **Real-time Monitoring**: System health and performance metrics
- **Error Tracking**: Comprehensive error logging and alerting
- **User Analytics**: Usage patterns and feature adoption
- **AI Performance**: Accuracy metrics and response times

## Deployment Architecture

### Development Environment
```
Local Development:
├── Node.js Backend (Port 3000)
├── React Frontend (Port 3001)
├── MongoDB (Port 27017)
├── Redis (Port 6379)
└── AI Service (Port 3002)
```

### Production Environment
```
Production Stack:
├── Nginx (Reverse Proxy)
├── PM2 (Process Manager)
├── Node.js Cluster
├── MongoDB Replica Set
├── Redis Cluster
└── SSL Termination
```

### Backup & Recovery
- **Database Backups**: Daily automated backups
- **File System Backups**: Regular backup of uploaded files
- **Configuration Backups**: Version-controlled configuration files
- **Disaster Recovery**: Multi-region backup strategy

This architecture ensures a robust, scalable, and secure telemedicine platform that can serve the needs of both patients and healthcare providers while maintaining the highest standards of data protection and medical accuracy.

