# Evaluation Metrics & Testing Plan

## Overview

This document outlines the evaluation criteria and metrics for assessing LittleX's multi-agent system performance.

---

## 1. AI Feature Evaluation

### 1.1 Hashtag Generation Quality
**Metric:** Relevance Score (1-5)

**Evaluation Method:**
- Generate hashtags for 20 sample tweets
- Human evaluators rate relevance (1=irrelevant, 5=highly relevant)
- Calculate average relevance score

**Success Criteria:** Average score ≥ 4.0

**Sample Test Cases:**
```
Tweet: "Just deployed my first Next.js app to Vercel!"
Expected: #nextjs, #vercel, #webdev, #deployment
Actual: [To be tested]
Relevance: [1-5]
```

### 1.2 Sentiment Analysis Accuracy
**Metric:** Classification Accuracy (%)

**Evaluation Method:**
- Manually label 50 tweets with sentiment (positive/negative/neutral)
- Compare AI predictions with human labels
- Calculate accuracy percentage

**Success Criteria:** Accuracy ≥ 75%

**Test Dataset:**
```
Positive: "This is amazing! Best day ever! 🎉"
Negative: "Frustrated with this bug. Nothing works 😤"
Neutral: "Working on the project. Making progress."
```

### 1.3 Smart Reply Relevance
**Metric:** Contextual Appropriateness (1-5)

**Evaluation Method:**
- Generate replies for 15 diverse tweets
- Rate each reply for contextual fit
- Calculate average appropriateness

**Success Criteria:** Average score ≥ 3.5

---

## 2. Recommendation System Evaluation

### 2.1 User Recommendation Precision
**Metric:** Precision@5 (%)

**Evaluation Method:**
- For 10 test users, get top 5 recommendations
- User rates each recommendation (relevant/not relevant)
- Calculate: (relevant recommendations / total recommendations) × 100

**Success Criteria:** Precision ≥ 60%

**Test Scenario:**
```
User Profile: Interests = ["AI", "machine learning", "Python"]
Recommended Users: [user1, user2, user3, user4, user5]
Relevant: [user1, user3, user5]
Precision: 3/5 = 60%
```

### 2.2 Trending Topics Accuracy
**Metric:** Topic Freshness & Relevance

**Evaluation Method:**
- Compare trending topics with actual tweet volume
- Check if topics are current (within last 24h)
- Verify trending_score correlates with activity

**Success Criteria:** 
- 80% of topics have recent activity
- Trending scores correctly rank topics

---

## 3. Social Feature Performance

### 3.1 Notification Delivery
**Metric:** Delivery Success Rate (%)

**Evaluation Method:**
- Perform 20 actions that trigger notifications (likes, comments, follows)
- Check if notifications are created
- Calculate: (notifications created / actions performed) × 100

**Success Criteria:** Success rate ≥ 95%

**Test Cases:**
```
Action: User A likes User B's tweet
Expected: Notification created for User B
Actual: [Pass/Fail]

Action: User A comments on User B's tweet
Expected: Notification created for User B
Actual: [Pass/Fail]
```

### 3.2 Message Delivery
**Metric:** Message Delivery Time & Accuracy

**Evaluation Method:**
- Send 10 messages between users
- Verify messages appear in conversations
- Measure delivery time

**Success Criteria:** 
- 100% delivery success
- Average delivery time < 1 second

### 3.3 Community Functionality
**Metric:** Feature Completeness (%)

**Evaluation Method:**
- Test create, join, leave, search operations
- Verify member counts update correctly
- Check post creation in communities

**Success Criteria:** All operations work 100%

---

## 4. Graph Performance Metrics

### 4.1 Query Response Time
**Metric:** Average Response Time (ms)

**Evaluation Method:**
- Measure response time for common queries:
  - Get user feed (with 100 tweets)
  - Get trending topics
  - Get user recommendations
  - Get bookmarks
- Calculate average and p95 response times

**Success Criteria:** 
- Average < 500ms
- P95 < 1000ms

**Benchmark Results:**
```
Query: load_feed
Samples: 10
Avg: [TBD] ms
P95: [TBD] ms

Query: get_trending_topics
Samples: 10
Avg: [TBD] ms
P95: [TBD] ms
```

### 4.2 Graph Traversal Efficiency
**Metric:** Traversal Depth & Node Count

**Evaluation Method:**
- Analyze graph traversals for common operations
- Count nodes visited
- Measure traversal depth

**Success Criteria:** Minimal unnecessary traversals

---

## 5. User Experience Metrics

### 5.1 Feature Adoption Rate
**Metric:** Usage Percentage (%)

**Evaluation Method:**
- Track feature usage over 1 week test period
- Calculate: (users using feature / total users) × 100

**Target Metrics:**
```
Bookmarks: ≥ 40% adoption
Messages: ≥ 50% adoption
Communities: ≥ 30% adoption
AI Features: ≥ 60% adoption
```

### 5.2 User Satisfaction
**Metric:** Satisfaction Score (1-5)

**Evaluation Method:**
- Survey 10+ test users
- Rate satisfaction with:
  - AI recommendations
  - Content discovery
  - Social features
  - Overall experience

**Success Criteria:** Average score ≥ 4.0

---

## 6. System Reliability Metrics

### 6.1 Error Rate
**Metric:** Error Percentage (%)

**Evaluation Method:**
- Track failed requests over 100 operations
- Calculate: (failed requests / total requests) × 100

**Success Criteria:** Error rate < 5%

### 6.2 AI Fallback Success
**Metric:** Fallback Activation Rate (%)

**Evaluation Method:**
- Test with invalid/missing AI API key
- Verify fallback mechanisms work
- Calculate success rate

**Success Criteria:** 100% fallback success

---

## 7. Test Execution Plan

### Phase 1: Automated Testing (Week 1)
1. Run seed data script
2. Execute automated API tests
3. Measure response times
4. Check error rates

### Phase 2: AI Quality Testing (Week 2)
1. Generate test datasets
2. Run AI features on test data
3. Collect human evaluations
4. Calculate accuracy metrics

### Phase 3: User Testing (Week 3)
1. Recruit 10 test users
2. Provide test scenarios
3. Collect usage data
4. Survey user satisfaction

### Phase 4: Performance Testing (Week 4)
1. Load testing with 50+ concurrent users
2. Stress test graph queries
3. Measure scalability
4. Identify bottlenecks

---

## 8. Evaluation Results Template

### Test Run: [Date]

#### AI Features
| Feature | Metric | Target | Actual | Status |
|---------|--------|--------|--------|--------|
| Hashtag Generation | Relevance | ≥4.0 | [TBD] | ⏳ |
| Sentiment Analysis | Accuracy | ≥75% | [TBD] | ⏳ |
| Smart Replies | Appropriateness | ≥3.5 | [TBD] | ⏳ |
| User Recommendations | Precision@5 | ≥60% | [TBD] | ⏳ |

#### Social Features
| Feature | Metric | Target | Actual | Status |
|---------|--------|--------|--------|--------|
| Notifications | Delivery Rate | ≥95% | [TBD] | ⏳ |
| Messages | Delivery Success | 100% | [TBD] | ⏳ |
| Communities | Feature Complete | 100% | [TBD] | ⏳ |

#### Performance
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Avg Response Time | <500ms | [TBD] | ⏳ |
| P95 Response Time | <1000ms | [TBD] | ⏳ |
| Error Rate | <5% | [TBD] | ⏳ |

#### User Experience
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Feature Adoption | ≥40% | [TBD] | ⏳ |
| User Satisfaction | ≥4.0 | [TBD] | ⏳ |

---

## 9. Running Evaluations

### Setup
```bash
# 1. Start backend
cd littleX_BE
./start_enhanced_server.sh

# 2. Generate seed data
python seed_data.py

# 3. Run automated tests
python run_evaluation.py
```

### Manual Testing
1. Login with test accounts
2. Test each feature systematically
3. Record observations
4. Rate quality metrics

### Reporting
- Document all test results
- Include screenshots for UI issues
- Note any bugs or improvements
- Calculate final scores

---

## 10. Success Criteria Summary

**Minimum Requirements:**
- ✅ AI accuracy ≥ 75%
- ✅ Recommendation precision ≥ 60%
- ✅ Notification delivery ≥ 95%
- ✅ Response time < 500ms avg
- ✅ Error rate < 5%
- ✅ User satisfaction ≥ 4.0

**Stretch Goals:**
- 🎯 AI accuracy ≥ 85%
- 🎯 Recommendation precision ≥ 75%
- 🎯 Response time < 300ms avg
- 🎯 Error rate < 2%
- 🎯 User satisfaction ≥ 4.5

---

## Conclusion

This evaluation framework provides comprehensive metrics for assessing LittleX's multi-agent system across AI quality, performance, reliability, and user experience dimensions.

Regular evaluation ensures the system meets quality standards and identifies areas for improvement.
