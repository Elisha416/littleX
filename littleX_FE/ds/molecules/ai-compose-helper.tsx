"use client";

import React, { useState } from "react";
import { Button } from "../atoms/button";
import { Sparkles, Lightbulb } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../atoms/popover";

interface AIComposeHelperProps {
  onSuggestionSelect: (suggestion: string) => void;
  context?: string;
}

export function AIComposeHelper({ onSuggestionSelect, context = "" }: AIComposeHelperProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/content/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context }),
      });
      
      if (response.ok) {
        const data = await response.json();
        // Handle both array and reports format
        const suggestionsData = Array.isArray(data) ? data : (data.reports?.[0] || []);
        setSuggestions(suggestionsData);
      }
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
      setSuggestions(["Share what's on your mind!", "What are you working on today?", "Tell us something interesting!"]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen && suggestions.length === 0) {
      fetchSuggestions();
    }
  };

  return (
    <Popover open={open} onOpenChange={handleOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2"
          type="button"
        >
          <Sparkles className="size-4" />
          AI Suggestions
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="start">
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="size-4 text-primary" />
            <h4 className="font-semibold text-sm">Content Ideas</h4>
          </div>
          
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-12 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onSuggestionSelect(suggestion);
                    setOpen(false);
                  }}
                  className="w-full text-left p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors text-sm"
                >
                  {suggestion}
                </button>
              ))}
              
              {suggestions.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No suggestions available
                </p>
              )}
            </div>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={fetchSuggestions}
            disabled={loading}
            className="w-full mt-2"
          >
            Get New Ideas
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
