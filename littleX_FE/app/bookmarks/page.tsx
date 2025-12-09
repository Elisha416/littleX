"use client";

import React from "react";
import { Bookmark, MoreHorizontal, RefreshCw } from "lucide-react";
import { Button } from "@/ds/atoms/button";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import RightTweetSidebar from "@/ds/molecules/right-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";
import { TweetCard } from "@/ds/organisms/tweet-card";

export default function BookmarksPage() {
  const { userData, logout, navMenu, following, suggestions, profile } =
    useDashboard();
  const [bookmarks, setBookmarks] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const fetchBookmarks = async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/bookmarks/list");
      if (response.ok) {
        const data = await response.json();
        setBookmarks(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchBookmarks();
  }, []);

  return (
    <ProtectedRoute>
      <ResponsiveDashboardTemplate
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute="/bookmarks"
          />
        }
        main={
          <div className="min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
              <div className="flex items-center justify-between p-4">
                <div>
                  <h1 className="text-xl font-bold">Bookmarks</h1>
                  <p className="text-sm text-muted-foreground">
                    @{userData.username.toLowerCase()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={fetchBookmarks}
                  disabled={refreshing}
                >
                  <RefreshCw
                    className={`w-5 h-5 ${refreshing ? "animate-spin" : ""}`}
                  />
                </Button>
              </div>
            </div>

            {/* Bookmarks List */}
            <div>
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : bookmarks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 px-4">
                  <Bookmark className="w-16 h-16 text-muted-foreground mb-4" />
                  <h2 className="text-2xl font-bold mb-2">
                    Save posts for later
                  </h2>
                  <p className="text-muted-foreground text-center max-w-sm">
                    Bookmark posts to easily find them again in the future. Click
                    the bookmark icon on any post to save it here.
                  </p>
                </div>
              ) : (
                <div>
                  {bookmarks.map((tweet) => (
                    <TweetCard
                      key={tweet.id}
                      id={tweet.id}
                      username={tweet.username}
                      content={tweet.content}
                      likes={tweet.likes || []}
                      comments={tweet.comments || []}
                      profile={profile.user}
                      created_at={tweet.created_at}
                      hashtags={tweet.hashtags}
                      sentiment={tweet.sentiment}
                      sentiment_confidence={tweet.sentiment_confidence}
                      emotions={tweet.emotions}
                      virality_score={tweet.virality_score}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        }
        rightSidebar={
          <RightTweetSidebar
            userData={userData}
            following={following}
            suggetions={suggestions}
          />
        }
        sidebarWidth="w-72"
      />
    </ProtectedRoute>
  );
}
