# LittleX Enhanced - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│                     (Next.js + React)                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   AI Writing │  │   Trending   │  │  Analytics   │      │
│  │  Assistant   │  │   Sidebar    │  │  Dashboard   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Content    │  │    Smart     │  │ Conversation │      │
│  │  Discovery   │  │    Replies   │  │   Threads    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP/REST
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                      API Routes Layer                        │
│                   (Next.js API Routes)                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  /api/content/*  /api/trending/*  /api/analytics/*          │
│  /api/discover/* /api/threads/*                              │
│                                                               │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP/JSON
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                      Backend Layer                           │
│                    (Jac Language)                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │              Walker Execution Engine               │     │
│  │                                                      │     │
│  │  • get_content_suggestions                          │     │
│  │  • auto_generate_hashtags                           │     │
│  │  • get_smart_replies                                │     │
│  │  • get_trending_topics                              │     │
│  │  • discover_content                                 │     │
│  │  • get_user_analytics                               │     │
│  │  • create_conversation_thread                       │     │
│  │  • predict_viral_content                            │     │
│  └────────────────────────────────────────────────────┘     │
│                            │                                  │
│                            │                                  │
│  ┌────────────────────────▼──────────────────────────┐      │
│  │              byLLM AI Functions                    │      │
│  │                                                      │      │
│  │  • generate_content_suggestion                      │      │
│  │  • extract_hashtags_from_content                    │      │
│  │  • generate_smart_reply                             │      │
│  │  • analyze_sentiment                                │      │
│  │  • summarize_conversation                           │      │
│  │  • detect_trending_topics                           │      │
│  │  • recommend_groups_for_user                        │      │
│  │  • predict_engagement                               │      │
│  └────────────────────────────────────────────────────┘     │
│                            │                                  │
└────────────────────────────┼──────────────────────────────────┘
                             │
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   OpenAI     │    │  OSP Graph   │    │  ML Models   │
│   GPT-4 API  │    │   Database   │    │  (sklearn)   │
└──────────────┘    └──────────────┘    └──────────────┘
```

## Data Flow Architecture

### 1. Content Creation Flow

```
User Input
    │
    ▼
┌─────────────────────┐
│ AIWritingAssistant  │
│   Component         │
└──────────┬──────────┘
           │
           │ POST /api/content/suggestions
           │
           ▼
┌─────────────────────┐
│  API Route Handler  │
└──────────┬──────────┘
           │
           │ Walker: get_content_suggestions
           │
           ▼
┌─────────────────────┐
│  Jac Backend        │
│  - Load user profile│
│  - Get interests    │
└──────────┬──────────┘
           │
           │ byLLM call
           │
           ▼
┌─────────────────────┐
│  GPT-4 API          │
│  - Generate ideas   │
│  - Match tone       │
└──────────┬──────────┘
           │
           │ Suggestions
           │
           ▼
┌─────────────────────┐
│  User sees options  │
│  Clicks to apply    │
└─────────────────────┘
```

### 2. Trending Topics Flow

```
Tweet Creation
    │
    ▼
┌─────────────────────┐
│ Extract hashtags    │
│ (byLLM)             │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Link to Topic nodes │
│ via RelatedTo edge  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Update trending     │
│ score (+1.0)        │
└──────────┬──────────┘
           │
           │ Every 30s
           │
           ▼
┌─────────────────────┐
│ TrendingSidebar     │
│ fetches top topics  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Display to users    │
└─────────────────────┘
```

### 3. Content Discovery Flow

```
User Profile
    │
    ├─ Interests: [AI, Tech, Design]
    ├─ Following: [User1, User2, User3]
    └─ Engagement history
           │
           ▼
┌─────────────────────────────────┐
│  discover_content walker        │
│                                  │
│  1. Get user interests           │
│  2. Find similar users           │
│  3. Get their popular content    │
│  4. Filter by virality > 5.0     │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  recommend_groups_for_user       │
│  (byLLM)                         │
│                                  │
│  Match interests to group tags   │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Return personalized feed        │
│  with explanation for each item  │
└─────────────────────────────────┘
```

## Graph Database Schema

```
┌──────────────┐
│   Profile    │
│──────────────│
│ username     │
│ bio          │
│ interests[]  │
│ engagement   │
└──────┬───────┘
       │
       │ Follow
       ├──────────────┐
       │              │
       │ Post         │ MemberOf
       │              │
       ▼              ▼
┌──────────────┐  ┌──────────────┐
│    Tweet     │  │ InterestGroup│
│──────────────│  │──────────────│
│ content      │  │ name         │
│ hashtags[]   │  │ description  │
│ sentiment    │  │ member_count │
│ virality     │  │ tags[]       │
│ view_count   │  └──────────────┘
└──────┬───────┘
       │
       │ RelatedTo
       │
       ▼
┌──────────────┐
│    Topic     │
│──────────────│
│ name         │
│ trending     │
│ tweet_count  │
└──────────────┘

       │ Like
       ├──────────────┐
       │              │
       │ Comment      │
       │              │
       ▼              ▼
┌──────────────┐  ┌──────────────┐
│   Comment    │  │ConversationThread│
│──────────────│  │──────────────│
│ content      │  │ title        │
│ created_at   │  │ participants │
└──────────────┘  │ messages     │
                  └──────┬───────┘
                         │
                         │ Contains
                         │
                         ▼
                  ┌──────────────┐
                  │ThreadMessage │
                  │──────────────│
                  │ content      │
                  │ created_at   │
                  └──────────────┘
```

## Component Hierarchy

```
EnhancedFeaturesPage
│
├── Tabs
│   │
│   ├── Create Tab
│   │   └── AIWritingAssistant
│   │       ├── Textarea (input)
│   │       ├── Button (Get Suggestions)
│   │       ├── Button (Generate Hashtags)
│   │       ├── Button (Improve Writing)
│   │       └── SuggestionList
│   │
│   ├── Discover Tab
│   │   └── ContentDiscovery
│   │       ├── Tabs (All/Posts/Groups)
│   │       └── DiscoveryCard[]
│   │
│   ├── Threads Tab
│   │   └── ConversationThreads
│   │       ├── CreateThreadForm
│   │       └── ThreadCard[]
│   │
│   └── Analytics Tab
│       └── AnalyticsDashboard
│           └── StatCard[] (8 metrics)
│
└── Sidebar
    ├── TrendingSidebar
    │   └── TopicCard[]
    │
    ├── FeaturesList
    └── QuickStats
```

## API Endpoint Mapping

| Frontend Route | Backend Walker | Purpose |
|---------------|----------------|---------|
| `/api/content/suggestions` | `get_content_suggestions` | AI content ideas |
| `/api/content/hashtags` | `auto_generate_hashtags` | Extract hashtags |
| `/api/content/smart-replies` | `get_smart_replies` | Generate replies |
| `/api/trending/topics` | `get_trending_topics` | Trending topics |
| `/api/analytics/user` | `get_user_analytics` | User metrics |
| `/api/discover/content` | `discover_content` | Personalized feed |
| `/api/threads/create` | `create_conversation_thread` | New thread |

## Technology Stack

### Frontend
```
Next.js 14
├── React 18
├── TypeScript 5
├── Tailwind CSS 3
├── ShadCN UI
└── Redux Toolkit
```

### Backend
```
Jac Language
├── OSP Graph Database
├── byLLM (AI Integration)
├── NumPy
└── scikit-learn
```

### AI/ML
```
OpenAI GPT-4
├── Content Generation
├── Sentiment Analysis
├── Summarization
└── Recommendations
```

### Infrastructure
```
Development
├── Node.js 18+
├── Python 3.10+
└── pnpm

Production (Recommended)
├── Docker
├── Kubernetes
├── Redis (Caching)
└── PostgreSQL (Persistence)
```

## Security Architecture

```
┌─────────────────────────────────────────┐
│           Client Browser                 │
└──────────────┬──────────────────────────┘
               │
               │ HTTPS
               │
┌──────────────▼──────────────────────────┐
│         Next.js Frontend                 │
│  • JWT Token Storage                     │
│  • CSRF Protection                       │
│  • XSS Prevention                        │
└──────────────┬──────────────────────────┘
               │
               │ Authorization Header
               │
┌──────────────▼──────────────────────────┐
│         API Routes Layer                 │
│  • Token Validation                      │
│  • Rate Limiting                         │
│  • Input Sanitization                    │
└──────────────┬──────────────────────────┘
               │
               │ Authenticated Request
               │
┌──────────────▼──────────────────────────┐
│         Jac Backend                      │
│  • Permission Checks (ConnectPerm)       │
│  • Data Access Control                   │
│  • API Key Management (OpenAI)           │
└──────────────────────────────────────────┘
```

## Scalability Considerations

### Horizontal Scaling
```
Load Balancer
    │
    ├─── Frontend Instance 1
    ├─── Frontend Instance 2
    └─── Frontend Instance 3
         │
         ▼
    Backend Load Balancer
         │
         ├─── Backend Instance 1
         ├─── Backend Instance 2
         └─── Backend Instance 3
              │
              ▼
         Graph Database Cluster
```

### Caching Strategy
```
┌─────────────────────────────────────────┐
│           Cache Layers                   │
├─────────────────────────────────────────┤
│                                          │
│  Browser Cache (Static Assets)          │
│  └─ TTL: 1 day                           │
│                                          │
│  CDN Cache (Images, CSS, JS)             │
│  └─ TTL: 7 days                          │
│                                          │
│  Redis Cache (API Responses)             │
│  ├─ Trending Topics: 30s                 │
│  ├─ User Analytics: 5min                 │
│  └─ Content Discovery: 2min              │
│                                          │
│  Database Query Cache                    │
│  └─ Frequently accessed nodes            │
│                                          │
└─────────────────────────────────────────┘
```

## Monitoring & Observability

```
Application Metrics
├── Request Rate
├── Response Time
├── Error Rate
└── AI API Usage

Business Metrics
├── Active Users
├── Content Creation Rate
├── Engagement Rate
└── Feature Adoption

Infrastructure Metrics
├── CPU Usage
├── Memory Usage
├── Network I/O
└── Database Performance
```

## Deployment Pipeline

```
Developer
    │
    │ git push
    │
    ▼
GitHub Repository
    │
    │ webhook
    │
    ▼
CI/CD Pipeline
    │
    ├─ Run Tests
    ├─ Build Docker Images
    ├─ Security Scan
    └─ Deploy to Staging
         │
         │ Manual Approval
         │
         ▼
    Production Deployment
         │
         ├─ Blue-Green Deployment
         ├─ Health Checks
         └─ Rollback on Failure
```

## Cost Optimization

### OpenAI API Costs
```
Strategy 1: Model Selection
├── Critical Features: GPT-4
└── Non-Critical: GPT-3.5-turbo (10x cheaper)

Strategy 2: Caching
├── Cache identical requests
└── TTL based on feature criticality

Strategy 3: Batching
├── Group similar requests
└── Process in single API call

Strategy 4: Token Limits
├── Set max_tokens per request
└── Truncate long inputs
```

### Infrastructure Costs
```
Development: ~$50/month
├── Small VPS
└── Minimal OpenAI usage

Production (1000 users): ~$500/month
├── 2x Backend Instances: $100
├── 2x Frontend Instances: $100
├── Database: $100
├── Redis: $50
├── CDN: $50
└── OpenAI API: $100

Production (10000 users): ~$2000/month
├── Auto-scaling instances: $800
├── Database cluster: $500
├── Redis cluster: $200
├── CDN: $200
└── OpenAI API: $300
```

---

This architecture is designed for:
- **Scalability**: Horizontal scaling at every layer
- **Maintainability**: Clear separation of concerns
- **Performance**: Multi-layer caching strategy
- **Cost-Efficiency**: Optimized AI usage
- **Security**: Defense in depth approach
