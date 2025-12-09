"use client";

import { useState } from "react";
import { Button } from "@/ds/atoms/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { MessageCircle, Send } from "lucide-react";

interface SmartReplyPanelProps {
  tweetId: string;
  onReplySelect: (reply: string) => void;
}

export function SmartReplyPanel({ tweetId, onReplySelect }: SmartReplyPanelProps) {
  const [replies, setReplies] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showReplies, setShowReplies] = useState(false);

  const generateSmartReplies = async () => {
    setLoading(true);
    setShowReplies(true);
    try {
      // Call backend walker: get_smart_replies
      const response = await fetch("/api/content/smart-replies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tweet_id: tweetId }),
      });
      const data = await response.json();
      setReplies(data.replies || []);
    } catch (error) {
      console.error("Failed to generate smart replies:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button
        onClick={generateSmartReplies}
        disabled={loading}
        variant="ghost"
        size="sm"
        className="w-full"
      >
        <MessageCircle className="h-4 w-4 mr-2" />
        {showReplies ? "Refresh Smart Replies" : "Get Smart Replies"}
      </Button>

      {showReplies && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Suggested Replies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {loading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-16 bg-muted animate-pulse rounded" />
                ))}
              </div>
            ) : replies.length > 0 ? (
              replies.map((reply, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-muted rounded-lg hover:bg-muted/80 cursor-pointer transition-colors group"
                  onClick={() => onReplySelect(reply)}
                >
                  <p className="text-sm">{reply}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Send className="h-3 w-3 mr-1" />
                    Use this reply
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No suggestions available</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
