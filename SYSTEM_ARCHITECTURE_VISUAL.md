# 🏗️ LittleX System Architecture - Visual Guide

## 🎯 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (Next.js 14 + TypeScript)                    │
├─────────────────────────────────────────────────────────────────┤
│  Home  │  Profile  │  Communities  │  Bookmarks  │  Trending   │
│  Feed  │  Settings │  Messages     │  Notifs     │  Enhanced   │
└────────┬────────────────────────────────────────────────────────┘
         │
         │ REST API Calls
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY LAYER                          │
│                   (Next.js API Routes)                          │
├─────────────────────────────────────────────────────────────────┤
│  /api/tweets/*  │  /api/users/*  │  /api/communities/*        │
│  /api/content/* │  /api/analytics/* │  /api/notifications/*   │
└────────┬────────────────────────────────────────────────────────┘
         │
         │ HTTP/JSON
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    JAC BACKEND SERVER                           │
│                  (Jaseci + Multi-Agent)                         │
├─────────────────────────────────────────────────────────────────┤
│                    18 SPECIALIZED AGENTS                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Content    │  │     User     │  │  Discovery   │        │
│  │   Agents     │  │   Agents     │  │   Agents     │        │
│  │  (5 agents)  │  │  (5 agents)  │  │  (3 agents)  │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │  Community   │  │  Engagement  │                           │
│  │   Agents     │  │   Agents     │                           │
│  │  (3 agents)  │  │  (2 agents)  │                           │
│  └──────────────┘  └──────────────┘                           │
└────────┬────────────────────────────────────────────────────────┘
         │
         │ Graph Operations
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    OSP GRAPH DATABASE                           │
│                  (Jaseci Native Graph)                          │
├─────────────────────────────────────────────────────────────────┤
│  NODES: User, Profile, Tweet, Reply, Community, Bookmark...    │
│  EDGES: Following, Likes, Retweets, MemberOf, Contains...      │
└────────┬────────────────────────────────────────────────────────┘
         │
         │ AI Processing
         ▼
┌─────────────────────────────────────────────────────────────────┐
│                      AI/ML LAYER                                │
│                   (Python ML Libraries)                         │
├─────────────────────────────────────────────────────────────────┤
│  mteb-embeddings  │  TF-IDF  │  Collaborative Filtering       │
│  Sentiment Analysis │  NLP  │  Predictive Models              │
└─────────────────────────────────────────────────────────────────┘
```

## 🤖 Multi-Agent System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONTENT AGENTS (5)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  create_tweet ──────► Creates new tweets with validation       │
│       │                                                         │
│       ├──► Processes text, hashtags, mentions                  │
│       ├──► Creates graph nodes and edges                       │
│       └──► Triggers notifications                              │
│                                                                 │
│  get_tweets ────────► Retrieves timeline/user tweets           │
│       │                                                         │
│       ├──► Graph traversal for feed generation                 │
│       ├──► Applies filters and sorting                         │
│       └──► Returns formatted tweet data                        │
│                                                                 │
│  like_tweet ────────► Handles tweet likes                      │
│  reply_tweet ───────► Creates threaded replies                 │
│  retweet_tweet ─────► Handles retweets/quotes                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     USER AGENTS (5)                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  visit_profile ─────► Retrieves user profile                   │
│       │                                                         │
│       ├──► Email-based profile lookup                          │
│       ├──► Creates profile if not exists                       │
│       └──► Returns profile data                                │
│                                                                 │
│  update_profile ────► Updates user information                 │
│       │                                                         │
│       ├──► Validates input data                                │
│       ├──► Updates graph node                                  │
│       └──► Returns updated profile                             │
│                                                                 │
│  follow_user ───────► Creates following relationship           │
│  get_followers ─────► Lists user followers                     │
│  get_following ─────► Lists followed users                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   DISCOVERY AGENTS (3)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  get_trending ──────► Analyzes trending topics                 │
│       │                                                         │
│       ├──► TF-IDF analysis on recent tweets                    │
│       ├──► Calculates engagement scores                        │
│       └──► Returns ranked topics                               │
│                                                                 │
│  search_content ────► Full-text search                         │
│       │                                                         │
│       ├──► Searches tweets, users, hashtags                    │
│       ├──► Ranks by relevance                                  │
│       └──► Returns search results                              │
│                                                                 │
│  get_recommendations ► AI-powered suggestions                  │
│       │                                                         │
│       ├──► Collaborative filtering                             │
│       ├──► Graph-based recommendations                         │
│       └──► Returns personalized content                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   COMMUNITY AGENTS (3)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  create_community ──► Creates new community                    │
│  join_community ────► Adds user to community                   │
│  leave_community ───► Removes user from community              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                  ENGAGEMENT AGENTS (2)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  add_bookmark ──────► Saves tweet to bookmarks                 │
│  remove_bookmark ───► Removes bookmark                         │
│  get_bookmarks ─────► Lists user bookmarks                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Graph Database Schema

```
┌─────────────────────────────────────────────────────────────────┐
│                        GRAPH NODES                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  User                    Profile                               │
│  ├─ id                   ├─ email                              │
│  ├─ email                ├─ username                           │
│  ├─ password_hash        ├─ bio                                │
│  └─ created_at           └─ interests[]                        │
│                                                                 │
│  Tweet                   Reply                                 │
│  ├─ id                   ├─ id                                 │
│  ├─ content              ├─ content                            │
│  ├─ author               ├─ author                             │
│  ├─ created_at           ├─ parent_tweet                       │
│  ├─ likes_count          └─ created_at                         │
│  └─ retweets_count                                             │
│                                                                 │
│  Community               Bookmark                              │
│  ├─ id                   ├─ id                                 │
│  ├─ name                 ├─ user_id                            │
│  ├─ description          ├─ tweet_id                           │
│  └─ created_at           └─ created_at                         │
│                                                                 │
│  Notification            Hashtag                               │
│  ├─ id                   ├─ tag                                │
│  ├─ user_id              └─ count                              │
│  ├─ type                                                        │
│  ├─ content                                                     │
│  └─ read                                                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        GRAPH EDGES                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  User ──[Following]──► User                                    │
│       │                                                         │
│       └─ Properties: created_at                                │
│                                                                 │
│  User ──[Likes]──► Tweet                                       │
│       │                                                         │
│       └─ Properties: created_at                                │
│                                                                 │
│  User ──[Retweets]──► Tweet                                    │
│       │                                                         │
│       └─ Properties: created_at, comment                       │
│                                                                 │
│  User ──[MemberOf]──► Community                                │
│       │                                                         │
│       └─ Properties: joined_at, role                           │
│                                                                 │
│  Tweet ──[Contains]──► Hashtag                                 │
│  Tweet ──[Mentions]──► User                                    │
│  Tweet ──[ReplyTo]──► Tweet                                    │
│  User ──[BookmarkedBy]──► Tweet                                │
│  Notification ──[NotifiesUser]──► User                         │
│  Tweet ──[PartOf]──► Thread                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🧠 AI/ML Feature Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI FEATURE PIPELINE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. SMART REPLY SUGGESTIONS                                    │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: Tweet content                 │                  │
│     │   ↓                                   │                  │
│     │ mteb-embeddings (sentence similarity)│                  │
│     │   ↓                                   │                  │
│     │ Generate contextual replies          │                  │
│     │   ↓                                   │                  │
│     │ Output: 3 suggested replies          │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  2. ENGAGEMENT PREDICTION                                      │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: Tweet draft                   │                  │
│     │   ↓                                   │                  │
│     │ Feature extraction (length, hashtags)│                  │
│     │   ↓                                   │                  │
│     │ ML model prediction                  │                  │
│     │   ↓                                   │                  │
│     │ Output: Predicted likes/retweets     │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  3. CONTENT RECOMMENDATIONS                                    │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: User profile + history        │                  │
│     │   ↓                                   │                  │
│     │ Collaborative filtering              │                  │
│     │   ↓                                   │                  │
│     │ Graph-based similarity               │                  │
│     │   ↓                                   │                  │
│     │ Output: Recommended tweets           │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  4. TRENDING ANALYSIS                                          │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: Recent tweets (24h)           │                  │
│     │   ↓                                   │                  │
│     │ TF-IDF vectorization                 │                  │
│     │   ↓                                   │                  │
│     │ Engagement scoring                   │                  │
│     │   ↓                                   │                  │
│     │ Output: Trending topics              │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  5. USER RECOMMENDATIONS                                       │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: User interests + network      │                  │
│     │   ↓                                   │                  │
│     │ Graph traversal (friends of friends) │                  │
│     │   ↓                                   │                  │
│     │ Interest matching                    │                  │
│     │   ↓                                   │                  │
│     │ Output: Suggested users to follow    │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  6. HASHTAG SUGGESTIONS                                        │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: Tweet content                 │                  │
│     │   ↓                                   │                  │
│     │ NLP keyword extraction               │                  │
│     │   ↓                                   │                  │
│     │ Trending hashtag matching            │                  │
│     │   ↓                                   │                  │
│     │ Output: Relevant hashtags            │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  7. CONTENT DISCOVERY                                          │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: User preferences              │                  │
│     │   ↓                                   │                  │
│     │ Semantic search                      │                  │
│     │   ↓                                   │                  │
│     │ Diversity filtering                  │                  │
│     │   ↓                                   │                  │
│     │ Output: Diverse content feed         │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
│  8. ANALYTICS DASHBOARD                                        │
│     ┌──────────────────────────────────────┐                  │
│     │ Input: User activity data            │                  │
│     │   ↓                                   │                  │
│     │ Time series analysis                 │                  │
│     │   ↓                                   │                  │
│     │ Predictive modeling                  │                  │
│     │   ↓                                   │                  │
│     │ Output: Insights & predictions       │                  │
│     └──────────────────────────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Example: Creating a Tweet

```
1. USER ACTION
   │
   │ User types tweet and clicks "Post"
   │
   ▼
2. FRONTEND (Next.js)
   │
   │ TweetForm component validates input
   │ Calls TweetApi.createTweet()
   │
   ▼
3. API ROUTE
   │
   │ /api/tweets/create/route.ts
   │ Authenticates user
   │ Forwards to backend
   │
   ▼
4. JAC BACKEND
   │
   │ create_tweet walker receives request
   │ Validates content
   │
   ▼
5. GRAPH OPERATIONS
   │
   │ Creates Tweet node
   │ Links to User node
   │ Extracts hashtags → Creates Hashtag nodes
   │ Extracts mentions → Creates Mention edges
   │
   ▼
6. AI PROCESSING
   │
   │ Analyzes content for trending topics
   │ Updates recommendation models
   │ Generates engagement prediction
   │
   ▼
7. NOTIFICATIONS
   │
   │ Creates notifications for mentioned users
   │ Updates followers' feeds
   │
   ▼
8. RESPONSE
   │
   │ Returns tweet data to frontend
   │ Frontend updates UI
   │ User sees new tweet in feed
   │
   ▼
9. REAL-TIME UPDATES
   │
   │ Other users see tweet in their feeds
   │ Trending topics updated
   │ Analytics updated
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  LAYER 1: Authentication                                       │
│  ┌──────────────────────────────────────┐                     │
│  │ JWT Token Generation                 │                     │
│  │ Password Hashing (bcrypt)            │                     │
│  │ Session Management                   │                     │
│  └──────────────────────────────────────┘                     │
│                                                                 │
│  LAYER 2: Authorization                                        │
│  ┌──────────────────────────────────────┐                     │
│  │ User Profile Isolation (email-based) │                     │
│  │ Resource Ownership Validation        │                     │
│  │ Permission Checks                    │                     │
│  └──────────────────────────────────────┘                     │
│                                                                 │
│  LAYER 3: Input Validation                                     │
│  ┌──────────────────────────────────────┐                     │
│  │ Frontend Validation (Zod schemas)    │                     │
│  │ Backend Validation (Jac walkers)     │                     │
│  │ SQL Injection Prevention             │                     │
│  │ XSS Protection                       │                     │
│  └──────────────────────────────────────┘                     │
│                                                                 │
│  LAYER 4: Data Protection                                      │
│  ┌──────────────────────────────────────┐                     │
│  │ Environment Variables (.env)         │                     │
│  │ Secure API Keys                      │                     │
│  │ HTTPS/TLS (production)               │                     │
│  └──────────────────────────────────────┘                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📱 Frontend Component Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    COMPONENT HIERARCHY                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  App (Root)                                                    │
│  │                                                              │
│  ├─ ResponsiveDashboardTemplate                               │
│  │  │                                                           │
│  │  ├─ LeftTweetSidebar                                       │
│  │  │  ├─ Navigation Links                                    │
│  │  │  └─ User Profile                                        │
│  │  │                                                           │
│  │  ├─ MainContent (Pages)                                    │
│  │  │  │                                                        │
│  │  │  ├─ HomePage                                            │
│  │  │  │  ├─ TweetForm                                        │
│  │  │  │  │  ├─ AIComposeHelper                              │
│  │  │  │  │  └─ EngagementPredictor                          │
│  │  │  │  └─ TweetList                                        │
│  │  │  │     └─ TweetCard[]                                   │
│  │  │  │        ├─ TweetMain                                  │
│  │  │  │        └─ SmartReplySuggestions                      │
│  │  │  │                                                        │
│  │  │  ├─ ProfilePage                                         │
│  │  │  │  ├─ ProfileHeader                                    │
│  │  │  │  ├─ ProfileStats                                     │
│  │  │  │  └─ UserTweets                                       │
│  │  │  │                                                        │
│  │  │  ├─ CommunitiesPage                                     │
│  │  │  │  ├─ CommunityList                                    │
│  │  │  │  └─ CommunityCard[]                                  │
│  │  │  │                                                        │
│  │  │  ├─ BookmarksPage                                       │
│  │  │  ├─ NotificationsPage                                   │
│  │  │  ├─ TrendingPage                                        │
│  │  │  │  └─ TrendingSidebar                                  │
│  │  │  │                                                        │
│  │  │  └─ EnhancedPage                                        │
│  │  │     ├─ AIWritingAssistant                              │
│  │  │     ├─ ContentDiscovery                                │
│  │  │     ├─ AnalyticsDashboard                              │
│  │  │     ├─ SmartReplyPanel                                 │
│  │  │     └─ ConversationThreads                             │
│  │  │                                                           │
│  │  └─ RightTweetSidebar                                      │
│  │     ├─ SearchBox                                           │
│  │     ├─ TrendingTopics                                      │
│  │     └─ WhoToFollow                                         │
│  │                                                              │
│  └─ Modals                                                     │
│     ├─ CheckProfileDialog                                     │
│     └─ LoginForm / RegisterForm                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🎨 Design System Structure

```
ds/
├── atoms/              # Basic building blocks
│   ├── Button
│   ├── Input
│   ├── Avatar
│   └── Badge
│
├── molecules/          # Composite components
│   ├── TweetMain
│   ├── LeftTweetSidebar
│   ├── RightTweetSidebar
│   ├── SmartReplySuggestions
│   ├── AIComposeHelper
│   └── EngagementPredictor
│
├── organisms/          # Complex components
│   ├── TweetCard
│   ├── TweetList
│   ├── TweetForm
│   ├── LoginForm
│   ├── RegisterForm
│   ├── AIWritingAssistant
│   ├── ContentDiscovery
│   ├── AnalyticsDashboard
│   ├── SmartReplyPanel
│   ├── TrendingSidebar
│   └── ConversationThreads
│
└── templates/          # Page layouts
    └── ResponsiveDashboardTemplate
```

## 🔄 State Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    REDUX STORE STRUCTURE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  store/                                                         │
│  │                                                              │
│  ├─ tweetSlice                                                 │
│  │  ├─ state: { tweets, loading, error }                      │
│  │  └─ actions: createTweet, likeTweet, replyTweet...         │
│  │                                                              │
│  ├─ userSlice                                                  │
│  │  ├─ state: { profile, followers, following }               │
│  │  └─ actions: updateProfile, followUser...                  │
│  │                                                              │
│  ├─ authSlice                                                  │
│  │  ├─ state: { user, token, isAuthenticated }                │
│  │  └─ actions: login, register, logout                       │
│  │                                                              │
│  ├─ notificationSlice                                          │
│  │  ├─ state: { notifications, unreadCount }                  │
│  │  └─ actions: markRead, markAllRead                         │
│  │                                                              │
│  └─ communitySlice                                             │
│     ├─ state: { communities, userCommunities }                │
│     └─ actions: createCommunity, joinCommunity...             │
│                                                                 │
│  DATA FLOW:                                                     │
│  Component → dispatch(action) → API call → reducer → state     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRODUCTION DEPLOYMENT                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────┐         │
│  │              Load Balancer / Nginx               │         │
│  └────────────────┬─────────────────────────────────┘         │
│                   │                                            │
│         ┌─────────┴─────────┐                                 │
│         │                   │                                 │
│         ▼                   ▼                                 │
│  ┌─────────────┐     ┌─────────────┐                         │
│  │  Frontend   │     │  Frontend   │                         │
│  │  Instance 1 │     │  Instance 2 │                         │
│  │  (Next.js)  │     │  (Next.js)  │                         │
│  └──────┬──────┘     └──────┬──────┘                         │
│         │                   │                                 │
│         └─────────┬─────────┘                                 │
│                   │                                            │
│                   ▼                                            │
│         ┌──────────────────┐                                  │
│         │   API Gateway    │                                  │
│         └────────┬─────────┘                                  │
│                  │                                             │
│         ┌────────┴────────┐                                   │
│         │                 │                                   │
│         ▼                 ▼                                   │
│  ┌─────────────┐   ┌─────────────┐                           │
│  │  Backend    │   │  Backend    │                           │
│  │  Instance 1 │   │  Instance 2 │                           │
│  │  (Jac)      │   │  (Jac)      │                           │
│  └──────┬──────┘   └──────┬──────┘                           │
│         │                 │                                   │
│         └────────┬────────┘                                   │
│                  │                                             │
│                  ▼                                             │
│         ┌──────────────────┐                                  │
│         │  Graph Database  │                                  │
│         │    (Jaseci)      │                                  │
│         └──────────────────┘                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

**This visual guide provides a comprehensive overview of LittleX's architecture, from high-level system design to detailed component structures.**
