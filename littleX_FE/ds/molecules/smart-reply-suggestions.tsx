"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../atoms/button";
import { Sparkles } from "lucide-react";

interface SmartReplySuggestionsProps {
  tweetContent: string;
  onReplySelect: (reply: string) => void;
}

export function SmartReplySuggestions({ tweetContent, onReplySelect }: SmartReplySuggestionsProps) {
  const [replies, setReplies] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const fetchReplies = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/content/smart-replies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tweet_id: tweetContent }),
      });
      
      if (response.ok) {
        const data = await response.json();
        const repliesData = Array.isArray(data) ? data : (data.reports?.[0] || []);
        setReplies(repliesData);
      }
    } catch (error) {
      console.error("Failed to fetch smart replies:", error);
      setReplies(["Great post!", "Thanks for sharing!", "Interesting perspective!"]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    if (!show && replies.length === 0) {
      fetchReplies();
    }
    setShow(!show);
  };

  return (
    <div className="space-y-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleToggle}
        className="gap-2 text-xs"
        type="button"
      >
        <Sparkles className="size-3" />
        {show ? "Hide" : "Show"} Smart Replies
      </Button>
      
      {show && (
        <div className="space-y-1.5">
          {loading ? (
            <div className="space-y-1.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-8 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            replies.map((reply, index) => (
              <button
                key={index}
                onClick={() => {
                  onReplySelect(reply);
                  setShow(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-sm"
              >
                {reply}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
