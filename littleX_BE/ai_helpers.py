"""
AI Helper Functions for LittleX
Uses Google Gemini API for advanced AI features
"""
import os
import json
import random
from typing import List, Dict, Any
from pathlib import Path

# Load environment variables from .env file
try:
    from dotenv import load_dotenv
    env_path = Path(__file__).parent / '.env'
    load_dotenv(env_path)
    print(f"📁 Loaded .env from: {env_path}")
except ImportError:
    print("⚠️ python-dotenv not installed, trying to read .env manually")
    # Fallback: read .env manually
    env_path = Path(__file__).parent / '.env'
    if env_path.exists():
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    os.environ[key.strip()] = value.strip().strip('"').strip("'")
        print(f"📁 Manually loaded .env from: {env_path}")

try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
    print("Warning: google-generativeai not installed. Using fallback algorithms.")

# Initialize Gemini
if GEMINI_AVAILABLE:
    api_key = os.getenv("GOOGLE_API_KEY")
    print(f"🔑 API Key found: {api_key[:20]}..." if api_key else "❌ No API key found")
    if api_key:
        genai.configure(api_key=api_key)
        # Use gemini-2.5-flash (newer model)
        model = genai.GenerativeModel('gemini-2.5-flash')
        print("✅ Gemini API initialized with gemini-2.5-flash")
    else:
        GEMINI_AVAILABLE = False
        print("Warning: GOOGLE_API_KEY not set. Using fallback algorithms.")


def generate_content_suggestions(user_interests: List[str], context: str = "") -> List[str]:
    """Generate content suggestions based on user interests"""
    print(f"🤖 generate_content_suggestions called with interests: {user_interests}, context: {context}")
    print(f"🤖 GEMINI_AVAILABLE: {GEMINI_AVAILABLE}")
    
    if GEMINI_AVAILABLE:
        try:
            prompt = f"""Generate 3 SHORT social media post ideas (max 280 characters each) for someone interested in: {', '.join(user_interests)}.
Context: {context if context else 'General posts'}

Rules:
- Each post must be under 280 characters
- Write like a casual tweet, not a paragraph
- No hashtags
- One idea per line
- No numbering or bullets

Return only the 3 post ideas."""
            
            print(f"🤖 Calling Gemini API...")
            response = model.generate_content(prompt)
            print(f"🤖 Gemini response received!")
            suggestions = [s.strip() for s in response.text.strip().split('\n') if s.strip()]
            print(f"🤖 Returning AI suggestions: {suggestions[:3]}")
            return suggestions[:3]
        except Exception as e:
            print(f"❌ Gemini API error: {e}")
            import traceback
            traceback.print_exc()
    else:
        print(f"⚠️ Gemini not available, using fallback")
    
    # Fallback: template-based suggestions
    # Fallback: template-based suggestions
    interest = user_interests[0] if user_interests else 'general topics'
    interest2 = user_interests[1] if len(user_interests) > 1 else 'tech'
    
    templates = [
        f"What's your take on {interest}?",
        f"Just discovered something cool about {interest}!",
        f"Anyone else passionate about {interest}?",
        f"5 tips for mastering {interest} - go!",
        f"Why I love {interest2} so much...",
        f"The future of {interest} is here.",
        f"Unpopular opinion about {interest2}: ...",
        f"Best resources for learning {interest}?",
        f"My daily routine with {interest}.",
        f"Thinking about how {interest2} changed everything."
    ]
    
    # Select 3 random unique suggestions
    selected = random.sample(templates, min(3, len(templates)))
    print(f"🤖 Returning randomized fallback templates: {selected}")
    return selected


def extract_smart_hashtags(content: str, max_tags: int = 5) -> List[str]:
    """Extract relevant hashtags using AI"""
    if GEMINI_AVAILABLE:
        try:
            prompt = f"""Extract {max_tags} relevant hashtags for this social media post: "{content}"
Return only hashtags with # symbol, one per line, no explanations."""
            
            response = model.generate_content(prompt)
            hashtags = [h.strip() for h in response.text.strip().split('\n') if h.strip().startswith('#')]
            return hashtags[:max_tags]
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: rule-based extraction
    words = content.lower().split()
    keywords = ["ai", "tech", "code", "dev", "design", "project", "app", "web", "data", "ml"]
    hashtags = []
    
    for word in words:
        if word.startswith("#"):
            hashtags.append(word)
    
    if len(hashtags) < max_tags:
        for keyword in keywords:
            if keyword in content.lower() and f"#{keyword}" not in hashtags:
                hashtags.append(f"#{keyword}")
                if len(hashtags) >= max_tags:
                    break
    
    return hashtags if hashtags else ["#post"]


def analyze_sentiment_advanced(content: str) -> Dict[str, Any]:
    """Advanced sentiment analysis with confidence scores"""
    if GEMINI_AVAILABLE:
        try:
            prompt = f"""Analyze the sentiment of this text: "{content}"
Return a JSON object with:
- sentiment: "positive", "negative", or "neutral"
- confidence: 0.0 to 1.0
- emotions: list of detected emotions (e.g., ["happy", "excited"])

Return only valid JSON, no markdown or explanations."""
            
            response = model.generate_content(prompt)
            # Try to extract JSON from response
            text = response.text.strip()
            if text.startswith('```'):
                text = text.split('```')[1]
                if text.startswith('json'):
                    text = text[4:]
            result = json.loads(text.strip())
            return result
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: rule-based
    content_lower = content.lower()
    positive_words = ["great", "awesome", "amazing", "love", "excellent", "good", "happy", "wonderful", "fantastic", "best"]
    negative_words = ["bad", "terrible", "awful", "hate", "worst", "sad", "angry", "disappointed", "poor", "horrible"]
    
    pos_count = sum(1 for word in positive_words if word in content_lower)
    neg_count = sum(1 for word in negative_words if word in content_lower)
    
    if pos_count > neg_count:
        sentiment = "positive"
        confidence = min(0.5 + (pos_count * 0.1), 1.0)
    elif neg_count > pos_count:
        sentiment = "negative"
        confidence = min(0.5 + (neg_count * 0.1), 1.0)
    else:
        sentiment = "neutral"
        confidence = 0.5
    
    return {
        "sentiment": sentiment,
        "confidence": confidence,
        "emotions": []
    }


def generate_smart_replies(tweet_content: str, num_replies: int = 3) -> List[str]:
    """Generate smart reply suggestions"""
    if GEMINI_AVAILABLE:
        try:
            prompt = f"""Generate {num_replies} friendly, engaging replies to this social media post: "{tweet_content}"
Make them conversational and natural. Return only the replies, one per line."""
            
            response = model.generate_content(prompt)
            replies = [r.strip() for r in response.text.strip().split('\n') if r.strip()]
            return replies[:num_replies]
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: template-based
    return [
        "Interesting perspective! 🤔",
        "Thanks for sharing this!",
        "I'd love to hear more about this!"
    ]


def detect_trending_topics_ai(recent_tweets: List[str]) -> List[Dict[str, Any]]:
    """Use AI to detect emerging trends"""
    if GEMINI_AVAILABLE and len(recent_tweets) > 5:
        try:
            tweets_text = "\n".join(recent_tweets[:20])  # Limit to avoid token limits
            prompt = f"""Analyze these recent social media posts and identify the top 5 trending topics or themes:

{tweets_text}

Return a JSON array of objects with:
- topic: the topic name
- relevance: 0.0 to 1.0 score

Return only valid JSON, no markdown."""
            
            response = model.generate_content(prompt)
            text = response.text.strip()
            if text.startswith('```'):
                text = text.split('```')[1]
                if text.startswith('json'):
                    text = text[4:]
            topics = json.loads(text.strip())
            return topics
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: frequency-based
    word_freq = {}
    for tweet in recent_tweets:
        words = tweet.lower().split()
        for word in words:
            if len(word) > 3 and word.startswith('#'):
                word_freq[word] = word_freq.get(word, 0) + 1
    
    sorted_topics = sorted(word_freq.items(), key=lambda x: x[1], reverse=True)
    return [{"topic": topic, "relevance": min(count / 10, 1.0)} for topic, count in sorted_topics[:5]]


def recommend_users_to_follow(user_interests: List[str], available_users: List[Dict]) -> List[str]:
    """Recommend users based on interests"""
    if GEMINI_AVAILABLE and available_users:
        try:
            users_text = "\n".join([f"- {u.get('username', '')}: {', '.join(u.get('interests', []))}" 
                                   for u in available_users[:20]])
            prompt = f"""Given a user interested in: {', '.join(user_interests)}

Recommend 5 users to follow from this list:
{users_text}

Return only usernames, one per line, no explanations."""
            
            response = model.generate_content(prompt)
            usernames = [u.strip().lstrip('-').strip() for u in response.text.strip().split('\n') if u.strip()]
            return usernames[:5]
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: interest matching
    recommendations = []
    
    # First try to match by interests
    for user in available_users:
        user_ints = user.get('interests', [])
        common = set(user_interests) & set(user_ints)
        if common:
            recommendations.append((user.get('username', ''), len(common)))
    
    recommendations.sort(key=lambda x: x[1], reverse=True)
    interest_based = [u[0] for u in recommendations[:5]]
    
    if interest_based:
        return interest_based
        
    # If no interest matches (or if interests are empty), return random users
    # This satisfies "at least we should see random recommendations"
    all_usernames = [u.get('username', '') for u in available_users if u.get('username')]
    
    # Filter out empty usernames just in case
    all_usernames = [u for u in all_usernames if u]
    
    if all_usernames:
        # Return up to 5 random users
        count = min(5, len(all_usernames))
        random_users = random.sample(all_usernames, count)
        print(f"🤖 Returning random fallback users: {random_users}")
        return random_users
        
    return []


def summarize_conversation(messages: List[Dict[str, str]]) -> str:
    """Summarize a conversation thread"""
    if GEMINI_AVAILABLE and messages:
        try:
            conv_text = "\n".join([f"{m.get('username', 'User')}: {m.get('content', '')}" 
                                  for m in messages])
            prompt = f"""Summarize this conversation in 2-3 sentences:

{conv_text}

Be concise and capture the main points."""
            
            response = model.generate_content(prompt)
            return response.text.strip()
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback
    return f"Conversation with {len(messages)} messages"


def predict_engagement(content: str, user_followers: int) -> Dict[str, Any]:
    """Predict potential engagement for content"""
    if GEMINI_AVAILABLE:
        try:
            prompt = f"""Predict the engagement potential for this social media post: "{content}"
User has {user_followers} followers.

Return a JSON object with:
- predicted_likes: estimated number
- predicted_comments: estimated number
- virality_score: 0.0 to 1.0
- suggestions: list of 2-3 tips to improve engagement

Return only valid JSON."""
            
            response = model.generate_content(prompt)
            text = response.text.strip()
            if text.startswith('```'):
                text = text.split('```')[1]
                if text.startswith('json'):
                    text = text[4:]
            result = json.loads(text.strip())
            return result
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback: simple heuristic
    content_score = len(content) / 100  # Longer posts might get more engagement
    follower_score = min(user_followers / 100, 1.0)
    
    return {
        "predicted_likes": int(user_followers * 0.05),
        "predicted_comments": int(user_followers * 0.02),
        "virality_score": (content_score + follower_score) / 2,
        "suggestions": ["Add relevant hashtags", "Post at peak times", "Include engaging questions"]
    }
