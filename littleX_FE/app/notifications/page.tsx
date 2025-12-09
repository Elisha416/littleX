"use client";

import React from "react";
import { Bell, Settings, RefreshCw, Heart, MessageCircle, UserPlus } from "lucide-react";
import { Button } from "@/ds/atoms/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/ds/atoms/avatar";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import RightTweetSidebar from "@/ds/molecules/right-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";
import { useRouter } from "next/navigation";

export default function NotificationsPage() {
  const { userData, logout, navMenu, following, suggestions } = useDashboard();
  const [activeTab, setActiveTab] = React.useState<"all" | "mentions">("all");
  const [notifications, setNotifications] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const router = useRouter();

  const fetchNotifications = async () => {
    setRefreshing(true);
    try {
      const response = await fetch("/api/notifications/list");
      if (response.ok) {
        const data = await response.json();
        setNotifications(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchNotifications();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await fetch("/api/notifications/mark-all-read", { method: "POST" });
      fetchNotifications();
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const handleNotificationClick = async (notification: any) => {
    // Mark as read
    if (!notification.read) {
      try {
        await fetch("/api/notifications/mark-read", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notificationId: notification.id }),
        });
      } catch (error) {
        console.error("Error marking as read:", error);
      }
    }

    // Navigate to tweet if applicable
    if (notification.tweet_id) {
      router.push(`/?tweet=${notification.tweet_id}`);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "like":
        return <Heart className="w-5 h-5 text-red-500" fill="currentColor" />;
      case "comment":
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case "follow":
        return <UserPlus className="w-5 h-5 text-green-500" />;
      default:
        return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  const getTimeAgo = (createdAt: string) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const filteredNotifications =
    activeTab === "mentions"
      ? notifications.filter((n) => n.type === "mention")
      : notifications;

  return (
    <ProtectedRoute>
      <ResponsiveDashboardTemplate
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute="/notifications"
          />
        }
        main={
          <div className="min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
              <div className="flex items-center justify-between p-4">
                <h1 className="text-xl font-bold">Notifications</h1>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={fetchNotifications}
                    disabled={refreshing}
                  >
                    <RefreshCw
                      className={`w-5 h-5 ${refreshing ? "animate-spin" : ""}`}
                    />
                  </Button>
                  {notifications.some((n) => !n.read) && (
                    <Button variant="ghost" size="sm" onClick={handleMarkAllRead}>
                      Mark all read
                    </Button>
                  )}
                </div>
              </div>
              {/* Tabs */}
              <div className="flex border-b border-border">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`flex-1 py-4 text-sm font-semibold hover:bg-accent transition-colors relative ${
                    activeTab === "all" ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  All
                  {activeTab === "all" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("mentions")}
                  className={`flex-1 py-4 text-sm font-semibold hover:bg-accent transition-colors relative ${
                    activeTab === "mentions" ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  Mentions
                  {activeTab === "mentions" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                  )}
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div>
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <RefreshCw className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 px-4">
                  <Bell className="w-16 h-16 text-muted-foreground mb-4" />
                  <h2 className="text-2xl font-bold mb-2">No notifications yet</h2>
                  <p className="text-muted-foreground text-center">
                    When someone likes, comments, or follows you, you'll see it here.
                  </p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-4 border-b border-border hover:bg-accent/50 transition-colors cursor-pointer ${
                      !notification.read ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="shrink-0">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <Avatar className="w-10 h-10 shrink-0">
                        <AvatarImage
                          src={`https://i.pravatar.cc/150?u=${notification.from_user}`}
                        />
                        <AvatarFallback>
                          {notification.from_user[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-bold">{notification.from_user}</span>{" "}
                          {notification.content}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {getTimeAgo(notification.created_at)}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                      )}
                    </div>
                  </div>
                ))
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
