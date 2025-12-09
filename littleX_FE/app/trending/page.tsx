"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { TrendingUp, Search, ArrowLeft, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/ds/atoms/button";
import { Input } from "@/ds/atoms/input";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";

export default function TrendingPage() {
  const router = useRouter();
  const { userData, logout, navMenu } = useDashboard();
  const [topics, setTopics] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");

  const fetchTrending = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/trending/topics?limit=20");
      if (response.ok) {
        const data = await response.json();
        setTopics(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Failed to fetch trending:", error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchTrending();
  }, []);

  const handleTopicClick = (topicName: string) => {
    router.push(`/?tab=search&q=${encodeURIComponent(topicName)}`);
  };

  const filteredTopics = topics.filter(topic =>
    topic.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTrendingEmoji = (index: number) => {
    if (index === 0) return "🔥";
    if (index === 1) return "⚡";
    if (index === 2) return "✨";
    if (index < 10) return "📈";
    return "💫";
  };

  const getTrendingColor = (index: number) => {
    if (index === 0) return "from-red-500 to-orange-500";
    if (index === 1) return "from-yellow-500 to-orange-500";
    if (index === 2) return "from-blue-500 to-purple-500";
    return "from-gray-500 to-gray-600";
  };

  return (
    <ProtectedRoute>
      <ResponsiveDashboardTemplate
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute="/trending"
          />
        }
        main={
          <div className="max-w-3xl mx-auto p-6">
            {/* Header */}
            <div className="mb-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="mb-4"
              >
                <ArrowLeft className="size-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold flex items-center gap-2">
                    <TrendingUp className="size-8 text-primary" />
                    Trending Topics
                  </h1>
                  <p className="text-muted-foreground mt-1">
                    Discover what's popular right now
                  </p>
                </div>
                <Button onClick={fetchTrending} variant="outline" size="sm">
                  <RefreshCw className="size-4 mr-2" />
                  Refresh
                </Button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search trending topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse p-4 rounded-lg bg-muted/20">
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-5 bg-muted rounded w-3/4"></div>
                      <div className="h-5 bg-muted rounded w-12"></div>
                    </div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && filteredTopics.length === 0 && (
              <div className="text-center py-12">
                <Sparkles className="size-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-xl font-semibold mb-2">
                  {searchQuery ? "No topics found" : "No trending topics yet"}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery
                    ? "Try a different search term"
                    : "Start posting to create trends!"}
                </p>
                {searchQuery && (
                  <Button onClick={() => setSearchQuery("")} variant="outline">
                    Clear Search
                  </Button>
                )}
              </div>
            )}

            {/* Topics Grid */}
            {!loading && filteredTopics.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTopics.map((topic, index) => (
                  <div
                    key={`${topic.name}-${index}`}
                    onClick={() => handleTopicClick(topic.name)}
                    className="p-4 rounded-lg bg-gradient-to-br from-muted/30 to-muted/10 hover:from-muted/50 hover:to-muted/30 transition-all cursor-pointer border border-transparent hover:border-primary/20 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="text-2xl shrink-0">{getTrendingEmoji(index)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-lg font-bold text-primary group-hover:text-primary/80 transition-colors truncate">
                            #{topic.name}
                          </p>
                        </div>
                      </div>
                      <span className={`text-sm font-bold bg-gradient-to-r ${getTrendingColor(index)} bg-clip-text text-transparent`}>
                        #{index + 1}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        {topic.tweet_count?.toLocaleString() || 0} {topic.tweet_count === 1 ? "post" : "posts"}
                      </p>
                      {topic.trending_score && (
                        <div className="flex items-center gap-1">
                          <TrendingUp className="size-4 text-green-500" />
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">
                            {topic.trending_score.toFixed(1)}
                          </span>
                        </div>
                      )}
                    </div>
                    {topic.relevance && topic.relevance > 0 && (
                      <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                          style={{ width: `${Math.min(topic.relevance * 100, 100)}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        }
        rightSidebar={<div className="p-4"></div>}
        sidebarWidth="w-72"
      />
    </ProtectedRoute>
  );
}
