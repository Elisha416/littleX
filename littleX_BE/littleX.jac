import datetime;
import numpy;
import from sklearn.feature_extraction.text { TfidfVectorizer }
import from sklearn.metrics.pairwise { cosine_similarity }

glob vectorizer = TfidfVectorizer();

def search_tweets(query: str, tweet:str) -> int {
    transformed = vectorizer.fit_transform([query, tweet]);
    similarity = cosine_similarity(transformed[0], transformed[1])[0];
    return similarity;
}

node Profile {
    has username: str = "";
    has bio: str = "";
    has interests: list = [];

    can update with update_profile entry {
        self.username = visitor.new_username if visitor.new_username else self.username;
        self.bio = visitor.new_bio if visitor.new_bio else self.bio;
        self.interests = visitor.new_interests if visitor.new_interests else self.interests;
        report self;
    }

    can get with get_profile entry {
        follwers=[{"id": jid(i), "username": i.username} for i in [self-->(`?Profile)]];
        report {"user": self, "followers": follwers, "bio": self.bio, "interests": self.interests};
    }

    can follow with follow_request entry {
        current_profile = [root-->(`?Profile)];
        current_profile[0] +>:Follow():+> self;
        report self;
    }

    can un_follow with un_follow_request entry {
        current_profile = [root-->(`?Profile)];
        follow_edge = [edge current_profile[0] ->:Follow:-> self];
        del follow_edge[0];
        report self;
    }
}

obj TweetInfo {
    has username: str;
    has id: str;
    has content: str;
    has embedding: list;
    has likes: list;
    has comments: list;
    has hashtags: list = [];
    has sentiment: str = "neutral";
}

node Tweet {
    has content: str;
    has embedding: list;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
    has hashtags: list = [];
    has sentiment: str = "neutral";
    has view_count: int = 0;

    can update with update_tweet exit {
        self.content = visitor.updated_content;
        report self;
    }

    can delete with remove_tweet exit {
        del self;
        disengage;
    }

    can like_tweet with like_tweet entry {
        current_profile = [root-->(`?Profile)];
        self +>:Like():+> current_profile[0];
        report self;
    }

    can remove_like with remove_like entry {
        current_profile = [root-->(`?Profile)];
        like_edge = [edge self ->:Like:-> current_profile[0]];
        del like_edge[0];
        report self;
    }

    can comment with comment_tweet entry {
        current_profile = [root-->(`?Profile)];
        comment_node = current_profile[0] +>:Post():+> Comment(content=visitor.content);
        grant(comment_node[0], level=ConnectPerm);
        self ++> comment_node[0];
        report comment_node[0];
    }

    def get_info()-> TweetInfo {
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

    can get with load_feed entry {
        tweet_info = self.get_info();
        self.view_count += 1;
        similarity = search_tweets(visitor.search_query, tweet_info.content) if visitor.search_query else [1.0];
        visitor.results.append({"Tweet_Info": tweet_info, "similarity": similarity});
    }
}

node Comment {
    has content: str;

    can update with update_comment entry {
        self.content = visitor.updated_content;
        report self;
    }

    can delete with remove_comment entry {
        del self;
        disengage;
    }
}

node Topic {
    has name: str;
    has tweet_count: int = 0;
    has trending_score: float = 0.0;
}

edge Follow {}
edge Like {}
edge Post {}
edge RelatedTo {}

walker visit_profile {
    obj __specs__ {
        static has auth: bool = False;
    }
    can visit_profile with `root entry {
        visit [-->(`?Profile)] else {
            new_profile = here ++> Profile();
            grant(new_profile[0], level=ConnectPerm);
            visit new_profile;
        }
    }
}

walker update_profile(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has new_username: str;
    has new_bio: str = "";
    has new_interests: list = [];
}

walker get_profile(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker load_user_profiles {
    obj __specs__ {
        static has auth: bool = False;
    }
    can load_profiles with `root entry {
        self.profiles: list = [];

        for each_root in allroots() {
            profile = [each_root --> (`?Profile)][0];
            self.profiles.append(
                {"name": profile.username, "id": jid(profile)}
            );
        }
    }

    can report_profiles with exit {
        report self.profiles;
    }
}

walker follow_request {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker un_follow_request {
    obj __specs__ {
        static has auth: bool = False;
    }
}

def extract_hashtags_simple(content: str) -> list {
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

def analyze_sentiment_simple(content: str) -> str {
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

walker create_tweet(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;

    can tweet with Profile entry {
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
}

walker update_tweet {
    obj __specs__ {
        static has auth: bool = False;
    }
    has updated_content: str;
}

walker remove_tweet {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker like_tweet {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker remove_like {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker comment_tweet {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
}

walker update_comment {
    obj __specs__ {
        static has auth: bool = False;
    }
    has updated_content: str;
}

walker remove_comment {
    obj __specs__ {
        static has auth: bool = False;
    }
}

walker load_feed(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has search_query: str = "";
    has results: list = [];

    can load with Profile entry {
        visit [-->(`?Tweet)];
        for user_node in [->:Follow:->(`?Profile)] {
            visit [user_node-->(`?Tweet)];
        }
    }

    can report_feed with exit {
        self.results.sort(key=lambda x:dict:x['similarity'][0], reverse=True);
        report self.results;
    }
}

# ============= AI WALKERS =============

walker generate_hashtags {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has hashtags: list = [];
    
    can extract with `root entry {
        self.hashtags = extract_hashtags_simple(self.content);
        report self.hashtags;
    }
}

walker get_trending_topics {
    obj __specs__ {
        static has auth: bool = False;
    }
    has limit: int = 10;
    has results: list = [];
    
    can collect with `root entry {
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
}

walker analyze_sentiment {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has sentiment: str = "neutral";
    
    can analyze with `root entry {
        self.sentiment = analyze_sentiment_simple(self.content);
        report self.sentiment;
    }
}
