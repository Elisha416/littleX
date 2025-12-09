"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, Heart, MessageCircle } from "lucide-react";

interface EngagementPredictorProps {
  content: string;
  followerCount?: number;
}

export function EngagementPredictor({ content, followerCount = 0 }: EngagementPredictorProps) {
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (content.length > 10) {
      const timer = setTimeout(() => {
        fetchPrediction();
      }, 1000); // Debounce
      return () => clearTimeout(timer);
    }
  }, [content]);

  const fetchPrediction = async () => {
    if (!content.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch("/api/engagement/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, follower_count: followerCount }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setPrediction(data.reports?.[0] || data);
      }
    } catch (error) {
      console.error("Failed to predict engagement:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!prediction && !loading) return null;

  return (
    <div className="mt-2 p-3 rounded-lg bg-muted/30 border border-border">
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="size-4 text-primary" />
        <span className="text-sm font-semibold">Predicted Engagement</span>
      </div>
      
      {loading ? (
        <div className="text-xs text-muted-foreground">Analyzing...</div>
      ) : prediction && (
        <div className="space-y-2">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Heart className="size-3" />
              <span>{prediction.predicted_likes || 0} likes</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="size-3" />
              <span>{prediction.predicted_comments || 0} comments</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Score: {Math.round((prediction.virality_score || 0) * 100)}%
            </div>
          </div>
          
          {prediction.suggestions && prediction.suggestions.length > 0 && (
            <div className="text-xs text-muted-foreground">
              💡 {prediction.suggestions[0]}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
