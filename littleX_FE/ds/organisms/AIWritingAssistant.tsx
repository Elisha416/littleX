"use client";

import { useState } from "react";
import { Button } from "@/ds/atoms/button";
import { Textarea } from "@/ds/atoms/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { Sparkles, Wand2, Hash, MessageSquare } from "lucide-react";

interface AIWritingAssistantProps {
  onSuggestionApply: (content: string) => void;
  context?: string;
}

export function AIWritingAssistant({ onSuggestionApply, context = "" }: AIWritingAssistantProps) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generateSuggestions = async () => {
    setLoading(true);
    try {
      // Call backend walker: get_content_suggestions
      const response = await fetch("/api/content/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: input || context, suggestion_type: "post" }),
      });
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error("Failed to generate suggestions:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateHashtags = async () => {
    setLoading(true);
    try {
      // Call backend walker: auto_generate_hashtags
      const response = await fetch("/api/content/hashtags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: input }),
      });
      const data = await response.json();
      setHashtags(data.hashtags || []);
    } catch (error) {
      console.error("Failed to generate hashtags:", error);
    } finally {
      setLoading(false);
    }
  };

  const improveWriting = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/content/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: input }),
      });
      const data = await response.json();
      if (data.improved) {
        setInput(data.improved);
      }
    } catch (error) {
      console.error("Failed to improve writing:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          AI Writing Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Start writing or ask for suggestions..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="resize-none"
        />

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={generateSuggestions}
            disabled={loading}
            variant="outline"
            size="sm"
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Get Suggestions
          </Button>
          <Button
            onClick={generateHashtags}
            disabled={loading || !input}
            variant="outline"
            size="sm"
          >
            <Hash className="h-4 w-4 mr-2" />
            Generate Hashtags
          </Button>
          <Button
            onClick={improveWriting}
            disabled={loading || !input}
            variant="outline"
            size="sm"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Improve Writing
          </Button>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Suggestions:</h4>
            {suggestions.map((suggestion, idx) => (
              <div
                key={idx}
                className="p-3 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                onClick={() => onSuggestionApply(suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}

        {hashtags.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Suggested Hashtags:</h4>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm cursor-pointer hover:bg-primary/20"
                  onClick={() => setInput(input + " " + tag)}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
