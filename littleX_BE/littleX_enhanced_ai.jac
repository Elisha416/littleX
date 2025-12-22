import datetime;
import numpy;
import from sklearn.feature_extraction.text { TfidfVectorizer }
import from sklearn.metrics.pairwise { cosine_similarity }
import from ai_helpers {
    generate_content_suggestions,
    extract_smart_hashtags,
    analyze_sentiment_advanced,
    generate_smart_replies,
    detect_trending_topics_ai,
    recommend_users_to_follow,
    summarize_conversation,
    predict_engagement
}

glob vectorizer = TfidfVectorizer();

# ============= FUNCTION DECLARATIONS =============

def search_tweets(query: str, tweet: str) -> int;
def get_hashtags_ai(content: str) -> list;
def get_sentiment_ai(content: str) -> dict;
def get_content_ideas(interests: list, context: str) -> list;
def get_smart_replies_for(content: str) -> list;
def predict_post_engagement(content: str, followers: int) -> dict;

# ============= NODES =============

node Profile {
    has email: str = "";  # Link to user account for isolation
    has username: str = "";
    has bio: str = "";
    has interests: list = [];

    can update with update_profile entry;
    can get with get_profile entry;
    can follow with follow_request entry;
    can un_follow with un_follow_request entry;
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
    has sentiment_confidence: float = 0.0;
    has emotions: list = [];
    has virality_score: float = 0.0;
}

node Tweet {
    has content: str;
    has embedding: list;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
    has hashtags: list = [];
    has sentiment: str = "neutral";
    has sentiment_confidence: float = 0.0;
    has emotions: list = [];
    has view_count: int = 0;
    has virality_score: float = 0.0;

    can update with update_tweet exit;
    can delete with remove_tweet exit;
    can like_tweet with like_tweet entry;
    can remove_like with remove_like entry;
    can comment with comment_tweet entry;
    def get_info() -> TweetInfo;
    can get with load_feed entry;
}

node Comment {
    has content: str;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");

    can update with update_comment entry;
    can delete with remove_comment entry;
}

node Topic {
    has name: str;
    has tweet_count: int = 0;
    has trending_score: float = 0.0;
    has relevance: float = 0.0;
}

node ConversationThread {
    has title: str;
    has summary: str = "";
    has message_count: int = 0;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
}

node ThreadMessage {
    has content: str;
    has username: str;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
}

node Notification {
    has type: str;  # "like", "comment", "follow", "mention"
    has from_user: str;
    has tweet_id: str = "";
    has content: str = "";
    has read: bool = False;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
}

node Conversation {
    has participant1: str;
    has participant2: str;
    has last_message: str = "";
    has last_message_time: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
    has unread_count: int = 0;
}

node Message {
    has from_user: str;
    has to_user: str;
    has content: str;
    has read: bool = False;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
}

node Community {
    has name: str;
    has creator: str;
    has description: str = "";
    has member_count: int = 0;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
    has is_private: bool = False;
}

node CommunityPost {
    has content: str;
    has author: str;
    has created_at: str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
    has likes: list = [];
}

# ============= EDGES =============

edge Follow {}
edge Like {}
edge Post {}
edge RelatedTo {}
edge ParticipatesIn {}
edge Contains {}
edge HasNotification {}
edge InConversation {}
edge HasMessage {}
edge MemberOf {}
edge HasPost {}
edge Bookmarked {}

# ============= WALKERS =============

walker visit_profile {
    obj __specs__ {
        static has auth: bool = False;
    }
    can visit_profile with `root entry;
}

walker update_profile {
    obj __specs__ {
        static has auth: bool = False;
    }
    has new_username: str = "";
    has new_bio: str = "";
    has new_interests: list = [];
    can update with `root entry;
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
    can load_profiles with `root entry;
    can report_profiles with exit;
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

walker create_tweet(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    can tweet with Profile entry;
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
    can load with Profile entry;
    can report_feed with exit;
}

# ============= AI-POWERED WALKERS =============

walker get_content_suggestions {
    obj __specs__ {
        static has auth: bool = False;
    }
    has context: str = "";
    has interests: list = [];
    has suggestions: list = [];
    can generate with `root entry;
}

walker generate_hashtags {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has hashtags: list = [];
    can extract with `root entry;
}

walker analyze_sentiment {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has result: dict = {};
    can analyze with `root entry;
}

walker get_smart_replies {
    obj __specs__ {
        static has auth: bool = False;
    }
    has tweet_content: str;
    has replies: list = [];
    can generate_replies with `root entry;
}

walker get_trending_topics {
    obj __specs__ {
        static has auth: bool = False;
    }
    has limit: int = 10;
    has use_ai: bool = False;
    has results: list = [];
    can collect with `root entry;
}

walker get_user_recommendations(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has recommendations: list = [];
    can find_users with Profile entry;
}

walker predict_virality {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has follower_count: int = 0;
    has prediction: dict = {};
    can analyze with `root entry;
}

walker create_conversation_thread(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has title: str;
    has initial_message: str;
    can create with Profile entry;
}

walker add_thread_message {
    obj __specs__ {
        static has auth: bool = False;
    }
    has content: str;
    has username: str;
    can add_message with ConversationThread entry;
}

walker summarize_thread {
    obj __specs__ {
        static has auth: bool = False;
    }
    has summary: str = "";
    can generate_summary with ConversationThread entry;
}

# ============= BOOKMARK WALKERS =============

walker bookmark_tweet(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has tweet_id: str;
    can add_bookmark with Profile entry;
}

walker remove_bookmark(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has tweet_id: str;
    can remove_bookmark with Profile entry;
}

walker get_bookmarks(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has bookmarks: list = [];
    can fetch_bookmarks with Profile entry;
}

# ============= NOTIFICATION WALKERS =============

walker create_notification(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has to_username: str;
    has type: str;
    has from_user: str;
    has tweet_id: str = "";
    has content: str = "";
    can add_notification with Profile entry;
}

walker get_notifications(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has notifications: list = [];
    can fetch_notifications with Profile entry;
}

walker mark_notification_read {
    obj __specs__ {
        static has auth: bool = False;
    }
    has notification_id: str;
    can mark_read with Notification entry;
}

walker mark_all_read(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    can mark_all with Profile entry;
}

# ============= MESSAGE WALKERS =============

walker send_message(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has to_username: str;
    has content: str;
    can send with Profile entry;
}

walker get_conversations(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has conversations: list = [];
    can fetch_conversations with Profile entry;
}

walker get_messages(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has with_username: str;
    has messages: list = [];
    can fetch_messages with Profile entry;
}

walker mark_messages_read(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has with_username: str;
    can mark_read with Profile entry;
}

# ============= COMMUNITY WALKERS =============

walker create_community(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has name: str;
    has description: str = "";
    has is_private: bool = False;
    can create with Profile entry;
}

walker join_community(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has community_id: str;
    can join with Profile entry;
}

walker leave_community(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has community_id: str;
    can leave with Profile entry;
}

walker get_communities {
    obj __specs__ {
        static has auth: bool = False;
    }
    has filter: str = "all";  # "all", "joined", "discover"
    has search_query: str = "";
    has communities: list = [];
    can fetch with `root entry;
}

walker get_user_communities(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has communities: list = [];
    can fetch_user_communities with Profile entry;
}

walker create_community_post(visit_profile) {
    obj __specs__ {
        static has auth: bool = False;
    }
    has community_id: str;
    has content: str;
    can create_post with Profile entry;
}

walker get_community_posts {
    obj __specs__ {
        static has auth: bool = False;
    }
    has community_id: str;
    has posts: list = [];
    can fetch_posts with Community entry;
}

# ============= FUNCTION IMPLEMENTATIONS =============

impl search_tweets {
    transformed = vectorizer.fit_transform([query, tweet]);
    similarity = cosine_similarity(transformed[0], transformed[1])[0];
    return similarity;
}

impl get_hashtags_ai {
    return extract_smart_hashtags(content, 5);
}

impl get_sentiment_ai {
    return analyze_sentiment_advanced(content);
}

impl get_content_ideas {
    return generate_content_suggestions(interests, context);
}

impl get_smart_replies_for {
    return generate_smart_replies(content, 3);
}

impl predict_post_engagement {
    return predict_engagement(content, followers);
}

# ============= NODE IMPLEMENTATIONS =============

impl Profile.update {
    self.username = visitor.new_username if visitor.new_username else self.username;
    self.bio = visitor.new_bio if visitor.new_bio else self.bio;
    self.interests = visitor.new_interests if visitor.new_interests else self.interests;
    report self;
}

impl Profile.get {
    followers = [{"id": jid(i), "username": i.username} for i in [self-->(`?Profile)]];
    report {"user": self, "followers": followers, "bio": self.bio, "interests": self.interests};
}

impl Profile.follow {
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
    
    # Re-analyze with AI
    sentiment_data = get_sentiment_ai(self.content);
    self.sentiment = sentiment_data.get("sentiment", "neutral");
    self.sentiment_confidence = sentiment_data.get("confidence", 0.0);
    self.emotions = sentiment_data.get("emotions", []);
    self.hashtags = get_hashtags_ai(self.content);
    
    report self;
}

impl Tweet.delete {
    del self;
    disengage;
}

impl Tweet.like_tweet {
    current_profile = [root-->(`?Profile)];
    self +>:Like():+> current_profile[0];
    self.virality_score += 0.5;
    
    # Create notification for tweet owner
    tweet_owner = [self<-:Post:<-(`?Profile)][0];
    if tweet_owner.username != current_profile[0].username {
        notif_node = Notification();
        notif_node.type = "like";
        notif_node.from_user = current_profile[0].username;
        notif_node.tweet_id = jid(self);
        notif_node.content = "liked your post";
        notif_node.read = False;
        notif = tweet_owner +>:HasNotification():+> notif_node;
        grant(notif[0], level=ReadPerm);
    }
    
    report self;
}

impl Tweet.remove_like {
    current_profile = [root-->(`?Profile)];
    like_edge = [edge self ->:Like:-> current_profile[0]];
    del like_edge[0];
    self.virality_score -= 0.5;
    report self;
}

impl Tweet.comment {
    current_profile = [root-->(`?Profile)];
    comment_node = current_profile[0] +>:Post():+> Comment(content=visitor.content);
    grant(comment_node[0], level=ConnectPerm);
    
    # Create notification for tweet owner
    tweet_owner = [self<-:Post:<-(`?Profile)][0];
    if tweet_owner.username != current_profile[0].username {
        notif_node = Notification();
        notif_node.type = "comment";
        notif_node.from_user = current_profile[0].username;
        notif_node.tweet_id = jid(self);
        notif_node.content = "commented on your post";
        notif_node.read = False;
        notif = tweet_owner +>:HasNotification():+> notif_node;
        grant(notif[0], level=ReadPerm);
    }
    self ++> comment_node[0];
    self.virality_score += 1.0;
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
        sentiment=self.sentiment,
        sentiment_confidence=self.sentiment_confidence,
        emotions=self.emotions,
        virality_score=self.virality_score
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
    # Visit first profile or create new one for this user's root
    visit [-->(`?Profile)] else {
        new_profile = here ++> Profile();
        grant(new_profile[0], level=ConnectPerm);
        visit new_profile;
    }
}

impl update_profile.update {
    # Visit the user's profile and update it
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
    if not self.content {
        report {"error": "Content cannot be empty"};
        disengage;
    } elif len(self.content) > 280 {
        report {"error": "Content exceeds 280 characters"};
        disengage;
    } else {
        embedding = vectorizer.fit_transform([self.content]).toarray().tolist();
        
        # AI-powered enhancements
        ai_hashtags = get_hashtags_ai(self.content);
        sentiment_data = get_sentiment_ai(self.content);
        
        tweet_node = here +>:Post():+> Tweet(
            content=self.content,
            embedding=embedding,
            hashtags=ai_hashtags,
            sentiment=sentiment_data.get("sentiment", "neutral"),
            sentiment_confidence=sentiment_data.get("confidence", 0.0),
            emotions=sentiment_data.get("emotions", [])
        );
        grant(tweet_node[0], level=ConnectPerm);
        
        # Link to topics
        for tag in ai_hashtags {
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

# ============= AI WALKER IMPLEMENTATIONS =============

impl get_content_suggestions.generate {
    # Use provided interests or default to general topics
    user_interests = self.interests if self.interests else ["social media", "technology", "life"];
    self.suggestions = get_content_ideas(user_interests, self.context);
    report self.suggestions;
}

impl generate_hashtags.extract {
    self.hashtags = get_hashtags_ai(self.content);
    report self.hashtags;
}

impl analyze_sentiment.analyze {
    self.result = get_sentiment_ai(self.content);
    report self.result;
}

impl get_smart_replies.generate_replies {
    self.replies = get_smart_replies_for(self.tweet_content);
    report self.replies;
}

impl get_trending_topics.collect {
    all_topics = [root-->(`?Topic)];
    
    if self.use_ai {
        # Get recent tweets for AI analysis
        all_profiles = [root-->(`?Profile)];
        recent_tweets = [];
        for profile in all_profiles {
            tweets = [profile-->(`?Tweet)];
            for tweet in tweets {
                recent_tweets.append(tweet.content);
            }
        }
        
        # Use AI to detect trends
        ai_topics = detect_trending_topics_ai(recent_tweets);
        self.results = ai_topics;
    } else {
        # Traditional trending calculation
        topic_list = [];
        for topic in all_topics {
            topic_list.append({
                "name": topic.name,
                "tweet_count": topic.tweet_count,
                "trending_score": topic.trending_score,
                "relevance": topic.relevance
            });
        }
        
        # Sort and limit
        result_count = 0;
        while result_count < self.limit {
            if topic_list == [] {
                break;
            }
            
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
            
            self.results.append(topic_list[max_idx]);
            topic_list.pop(max_idx);
            result_count = result_count + 1;
        }
    }
    
    report self.results;
}

impl get_user_recommendations.find_users {
    user_interests = here.interests;
    
    # Get all users
    all_profiles = [root-->(`?Profile)];
    available_users = [];
    for profile in all_profiles {
        if profile.username != here.username {
            available_users.append({
                "username": profile.username,
                "interests": profile.interests,
                "id": jid(profile)
            });
        }
    }
    
    # Use AI to recommend
    recommended_usernames = recommend_users_to_follow(user_interests, available_users);
    
    # Find full user data
    for username in recommended_usernames {
        for user_data in available_users {
            if user_data["username"] == username {
                self.recommendations.append(user_data);
                break;
            }
        }
    }
    
    # Fallback: if no AI recommendations, show random users
    if len(self.recommendations) == 0 and len(available_users) > 0 {
        # Show up to 5 random users
        import random;
        random_users = available_users[:];
        random.shuffle(random_users);
        self.recommendations = random_users[:5];
    }
    
    report self.recommendations;
}

impl predict_virality.analyze {
    self.prediction = predict_post_engagement(self.content, self.follower_count);
    report self.prediction;
}

impl create_conversation_thread.create {
    thread = ConversationThread();
    thread.title = self.title;
    thread.message_count = 1;
    thread_node = root ++> thread;
    grant(thread_node[0], level=ConnectPerm);
    
    # Add initial message
    msg = ThreadMessage();
    msg.content = self.initial_message;
    msg.username = here.username;
    msg_node = thread_node[0] +>:Contains():+> msg;
    grant(msg_node[0], level=ReadPerm);
    
    # Link user to thread
    here +>:ParticipatesIn():+> thread_node[0];
    
    report thread_node[0];
}

impl add_thread_message.add_message {
    # Add message to thread
    msg = ThreadMessage();
    msg.content = self.content;
    msg.username = self.username;
    msg_node = here +>:Contains():+> msg;
    grant(msg_node[0], level=ReadPerm);
    
    here.message_count += 1;
    
    report msg_node[0];
}

impl summarize_thread.generate_summary {
    # Get all messages
    messages = [-->(`?ThreadMessage)];
    message_data = [];
    for msg in messages {
        message_data.append({
            "username": msg.username,
            "content": msg.content
        });
    }
    
    # Generate AI summary
    self.summary = summarize_conversation(message_data);
    here.summary = self.summary;
    
    report self.summary;
}

# ============= BOOKMARK IMPLEMENTATIONS =============

impl bookmark_tweet.add_bookmark {
    # Find the tweet by ID
    all_tweets = [root-->(`?Profile)-->(`?Tweet)];
    tweet_found = None;
    for tweet in all_tweets {
        if jid(tweet) == self.tweet_id {
            tweet_found = tweet;
            break;
        }
    }
    
    if tweet_found {
        # Create bookmark relationship
        here +>:Bookmarked():+> tweet_found;
        report {"success": True, "message": "Tweet bookmarked"};
    } else {
        report {"success": False, "message": "Tweet not found"};
    }
}

impl remove_bookmark.remove_bookmark {
    # Find the tweet by ID
    all_tweets = [root-->(`?Profile)-->(`?Tweet)];
    tweet_found = None;
    for tweet in all_tweets {
        if jid(tweet) == self.tweet_id {
            tweet_found = tweet;
            break;
        }
    }
    
    if tweet_found {
        # Remove bookmark relationship
        bookmark_edge = [edge here ->:Bookmarked:-> tweet_found];
        if bookmark_edge {
            del bookmark_edge[0];
        }
        report {"success": True, "message": "Bookmark removed"};
    } else {
        report {"success": False, "message": "Tweet not found"};
    }
}

impl get_bookmarks.fetch_bookmarks {
    # Get all bookmarked tweets  
    bookmarked_tweets = [here->:Bookmarked:->(`?Tweet)];
    
    for tweet in bookmarked_tweets {
        tweet_info = tweet.get_info();
        self.bookmarks.append(tweet_info);
    }
    
    report self.bookmarks;
}

# ============= NOTIFICATION IMPLEMENTATIONS =============

impl create_notification.add_notification {
    # Find the target user
    all_profiles = [root-->(`?Profile)];
    target_profile = None;
    for profile in all_profiles {
        if profile.username == self.to_username {
            target_profile = profile;
            break;
        }
    }
    
    if target_profile {
        # Create notification
        notif_node = Notification();
        notif_node.type = self.type;
        notif_node.from_user = self.from_user;
        notif_node.tweet_id = self.tweet_id;
        notif_node.content = self.content;
        notif_node.read = False;
        notif = target_profile +>:HasNotification():+> notif_node;
        grant(notif[0], level=ReadPerm);
        report {"success": True, "message": "Notification created"};
    } else {
        report {"success": False, "message": "User not found"};
    }
}

impl get_notifications.fetch_notifications {
    # Get all notifications for this user
    notifications = [here->:HasNotification:->(`?Notification)];
    
    # Sort by created_at (newest first) - simple approach
    for notif in notifications {
        self.notifications.append({
            "id": jid(notif),
            "type": notif.type,
            "from_user": notif.from_user,
            "tweet_id": notif.tweet_id,
            "content": notif.content,
            "read": notif.read,
            "created_at": notif.created_at
        });
    }
    
    report self.notifications;
}

impl mark_notification_read.mark_read {
    here.read = True;
    report {"success": True, "message": "Notification marked as read"};
}

impl mark_all_read.mark_all {
    # Get all notifications
    notifications = [here->:HasNotification:->(`?Notification)];
    
    for notif in notifications {
        notif.read = True;
    }
    
    report {"success": True, "message": "All notifications marked as read"};
}

# ============= MESSAGE IMPLEMENTATIONS =============

impl send_message.send {
    # Find recipient
    all_profiles = [root-->(`?Profile)];
    recipient = None;
    for profile in all_profiles {
        if profile.username == self.to_username {
            recipient = profile;
            break;
        }
    }
    
    if not recipient {
        report {"success": False, "message": "User not found"};
    }
    
    # Find or create conversation
    sender_username = here.username;
    conversations = [here->:InConversation:->(`?Conversation)];
    conversation = None;
    
    for conv in conversations {
        if (conv.participant1 == sender_username and conv.participant2 == self.to_username) or (conv.participant1 == self.to_username and conv.participant2 == sender_username) {
            conversation = conv;
            break;
        }
    }
    
    if not conversation {
        # Create new conversation
        conv_node = Conversation();
        conv_node.participant1 = sender_username;
        conv_node.participant2 = self.to_username;
        conv_node.last_message = self.content;
        conv_node.unread_count = 1;
        new_conv = root ++> conv_node;
        grant(new_conv[0], level=ConnectPerm);
        
        # Link both users to conversation
        here +>:InConversation():+> new_conv[0];
        recipient +>:InConversation():+> new_conv[0];
        
        conversation = new_conv[0];
    } else {
        # Update existing conversation
        conversation.last_message = self.content;
        conversation.last_message_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S");
        conversation.unread_count += 1;
    }
    
    # Create message
    msg_node = Message();
    msg_node.from_user = sender_username;
    msg_node.to_user = self.to_username;
    msg_node.content = self.content;
    msg_node.read = False;
    msg = conversation +>:HasMessage():+> msg_node;
    grant(msg[0], level=ReadPerm);
    
    report {"success": True, "message": "Message sent", "conversation_id": jid(conversation)};
}

impl get_conversations.fetch_conversations {
    # Get all conversations for this user
    conversations = [here->:InConversation:->(`?Conversation)];
    
    for conv in conversations {
        # Determine other participant
        other_user = conv.participant2 if conv.participant1 == here.username else conv.participant1;
        
        self.conversations.append({
            "id": jid(conv),
            "other_user": other_user,
            "last_message": conv.last_message,
            "last_message_time": conv.last_message_time,
            "unread_count": conv.unread_count
        });
    }
    
    report self.conversations;
}

impl get_messages.fetch_messages {
    # Find conversation with specified user
    conversations = [here->:InConversation:->(`?Conversation)];
    target_conversation = None;
    
    for conv in conversations {
        if (conv.participant1 == self.with_username or conv.participant2 == self.with_username) {
            target_conversation = conv;
            break;
        }
    }
    
    if not target_conversation {
        report self.messages;
    }
    
    # Get all messages in conversation
    messages = [target_conversation->:HasMessage:->(`?Message)];
    
    for msg in messages {
        self.messages.append({
            "id": jid(msg),
            "from_user": msg.from_user,
            "to_user": msg.to_user,
            "content": msg.content,
            "read": msg.read,
            "created_at": msg.created_at
        });
    }
    
    report self.messages;
}

impl mark_messages_read.mark_read {
    # Find conversation
    conversations = [here->:InConversation:->(`?Conversation)];
    target_conversation = None;
    
    for conv in conversations {
        if (conv.participant1 == self.with_username or conv.participant2 == self.with_username) {
            target_conversation = conv;
            break;
        }
    }
    
    if target_conversation {
        # Mark all messages from other user as read
        messages = [target_conversation->:HasMessage:->(`?Message)];
        for msg in messages {
            if msg.to_user == here.username and msg.from_user == self.with_username {
                msg.read = True;
            }
        }
        
        # Reset unread count
        target_conversation.unread_count = 0;
        
        report {"success": True, "message": "Messages marked as read"};
    } else {
        report {"success": False, "message": "Conversation not found"};
    }
}

# ============= COMMUNITY IMPLEMENTATIONS =============

impl create_community.create {
    # Create new community
    comm_node = Community();
    comm_node.name = self.name;
    comm_node.description = self.description;
    comm_node.creator = here.username;
    comm_node.member_count = 1;
    comm_node.is_private = self.is_private;
    new_community = root ++> comm_node;
    grant(new_community[0], level=ConnectPerm);
    
    # Creator automatically joins
    here +>:MemberOf():+> new_community[0];
    
    report {
        "success": True,
        "community_id": jid(new_community[0]),
        "name": self.name,
        "message": "Community created successfully"
    };
}

impl join_community.join {
    # Find community
    all_communities = [root-->(`?Community)];
    target_community = None;
    
    for community in all_communities {
        if jid(community) == self.community_id {
            target_community = community;
            break;
        }
    }
    
    if not target_community {
        report {"success": False, "message": "Community not found"};
    }
    
    # Check if already a member
    existing_membership = [here->:MemberOf:->target_community];
    if existing_membership {
        report {"success": False, "message": "Already a member"};
    }
    
    # Join community
    here +>:MemberOf():+> target_community;
    target_community.member_count += 1;
    
    report {"success": True, "message": "Joined community successfully"};
}

impl leave_community.leave {
    # Find community
    all_communities = [root-->(`?Community)];
    target_community = None;
    
    for community in all_communities {
        if jid(community) == self.community_id {
            target_community = community;
            break;
        }
    }
    
    if not target_community {
        report {"success": False, "message": "Community not found"};
    }
    
    # Check if member
    membership = [edge here ->:MemberOf:-> target_community];
    if not membership {
        report {"success": False, "message": "Not a member"};
    }
    
    # Leave community
    del membership[0];
    target_community.member_count -= 1;
    
    report {"success": True, "message": "Left community successfully"};
}

impl get_communities.fetch {
    all_communities = [root-->(`?Community)];
    
    for community in all_communities {
        # Apply search filter
        if self.search_query and self.search_query.lower() not in community.name.lower() {
            continue;
        }
        
        community_data = {
            "id": jid(community),
            "name": community.name,
            "description": community.description,
            "creator": community.creator,
            "member_count": community.member_count,
            "created_at": community.created_at,
            "is_private": community.is_private
        };
        
        self.communities.append(community_data);
    }
    
    report self.communities;
}

impl get_user_communities.fetch_user_communities {
    # Get communities user is a member of
    user_communities = [here->:MemberOf:->(`?Community)];
    
    for community in user_communities {
        self.communities.append({
            "id": jid(community),
            "name": community.name,
            "description": community.description,
            "creator": community.creator,
            "member_count": community.member_count,
            "created_at": community.created_at,
            "is_private": community.is_private
        });
    }
    
    report self.communities;
}

impl create_community_post.create_post {
    # Find community
    all_communities = [root-->(`?Community)];
    target_community = None;
    
    for community in all_communities {
        if jid(community) == self.community_id {
            target_community = community;
            break;
        }
    }
    
    if not target_community {
        report {"success": False, "message": "Community not found"};
    }
    
    # Check if user is a member
    membership = [here->:MemberOf:->target_community];
    if not membership {
        report {"success": False, "message": "Must be a member to post"};
    }
    
    # Create post
    post = CommunityPost();
    post.content = self.content;
    post.author = here.username;
    post_node = target_community +>:HasPost():+> post;
    grant(post_node[0], level=ReadPerm);
    
    report {
        "success": True,
        "post_id": jid(post_node[0]),
        "message": "Post created successfully"
    };
}

impl get_community_posts.fetch_posts {
    # Get all posts in community
    posts = [here->:HasPost:->(`?CommunityPost)];
    
    for post in posts {
        self.posts.append({
            "id": jid(post),
            "content": post.content,
            "author": post.author,
            "likes": post.likes,
            "created_at": post.created_at
        });
    }
    
    report self.posts;
}
