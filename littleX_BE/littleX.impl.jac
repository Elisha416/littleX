
impl search_tweets {
    transformed = vectorizer.fit_transform([query, tweet]);
    similarity = cosine_similarity(transformed[0], transformed[1])[0];
    return similarity;
}

impl Profile.update {
    self.username = visitor.new_username if visitor.new_username else self.username;
    self.bio = visitor.new_bio if visitor.new_bio else self.bio;
    self.interests = visitor.new_interests if visitor.new_interests else self.interests;
    report self;
}

impl Profile.get {
        follwers=[{"id": jid(i), "username": i.username} for i in [self-->(`?Profile)]];
        report {"user": self, "followers": follwers, "bio": self.bio, "interests": self.interests};
    }

impl Profile.follow{
        current_profile = [root-->(`?Profile)];
        current_profile[0] +>:Follow():+> self;
        report self;
    }

impl Profile.un_follow {
        current_profile = [root-->(`?Profile)];
        follow_edge = [edge current_profile[0] ->:Follow:-> self];
        del follow_edge[0];
        report self;
    }

impl Tweet.update {
        self.content = visitor.updated_content;
        report self;
    }

impl Tweet.delete {
        del self;
        disengage;
    }

impl Tweet.like_tweet {
        current_profile = [root-->(`?Profile)];
        self +>:Like():+> current_profile[0];
        report self;
    }

impl Tweet.remove_like {
        current_profile = [root-->(`?Profile)];
        like_edge = [edge self ->:Like:-> current_profile[0]];
        del like_edge[0];
        report self;
    }

impl Tweet.comment {
        current_profile = [root-->(`?Profile)];
        comment_node = current_profile[0] +>:Post():+> Comment(content=visitor.content);
        grant(comment_node[0], level=ConnectPerm);
        self ++> comment_node[0];
        report comment_node[0];
    }

impl Tweet.get_info {
        return TweetInfo(
            username=[self<-:Post:<-][0].username,
            id=jid(self),
            content=self.content,
            embedding=self.embedding,
            likes=[i.username for i in [self->:Like:->]],
            comments=[{"username": [i<--(`?Profile)][0].username, "id": jid(i), "content": i.content} for i in [self-->(`?Comment)]],
            hashtags=self.hashtags,
            sentiment=self.sentiment
        );
    }

impl Tweet.get {
        tweet_info = self.get_info();
        self.view_count += 1;
        similarity = search_tweets(visitor.search_query, tweet_info.content) if visitor.search_query else [1.0];
        visitor.results.append({"Tweet_Info": tweet_info, "similarity": similarity});
    }

impl Comment.update {
        self.content = visitor.updated_content;
        report self;
    }

impl Comment.delete {
        del self;
        disengage;
    }

impl visit_profile.visit_profile {
        visit [-->(`?Profile)] else {
            new_profile = here ++> Profile();
            grant(new_profile[0], level=ConnectPerm);
            visit new_profile;
        }
    }

impl load_user_profiles.load_profiles {
        self.profiles: list = [];

        for each_root in allroots() {
            profile = [each_root --> (`?Profile)][0];
            self.profiles.append(
                {"name": profile.username, "id": jid(profile)}
            );
        }
    }

impl load_user_profiles.report_profiles {
    report self.profiles;
}

impl create_tweet.tweet {
        embedding = vectorizer.fit_transform([self.content]).toarray().tolist();
        
        # Simple hashtag and sentiment extraction
        ai_hashtags = extract_hashtags_simple(self.content);
        ai_sentiment = analyze_sentiment_simple(self.content);
        
        tweet_node = here +>:Post():+> Tweet(
            content=self.content, 
            embedding=embedding,
            hashtags=ai_hashtags,
            sentiment=ai_sentiment
        );
        grant(tweet_node[0], level=ConnectPerm);
        
        # Link to topics
        for tag in ai_hashtags {
            # Find or create topic
            all_topics = [root-->(`?Topic)];
            found = False;
            for topic in all_topics {
                if topic.name == tag {
                    tweet_node[0] +>:RelatedTo():+> topic;
                    topic.tweet_count += 1;
                    topic.trending_score += 1.0;
                    found = True;
                    break;
                }
            }
            
            if not found {
                new_topic = root ++> Topic(name=tag, tweet_count=1, trending_score=1.0);
                grant(new_topic[0], level=ReadPerm);
                tweet_node[0] +>:RelatedTo():+> new_topic[0];
            }
        }
        
        report tweet_node;
    }

impl load_feed.load {
        visit [-->(`?Tweet)];
        for user_node in [->:Follow:->(`?Profile)] {
            visit [user_node-->(`?Tweet)];
        }
    }

impl load_feed.report_feed {
        self.results.sort(key=lambda x:dict:x['similarity'][0], reverse=True);
        report self.results;
}


# ============= HELPER FUNCTIONS =============

impl extract_hashtags_simple {
    words = content.split();
    hashtags = [];
    
    # Extract existing hashtags first
    for word in words {
        if "#" in word {
            hashtags.append(word);
        }
    }
    
    # If no hashtags, extract keywords
    if hashtags == [] {
        keywords = ["ai", "tech", "code", "dev", "design", "project", "app", "web", "data", "ml"];
        content_lower = content.lower();
        
        for keyword in keywords {
            if keyword in content_lower {
                tag = "#" + keyword;
                if tag not in hashtags {
                    hashtags.append(tag);
                }
            }
        }
    }
    
    # Default if still empty
    if hashtags == [] {
        hashtags = ["#post"];
    }
    
    return hashtags;
}

impl analyze_sentiment_simple {
    content_lower = content.lower();
    
    positive_words = ["great", "awesome", "amazing", "love", "excellent", "good", "happy", "wonderful", "fantastic", "best"];
    negative_words = ["bad", "terrible", "awful", "hate", "worst", "sad", "angry", "disappointed", "poor", "horrible"];
    
    pos_count = 0;
    neg_count = 0;
    
    for word in positive_words {
        if word in content_lower {
            pos_count = pos_count + 1;
        }
    }
    
    for word in negative_words {
        if word in content_lower {
            neg_count = neg_count + 1;
        }
    }
    
    if pos_count > neg_count {
        return "positive";
    }
    if neg_count > pos_count {
        return "negative";
    }
    return "neutral";
}

# ============= AI IMPLEMENTATIONS =============

impl generate_hashtags.extract {
    self.hashtags = extract_hashtags_simple(self.content);
    report self.hashtags;
}

impl get_trending_topics.collect {
    all_topics = [root-->(`?Topic)];
    
    topic_list = [];
    for topic in all_topics {
        topic_list.append({
            "name": topic.name,
            "tweet_count": topic.tweet_count,
            "trending_score": topic.trending_score
        });
    }
    
    # Manual sort - get top items
    result_count = 0;
    while result_count < self.limit {
        if topic_list == [] {
            break;
        }
        
        # Find max
        max_idx = 0;
        max_score = topic_list[0]["trending_score"];
        idx = 0;
        for topic in topic_list {
            if topic["trending_score"] > max_score {
                max_score = topic["trending_score"];
                max_idx = idx;
            }
            idx = idx + 1;
        }
        
        # Add to results and remove from list
        self.results.append(topic_list[max_idx]);
        topic_list.pop(max_idx);
        result_count = result_count + 1;
    }
    
    report self.results;
}

impl analyze_sentiment.analyze {
    self.sentiment = analyze_sentiment_simple(self.content);
    report self.sentiment;
}
