"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { Badge } from "@/ds/atoms/badge";
import { TrendingUp, Hash } from "lucide-react";

interface TrendingTopic {
  name: string;
  trending_score: number;
  tweet_count: number;
}

export function TrendingSidebar() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrendingTopics();
    // Refresh every 30 seconds
    const interval = setInterval(fetchTrendingTopics, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchTrendingTopics = async () => {
    try {
      // Call backend walker: get_trending_topics
      const response = await fetch("/api/trending/topics?limit=10");
      const data = await response.json();
      setTopics(data.results || []);
    } catch (error) {
      console.error("Failed to fetch trending topics:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Trending Topics
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-muted animate-pulse rounded" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {topics.map((topic, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 hover:bg-muted rounded-lg cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{topic.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {topic.tweet_count} posts
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">
                  {Math.round(topic.trending_score)}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
