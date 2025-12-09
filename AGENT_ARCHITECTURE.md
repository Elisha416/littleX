# Agent Architecture & Interaction Diagram

## Multi-Agent System Overview

LittleX uses 18+ specialized agents (walkers) organized into 5 functional groups.

## Agent Groups & Responsibilities

### 1. Content Creation Agents
**Purpose:** Handle tweet creation and AI enhancement

```
User → create_tweet → [AI Enhancement] → Tweet Node
                ↓
        generate_hashtags (AI)
        analyze_sentiment (AI)
                ↓
        Enhanced Tweet with metadata
```

**Agents:**
- `create_tweet` - Main tweet creation orchestrator
- `generate_hashtags` - Extracts relevant hashtags using AI
- `analyze_sentiment` - Analyzes emotional tone and confidence

**Interaction Flow:**
1. User creates tweet via `create_tweet`
2. `create_tweet` calls `generate_hashtags` for AI hashtags
3. `create_tweet` calls `analyze_sentiment` for sentiment analysis
4. Tweet node created with AI metadata
5. Links to Topic nodes via hashtags

---

### 2. Discovery Agents
**Purpose:** Help users discover content and people

```
User Profile → get_user_recommendations → [AI Analysis] → Recommended Users
                                                ↓
                                    analyze_interests()
                                    match_similarity()
                                                ↓
                                        Ranked Results

Tweet Graph → get_trending_topics → [Score Calculation] → Trending List
                        ↓
                analyze_hashtags()
                calculate_virality()
                        ↓
                Sorted by trending_score
```

**Agents:**
- `get_user_recommendations` - AI-powered user suggestions
- `get_trending_topics` - Detects trending hashtags
- `get_content_suggestions` - Suggests content ideas

**Interaction Flow:**
1. User requests recommendations
2. Agent analyzes user interests
3. Traverses Follow graph to find similar users
4. AI ranks by relevance
5. Returns top N recommendations

---

### 3. Engagement Agents
**Purpose:** Predict and enhance user engagement

```
Tweet Content → predict_virality → [AI Prediction] → Engagement Score
                        ↓
                analyze_content()
                check_follower_count()
                sentiment_boost()
                        ↓
                Predicted metrics

Tweet Context → get_smart_replies → [AI Generation] → Reply Suggestions
                        ↓
                understand_context()
                generate_responses()
                        ↓
                3 smart replies
```

**Agents:**
- `predict_virality` - Predicts tweet engagement
- `get_smart_replies` - Generates contextual replies

**Interaction Flow:**
1. User composes tweet
2. `predict_virality` analyzes content
3. Returns predicted likes, comments, shares
4. User can adjust before posting

---

### 4. Social Feature Agents
**Purpose:** Manage bookmarks, notifications, messages

```
User Action → Trigger Agent → Create/Update Graph → Notify User
     ↓              ↓                ↓                    ↓
  Like Tweet → create_notification → Notification Node → User sees alert
  Bookmark   → bookmark_tweet      → Bookmarked Edge  → Saved list
  Send DM    → send_message        → Message Node     → Recipient inbox
```

**Agents:**
- `bookmark_tweet`, `remove_bookmark`, `get_bookmarks`
- `create_notification`, `get_notifications`, `mark_notification_read`
- `send_message`, `get_messages`, `get_conversations`

**Interaction Flow (Notification Example):**
1. User A likes User B's tweet
2. `like_tweet` creates Like edge
3. Automatically spawns `create_notification`
4. Notification node created for User B
5. User B sees notification in real-time

---

### 5. Community Agents
**Purpose:** Manage community creation and membership

```
User → create_community → Community Node → Members can join
                ↓
        Community Graph
                ↓
    join_community / leave_community
                ↓
        MemberOf Edges
                ↓
    get_user_communities / get_communities
```

**Agents:**
- `create_community` - Creates new community
- `join_community`, `leave_community` - Membership management
- `get_communities`, `get_user_communities` - Discovery
- `create_community_post`, `get_community_posts` - Content

**Interaction Flow:**
1. User creates community
2. Community node created with creator as first member
3. Other users discover via `get_communities`
4. Users join via `join_community` (creates MemberOf edge)
5. Members post via `create_community_post`

---

## Complete Agent Interaction Map

```
┌─────────────────────────────────────────────────────────────┐
│                        USER ACTIONS                          │
└─────────────────────────────────────────────────────────────┘
                            ↓
        ┌───────────────────┼───────────────────┐
        ↓                   ↓                   ↓
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   CONTENT     │   │   DISCOVERY   │   │    SOCIAL     │
│   AGENTS      │   │   AGENTS      │   │   AGENTS      │
├───────────────┤   ├───────────────┤   ├───────────────┤
│create_tweet   │   │get_user_rec   │   │bookmark_tweet │
│  ↓            │   │  ↓            │   │  ↓            │
│generate_hash  │   │get_trending   │   │send_message   │
│  ↓            │   │  ↓            │   │  ↓            │
│analyze_sent   │   │get_content    │   │create_notif   │
│  ↓            │   │  ↓            │   │  ↓            │
│predict_viral  │   │predict_engage │   │create_comm    │
│  ↓            │   │               │   │               │
│smart_replies  │   │               │   │               │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            ↓
        ┌───────────────────────────────────────┐
        │         OSP GRAPH DATABASE            │
        │  Nodes: Profile, Tweet, Community     │
        │  Edges: Follow, Like, MemberOf        │
        └───────────────────────────────────────┘
                            ↓
        ┌───────────────────────────────────────┐
        │         AI PROCESSING LAYER           │
        │  - Gemini API (via ai_helpers.py)    │
        │  - Sentiment Analysis                 │
        │  - Content Generation                 │
        │  - Recommendations                    │
        └───────────────────────────────────────┘
```

---

## Agent Communication Patterns

### 1. Sequential Pattern
**Example:** Tweet Creation
```
create_tweet → generate_hashtags → analyze_sentiment → save_to_graph
```

### 2. Parallel Pattern
**Example:** Content Discovery
```
                    ┌→ get_trending_topics
User Dashboard  →   ├→ get_user_recommendations
                    └→ get_notifications
```

### 3. Event-Driven Pattern
**Example:** Notification System
```
User Action (like/comment) → Trigger → create_notification → Notify Target User
```

### 4. Query Pattern
**Example:** Feed Loading
```
load_feed → traverse_follow_graph → collect_tweets → sort_by_relevance
```

---

## Agent Responsibilities Matrix

| Agent | Input | Processing | Output | Calls Other Agents |
|-------|-------|------------|--------|-------------------|
| create_tweet | content, user | AI enhancement | Tweet node | generate_hashtags, analyze_sentiment |
| generate_hashtags | content | AI extraction | hashtag list | None |
| analyze_sentiment | content | AI analysis | sentiment data | None |
| get_user_recommendations | user profile | Graph traversal + AI | user list | None |
| get_trending_topics | limit | Graph aggregation | topic list | None |
| predict_virality | content, followers | AI prediction | engagement metrics | None |
| get_smart_replies | tweet content | AI generation | reply suggestions | None |
| bookmark_tweet | tweet_id | Create edge | success | None |
| create_notification | type, user | Create node | notification | None (auto-triggered) |
| send_message | to_user, content | Create nodes | conversation | None |
| create_community | name, desc | Create node | community | None |
| join_community | community_id | Create edge | membership | None |

---

## Graph Traversal Patterns

### 1. Follow Graph Traversal
```jac
// Get user's feed
[here-->(`?Tweet)]  // User's tweets
[->:Follow:->(`?Profile)-->(`?Tweet)]  // Following's tweets
```

### 2. Bookmark Traversal
```jac
// Get bookmarked tweets
[here->:Bookmarked:->(`?Tweet)]
```

### 3. Community Membership
```jac
// Get user's communities
[here->:MemberOf:->(`?Community)]
```

### 4. Notification Retrieval
```jac
// Get user notifications
[here->:HasNotification:->(`?Notification)]
```

---

## AI Integration Points

### Generative AI (Content Creation)
1. **Hashtag Generation** - Extracts relevant hashtags from tweet content
2. **Smart Replies** - Generates contextual reply suggestions
3. **Content Suggestions** - Suggests post ideas based on interests
4. **Thread Summaries** - Summarizes conversation threads

### Analytical AI (Classification & Scoring)
1. **Sentiment Analysis** - Classifies emotional tone (positive/negative/neutral)
2. **Trending Detection** - Identifies emerging topics
3. **User Recommendations** - Matches users by interests
4. **Engagement Prediction** - Predicts tweet performance

---

## Scalability & Performance

### Agent Optimization
- **Caching:** Trending topics cached for 30s
- **Lazy Loading:** Recommendations generated on-demand
- **Batch Processing:** Notifications created in bulk
- **Graph Indexing:** Fast traversals via edge types

### Concurrent Agent Execution
- Multiple agents can run simultaneously
- No blocking between independent agents
- Event-driven notifications don't block main flow

---

## Summary

**Total Agents:** 18+
**Agent Groups:** 5 (Content, Discovery, Engagement, Social, Community)
**Communication Patterns:** 4 (Sequential, Parallel, Event-Driven, Query)
**Graph Node Types:** 10+ (Profile, Tweet, Comment, Notification, Message, Community, etc.)
**Graph Edge Types:** 12+ (Follow, Like, Post, Bookmarked, MemberOf, etc.)
**AI Integration Points:** 8 (4 generative + 4 analytical)

This multi-agent architecture provides:
- ✅ Clear separation of concerns
- ✅ Scalable agent interactions
- ✅ Rich graph-based state
- ✅ AI-powered intelligence
- ✅ Real-time event handling
