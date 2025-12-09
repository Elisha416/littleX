import React from "react";
import { SunIcon, MoonIcon, BellIcon, TrendingUp, Sparkles, RefreshCw, Search } from "lucide-react";
import { Button } from "../atoms/button";
import { useAppTheme } from "../use-app-theme";
import { Popover, PopoverContent, PopoverTrigger } from "../atoms/popover";
import { User } from "@/store/tweetSlice";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../atoms/avatar";
import { localStorageUtil } from "@/_core/utils";
import { useAppDispatch } from "@/store/useStore";
import {
  fetchTweetsAction,
  followRequestAction,
  unFollowRequestAction,
} from "@/modules/tweet";
import { useRouter } from "next/navigation";

interface RightTweetSidebarProps {
  userData: {
    username: string;
    email: string;
  };
  following: User[];
  suggetions: User[];
}
const RightTweetSidebar = ({
  userData,
  following,
  suggetions,
}: RightTweetSidebarProps) => {
  const dispatch = useAppDispatch();

  const { toggleTheme, isDark } = useAppTheme();
  const notifications =
    localStorageUtil.getItem<
      { content: string; status: "success" | "error"; time: string }[]
    >("NOTIFICATIONS") || [];

  const handleFollow = (id: string) => {
    dispatch(followRequestAction(id));
    dispatch(fetchTweetsAction());
  };

  const handleUnFollow = (id: string) => {
    dispatch(unFollowRequestAction(id));
    dispatch(fetchTweetsAction());
  };

  return (
    <div className=" h-screen w-full overflow-y-auto">
      {/* Header with actions */}
      <div className="flex items-center justify-between p-4 mb-6 border-b border-sidebar-border">
        <div className="flex items-center gap-x-2">
          <div className="p-1  rounded-full bg-gradient-to-tr from-blue-600 to-blue-900">
            <Avatar className=" size-10 ">
              <AvatarImage
                src={`https://i.pravatar.cc/150?u=${userData?.username}`}
                alt="User Avatar"
              />
              <AvatarFallback>{userData?.username.slice(0, 1)}</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <p className="text-sm font-medium text-sidebar-foreground max-w-[130px] truncate overflow-hidden text-ellipsis">
              {userData?.username.toUpperCase()}
            </p>
            <p className="text-xs text-muted-foreground max-w-[130px] truncate overflow-hidden text-ellipsis">
              {userData.email}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <SunIcon className="size-4 text-muted-foreground" />
            ) : (
              <MoonIcon className="size-4 text-muted-foreground" />
            )}
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle notifications"
              >
                <BellIcon className="size-4 text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="px-0 w-80">
              <h4 className="text-sm font-semibold text-sidebar-foreground mb-2 px-4">
                Notifications
              </h4>
              <ul className="space-y-2 max-h-[12.75rem] overflow-y-auto pl-4 pr-2">
                {notifications.map((item, index) => (
                  <li
                    key={index}
                    className="text-xs text-muted-foreground grid grid-cols-[1fr_3.6rem]"
                  >
                    <span>{item.content}</span>
                    <span className="text-right">{item.time}</span>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* AI-Powered Suggested For You Section */}
      <div className="mb-8 py-4 pr-1">
        <div className="flex items-center justify-between mb-4 px-4">
          <h3 className="text-lg font-semibold text-sidebar-foreground">
            🤖 AI Suggested
          </h3>
          {suggetions.length > 5 && (
            <Button variant="link" className="px-0 h-0">
              See All
            </Button>
          )}
        </div>
        <AIUserRecommendations onFollow={handleFollow} />
      </div>

      {/* Trending Topics Section */}
      <div className="mb-8 py-4 pr-1">
        <div className="flex items-center justify-between mb-4 px-4">
          <h3 className="text-lg font-semibold text-sidebar-foreground">
            🔥 Trending Topics
          </h3>
        </div>
        <TrendingTopics />
      </div>

      {/* Following Section */}
      <div className="mb-8 py-4 pr-1">
        <div className="flex items-center justify-between mb-4 px-4">
          <h3 className="text-lg font-semibold text-sidebar-foreground">
            Following
          </h3>
          {following && following.length > 5 && (
            <Button variant="link" className="px-0 h-0">
              See All
            </Button>
          )}
        </div>
        <div className="space-y-3 h-[30.5vh] overflow-y-auto pl-4 pr-2">
          {following &&
            following.map((user, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-x-3">
                  <div className="p-0.5  rounded-full bg-gradient-to-tr from-yellow-400 to-pink-600">
                    <Avatar className="w-10">
                      <AvatarImage
                        src={`https://i.pravatar.cc/150?u=${user.username}`}
                      />
                      <AvatarFallback>
                        {user?.username.slice(0, 1)}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-sidebar-foreground max-w-[100px] truncate overflow-hidden text-ellipsis">
                      {user.username}
                    </p>
                    {/* <p className="text-xs text-muted-foreground max-w-[100px] truncate overflow-hidden text-ellipsis">
                    @{user.username}
                  </p> */}
                  </div>
                </div>
                <Button className="h-8" onClick={() => handleUnFollow(user.id)}>
                  Unfollow
                </Button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

// AI User Recommendations Component
function AIUserRecommendations({ onFollow }: { onFollow: (id: string) => void }) {
  const [users, setUsers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [followingIds, setFollowingIds] = React.useState<Set<string>>(new Set());
  const router = useRouter();

  const fetchRecommendations = async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/users/recommendations");
      if (response.ok) {
        const data = await response.json();
        const recommendations = data.reports?.[0] || data || [];
        setUsers(Array.isArray(recommendations) ? recommendations : []);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchRecommendations();
  }, []);

  const handleFollow = async (userId: string) => {
    setFollowingIds(prev => new Set(prev).add(userId));
    await onFollow(userId);
    // Refresh recommendations after follow
    setTimeout(() => {
      fetchRecommendations();
    }, 1000);
  };

  const handleViewProfile = (username: string) => {
    router.push(`/profile/${username}`);
  };

  if (loading) {
    return (
      <div className="space-y-3 pl-4 pr-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 bg-muted rounded-full"></div>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded w-20"></div>
                <div className="h-3 bg-muted rounded w-16"></div>
              </div>
            </div>
            <div className="h-8 w-16 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-6 px-4">
        <Sparkles className="size-8 mx-auto mb-2 text-muted-foreground opacity-50" />
        <p className="text-muted-foreground text-sm">
          No recommendations yet
        </p>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={fetchRecommendations}
          className="mt-2"
        >
          <RefreshCw className="size-3 mr-1" />
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-end px-4 mb-2">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={fetchRecommendations}
          disabled={refreshing}
          className="h-7 text-xs"
        >
          <RefreshCw className={`size-3 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
      <div className="space-y-3 h-[30.5vh] overflow-y-auto pl-4 pr-2">
        {users.map((user, index) => (
          <div 
            key={user.id || index} 
            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors group"
          >
            <div 
              className="flex items-center gap-x-3 flex-1 cursor-pointer"
              onClick={() => handleViewProfile(user.username)}
            >
              <div className="p-0.5 rounded-full bg-gradient-to-tr from-purple-400 to-pink-600 group-hover:from-purple-500 group-hover:to-pink-700 transition-all">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${user.username}`} />
                  <AvatarFallback className="text-xs">
                    {user?.username?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate group-hover:text-primary transition-colors">
                  {user.username}
                </p>
                {user.interests && user.interests.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {user.interests.slice(0, 2).map((interest: string, idx: number) => (
                      <span 
                        key={idx}
                        className="text-xs px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <Button 
              className="h-8 ml-2 shrink-0" 
              onClick={(e) => {
                e.stopPropagation();
                handleFollow(user.id);
              }}
              disabled={followingIds.has(user.id)}
            >
              {followingIds.has(user.id) ? 'Following' : 'Follow'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Trending Topics Component
function TrendingTopics() {
  const [topics, setTopics] = React.useState<
    { name: string; tweet_count: number; trending_score: number; relevance?: number }[]
  >([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [lastUpdate, setLastUpdate] = React.useState<Date>(new Date());
  const router = useRouter();

  const fetchTrending = async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/trending/topics?limit=8");
      if (response.ok) {
        const data = await response.json();
        const trendingData = data.reports?.[0] || data || [];
        setTopics(Array.isArray(trendingData) ? trendingData : []);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error("Failed to fetch trending topics:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchTrending();
    // Refresh every 30 seconds
    const interval = setInterval(fetchTrending, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleTopicClick = (topicName: string) => {
    // Navigate to search tab with the topic as query
    router.push(`/?tab=search&q=${encodeURIComponent(topicName)}`);
    // Trigger search if there's a global search handler
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('search-topic', { detail: topicName }));
    }
  };

  const getTrendingEmoji = (index: number) => {
    if (index === 0) return "🔥";
    if (index === 1) return "⚡";
    if (index === 2) return "✨";
    return "📈";
  };

  const getTrendingColor = (index: number) => {
    if (index === 0) return "from-red-500 to-orange-500";
    if (index === 1) return "from-yellow-500 to-orange-500";
    if (index === 2) return "from-blue-500 to-purple-500";
    return "from-gray-500 to-gray-600";
  };

  if (loading) {
    return (
      <div className="space-y-3 pl-4 pr-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse p-3 rounded-lg bg-muted/20">
            <div className="flex items-center justify-between mb-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-8"></div>
            </div>
            <div className="h-3 bg-muted rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (topics.length === 0) {
    return (
      <div className="text-center py-6 px-4">
        <TrendingUp className="size-8 mx-auto mb-2 text-muted-foreground opacity-50" />
        <p className="text-muted-foreground text-sm mb-1">
          No trending topics yet
        </p>
        <p className="text-xs text-muted-foreground mb-3">
          Start posting to create trends!
        </p>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={fetchTrending}
          className="mt-2"
        >
          <RefreshCw className="size-3 mr-1" />
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 mb-2">
        <span className="text-xs text-muted-foreground">
          Updated {Math.floor((Date.now() - lastUpdate.getTime()) / 1000)}s ago
        </span>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={fetchTrending}
          disabled={refreshing}
          className="h-7 text-xs"
        >
          <RefreshCw className={`size-3 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
      <div className="space-y-2 max-h-[35vh] overflow-y-auto pl-4 pr-2">
        {topics.map((topic, index) => (
          <div
            key={`${topic.name}-${index}`}
            onClick={() => handleTopicClick(topic.name)}
            className="p-3 rounded-lg bg-gradient-to-br from-muted/30 to-muted/10 hover:from-muted/50 hover:to-muted/30 transition-all cursor-pointer border border-transparent hover:border-primary/20 group"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="text-lg shrink-0">{getTrendingEmoji(index)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary group-hover:text-primary/80 transition-colors truncate">
                    #{topic.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs font-bold bg-gradient-to-r ${getTrendingColor(index)} bg-clip-text text-transparent`}>
                  #{index + 1}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {topic.tweet_count.toLocaleString()} {topic.tweet_count === 1 ? "post" : "posts"}
              </p>
              {topic.trending_score && (
                <div className="flex items-center gap-1">
                  <TrendingUp className="size-3 text-green-500" />
                  <span className="text-xs font-medium text-green-600 dark:text-green-400">
                    {topic.trending_score.toFixed(1)}
                  </span>
                </div>
              )}
            </div>
            {topic.relevance && topic.relevance > 0 && (
              <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                  style={{ width: `${Math.min(topic.relevance * 100, 100)}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="px-4 pt-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => router.push('/trending')}
        >
          <Search className="size-3 mr-2" />
          View All Trending
        </Button>
      </div>
    </div>
  );
}

export default RightTweetSidebar;
