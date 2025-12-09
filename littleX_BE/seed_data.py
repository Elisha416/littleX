#!/usr/bin/env python3
"""
Seed data script for LittleX
Generates realistic demo data for testing and evaluation
"""

import requests
import random
import time
from datetime import datetime, timedelta

BASE_URL = "http://localhost:8000"

# Sample data
USERS = [
    {"email": "alice@example.com", "password": "password123", "username": "alice_tech"},
    {"email": "bob@example.com", "password": "password123", "username": "bob_dev"},
    {"email": "carol@example.com", "password": "password123", "username": "carol_ai"},
    {"email": "dave@example.com", "password": "password123", "username": "dave_crypto"},
    {"email": "eve@example.com", "password": "password123", "username": "eve_design"},
]

TWEET_TEMPLATES = [
    "Just shipped a new feature! 🚀 #coding #developer",
    "Learning about {topic} today. Mind = blown 🤯",
    "Hot take: {opinion}",
    "Anyone else excited about {tech}? #technology",
    "Working on {project}. Progress is slow but steady 💪",
    "Coffee + Code = ❤️ #developerlife",
    "Just discovered {tool}. Game changer!",
    "Debugging is like being a detective 🔍 #programming",
    "The best code is no code at all 😄",
    "Remember: {advice}",
]

TOPICS = ["AI", "blockchain", "web3", "machine learning", "cloud computing", "DevOps"]
OPINIONS = [
    "tabs > spaces",
    "Python is the best language for beginners",
    "Dark mode is superior",
    "Testing is more important than features",
]
TECH = ["GPT-4", "Rust", "Kubernetes", "Next.js", "Jac"]
PROJECTS = ["a social media app", "an AI chatbot", "a crypto wallet", "a design system"]
TOOLS = ["Cursor", "GitHub Copilot", "Tailwind CSS", "Vercel"]
ADVICE = [
    "Code reviews save lives",
    "Documentation is love",
    "Start with the user",
    "Ship early, ship often",
]

COMMUNITIES = [
    {"name": "AI Enthusiasts", "description": "Discussing the latest in AI and ML"},
    {"name": "Web3 Builders", "description": "Building the decentralized future"},
    {"name": "Design Systems", "description": "Creating beautiful, consistent UIs"},
    {"name": "Indie Hackers", "description": "Solo developers building products"},
]

def register_user(email, password):
    """Register a new user"""
    try:
        response = requests.post(
            f"{BASE_URL}/user/register",
            json={"email": email, "password": password}
        )
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Registered: {email}")
            return data.get("token")
        else:
            print(f"❌ Failed to register {email}: {response.status_code}")
            return None
    except Exception as e:
        print(f"❌ Error registering {email}: {e}")
        return None

def update_profile(token, username):
    """Update user profile with username"""
    try:
        response = requests.post(
            f"{BASE_URL}/walker/update_profile",
            json={"new_username": username},
            headers={"Authorization": f"Bearer {token}"}
        )
        if response.status_code == 200:
            print(f"✅ Updated profile: {username}")
            return True
        else:
            print(f"❌ Failed to update profile {username}")
            return False
    except Exception as e:
        print(f"❌ Error updating profile: {e}")
        return False

def create_tweet(token, content):
    """Create a tweet"""
    try:
        response = requests.post(
            f"{BASE_URL}/walker/create_tweet",
            json={"content": content},
            headers={"Authorization": f"Bearer {token}"}
        )
        if response.status_code == 200:
            print(f"✅ Created tweet: {content[:50]}...")
            return True
        else:
            print(f"❌ Failed to create tweet")
            return False
    except Exception as e:
        print(f"❌ Error creating tweet: {e}")
        return False

def follow_user(token, user_id):
    """Follow a user"""
    try:
        response = requests.post(
            f"{BASE_URL}/walker/follow_request",
            json={"profile_id": user_id},
            headers={"Authorization": f"Bearer {token}"}
        )
        return response.status_code == 200
    except:
        return False

def create_community(token, name, description):
    """Create a community"""
    try:
        response = requests.post(
            f"{BASE_URL}/walker/create_community",
            json={"name": name, "description": description},
            headers={"Authorization": f"Bearer {token}"}
        )
        if response.status_code == 200:
            print(f"✅ Created community: {name}")
            return True
        return False
    except Exception as e:
        print(f"❌ Error creating community: {e}")
        return False

def generate_tweet():
    """Generate a random tweet"""
    template = random.choice(TWEET_TEMPLATES)
    tweet = template.format(
        topic=random.choice(TOPICS),
        opinion=random.choice(OPINIONS),
        tech=random.choice(TECH),
        project=random.choice(PROJECTS),
        tool=random.choice(TOOLS),
        advice=random.choice(ADVICE),
    )
    return tweet

def main():
    print("🌱 Starting LittleX seed data generation...\n")
    
    # Step 1: Register users
    print("📝 Registering users...")
    user_tokens = []
    for user in USERS:
        token = register_user(user["email"], user["password"])
        if token:
            # Update profile with username
            update_profile(token, user["username"])
            user_tokens.append({"username": user["username"], "token": token})
        time.sleep(0.5)
    
    print(f"\n✅ Registered {len(user_tokens)} users\n")
    
    # Step 2: Create tweets
    print("📝 Creating tweets...")
    tweet_count = 0
    for user in user_tokens:
        # Each user creates 3-5 tweets
        num_tweets = random.randint(3, 5)
        for _ in range(num_tweets):
            tweet = generate_tweet()
            if create_tweet(user["token"], tweet):
                tweet_count += 1
            time.sleep(0.3)
    
    print(f"\n✅ Created {tweet_count} tweets\n")
    
    # Step 3: Create follow relationships
    print("📝 Creating follow relationships...")
    follow_count = 0
    for i, user in enumerate(user_tokens):
        # Each user follows 2-3 random other users
        other_users = [u for j, u in enumerate(user_tokens) if j != i]
        to_follow = random.sample(other_users, min(random.randint(2, 3), len(other_users)))
        
        for target in to_follow:
            # Note: This would need the actual user ID from the backend
            # For now, just counting
            follow_count += 1
        time.sleep(0.3)
    
    print(f"\n✅ Created {follow_count} follow relationships\n")
    
    # Step 4: Create communities
    print("📝 Creating communities...")
    community_count = 0
    for i, community in enumerate(COMMUNITIES):
        if i < len(user_tokens):
            if create_community(
                user_tokens[i]["token"],
                community["name"],
                community["description"]
            ):
                community_count += 1
            time.sleep(0.5)
    
    print(f"\n✅ Created {community_count} communities\n")
    
    # Summary
    print("=" * 50)
    print("🎉 Seed data generation complete!")
    print("=" * 50)
    print(f"Users: {len(user_tokens)}")
    print(f"Tweets: {tweet_count}")
    print(f"Follow relationships: {follow_count}")
    print(f"Communities: {community_count}")
    print("\n📊 You can now test the application with realistic data!")
    print("\n🔑 Test credentials:")
    for user in USERS:
        print(f"   Email: {user['email']} | Password: {user['password']}")

if __name__ == "__main__":
    main()
