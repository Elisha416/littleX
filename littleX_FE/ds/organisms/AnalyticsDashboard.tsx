"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageSquare } from "lucide-react";

interface Analytics {
  total_tweets: number;
  total_likes: number;
  total_comments: number;
  total_views: number;
  engagement_rate: number;
  follower_count: number;
  following_count: number;
  avg_virality: number;
}

export function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      // Call backend walker: get_user_analytics
      const response = await fetch("/api/analytics/user");
      const data = await response.json();
      setAnalytics(data.analytics);
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="h-20 bg-muted animate-pulse rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!analytics) return null;

  const stats = [
    {
      title: "Total Posts",
      value: analytics.total_tweets,
      icon: BarChart3,
      color: "text-blue-500",
    },
    {
      title: "Total Views",
      value: analytics.total_views,
      icon: Eye,
      color: "text-purple-500",
    },
    {
      title: "Total Likes",
      value: analytics.total_likes,
      icon: Heart,
      color: "text-red-500",
    },
    {
      title: "Total Comments",
      value: analytics.total_comments,
      icon: MessageSquare,
      color: "text-green-500",
    },
    {
      title: "Followers",
      value: analytics.follower_count,
      icon: Users,
      color: "text-indigo-500",
    },
    {
      title: "Following",
      value: analytics.following_count,
      icon: Users,
      color: "text-cyan-500",
    },
    {
      title: "Engagement Rate",
      value: `${(analytics.engagement_rate * 100).toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-orange-500",
    },
    {
      title: "Avg Virality",
      value: analytics.avg_virality.toFixed(1),
      icon: TrendingUp,
      color: "text-pink-500",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
