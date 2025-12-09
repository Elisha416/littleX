"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { Button } from "@/ds/atoms/button";
import { Input } from "@/ds/atoms/input";
import { Textarea } from "@/ds/atoms/textarea";
import { MessageSquareText, Plus, Users, MessageCircle } from "lucide-react";

interface Thread {
  id: string;
  title: string;
  starter_content: string;
  participant_count: number;
  message_count: number;
  created_at: string;
}

export function ConversationThreads() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newThread, setNewThread] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);

  const createThread = async () => {
    if (!newThread.title || !newThread.content) return;
    
    setLoading(true);
    try {
      // Call backend walker: create_conversation_thread
      const response = await fetch("/api/threads/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newThread.title,
          starter_content: newThread.content,
        }),
      });
      const data = await response.json();
      
      if (data.success) {
        setThreads([data.thread, ...threads]);
        setNewThread({ title: "", content: "" });
        setShowCreateForm(false);
      }
    } catch (error) {
      console.error("Failed to create thread:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageSquareText className="h-5 w-5" />
              Conversation Threads
            </CardTitle>
            <Button
              onClick={() => setShowCreateForm(!showCreateForm)}
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Thread
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {showCreateForm && (
            <Card className="mb-4">
              <CardContent className="pt-6 space-y-3">
                <Input
                  placeholder="Thread title..."
                  value={newThread.title}
                  onChange={(e) => setNewThread({ ...newThread, title: e.target.value })}
                />
                <Textarea
                  placeholder="Start the conversation..."
                  value={newThread.content}
                  onChange={(e) => setNewThread({ ...newThread, content: e.target.value })}
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button onClick={createThread} disabled={loading}>
                    Create Thread
                  </Button>
                  <Button
                    onClick={() => setShowCreateForm(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {threads.length > 0 ? (
              threads.map((thread) => (
                <Card key={thread.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{thread.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {thread.starter_content}
                    </p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {thread.participant_count} participants
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        {thread.message_count} messages
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquareText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No conversation threads yet</p>
                <p className="text-sm">Start a discussion with your community!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
