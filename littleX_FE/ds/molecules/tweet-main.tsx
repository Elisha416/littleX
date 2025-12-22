import { TweetForm } from "../organisms/tweet-form";
import { TweetNode } from "@/nodes/tweet-node";
import { User } from "@/store/tweetSlice";
import { TweetCard } from "../organisms/tweet-card";
import { useSearchParams } from "next/navigation";
import { Button } from "../atoms/button";
import { Avatar, AvatarFallback, AvatarImage } from "../atoms/avatar";
import { useAppDispatch } from "@/store/useStore";
import { followRequestAction, fetchTweetsAction } from "@/modules/tweet";

type MainFeedProps = {
  feeds: TweetNode[];
  isLoading?: boolean;
  profile: User;
  userTweets: TweetNode[];
  searchResult: TweetNode[];
  suggestions: User[];
};

// Main Social Media Feed Component
const MainFeed = ({
  feeds,
  userTweets,
  searchResult,
  profile,
  suggestions,
  isLoading = false,
}: MainFeedProps) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "home";

  // Determine which data to display based on the URL parameter
  const getActiveData = (): TweetNode[] => {
    switch (activeTab) {
      case "profile":
      case "user":
        return userTweets;
      case "search":
        return searchResult;
      case "home":
      default:
        return feeds;
    }
  };

  const handleFollow = (id: string) => {
    dispatch(followRequestAction(id));
    dispatch(fetchTweetsAction());
  };

  const activeData = getActiveData();

  // Get tab title for better UX
  const getTabTitle = (): string => {
    switch (activeTab) {
      case "profile":
      case "user":
        return "Your Tweets";
      case "search":
        return searchResult.length > 0
          ? `Search Results (${searchResult.length})`
          : "Search Results";
      case "connect":
        return "Connect with People";
      case "home":
      default:
        return "Home Feed";
    }
  };

  const title = getTabTitle();

  // Get empty state message based on current tab
  const getEmptyStateMessage = (): string => {
    switch (activeTab) {
      case "profile":
      case "user":
        return "You haven't posted any tweets yet. Create your first tweet!";
      case "search":
        return "No tweets found. Try searching for something else.";
      case "connect":
        return "No recommendations available right now. Check back later!";
      case "home":
      default:
        return "No tweets to display. Follow some users or create a tweet!";
    }
  };

  // Show different loading states based on tab

  return (
    <div className="bg-background h-screen text-foreground flex flex-col">
      <div className="max-w-xl lg:max-w-2xl mx-auto w-full flex flex-col h-full">
        {/* Sticky TweetForm at the top - only show on home and profile tabs */}
        {(activeTab === "home" || activeTab === "profile") && (
          <div className="flex-shrink-0 bg-background/80 backdrop-blur-sm sticky top-0 z-10 mb-3">
            <div className="py-3">
              <TweetForm />
            </div>
          </div>
        )}

        {/* Tab title */}
        {activeTab === "search" && (
          <div className="flex-shrink-0 px-4 py-2 border-b border-border mb-3">
            <h2 className="text-xl font-semibold text-center">{title}</h2>
          </div>
        )}

        {/* Scrollable feed area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6">
            {activeTab === "connect" ? (
              suggestions.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {suggestions.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-card rounded-lg border shadow-sm">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${user.username}`} />
                          <AvatarFallback>{user.username.slice(0, 1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold text-lg">{user.username}</p>
                          <p className="text-muted-foreground text-sm">@{user.username.toLowerCase()}</p>
                          {/* <p className="text-xs text-muted-foreground mt-1">Suggested for you</p> */}
                        </div>
                      </div>
                      <Button onClick={() => handleFollow(user.id)}>Follow</Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-12">
                  <div className="text-4xl mb-4">👥</div>
                  <h3 className="text-lg font-medium mb-2">No suggestions yet</h3>
                  <p className="text-sm">{getEmptyStateMessage()}</p>
                </div>
              )
            ) : activeData.length > 0 ? (
              activeData.map((tweet, index) => (
                <TweetCard
                  key={`${tweet.id}-${index}`}
                  id={tweet.id}
                  username={tweet.username}
                  content={tweet.content}
                  comments={tweet.comments}
                  likes={tweet.likes}
                  created_at={tweet.created_at}
                  profile={profile}
                  hashtags={tweet.hashtags}
                  sentiment={tweet.sentiment}
                  sentiment_confidence={tweet.sentiment_confidence}
                  emotions={tweet.emotions}
                  virality_score={tweet.virality_score}
                />
              ))
            ) : (
              <div className="text-center text-muted-foreground py-12">
                <div className="max-w-md mx-auto">
                  <div className="text-4xl mb-4">📝</div>
                  <h3 className="text-lg font-medium mb-2">
                    {activeTab === "search"
                      ? "No results found"
                      : "No tweets yet"}
                  </h3>
                  <p className="text-sm">{getEmptyStateMessage()}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainFeed;
