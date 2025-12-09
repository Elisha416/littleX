"use client";

import { AIWritingAssistant } from "@/ds/organisms/AIWritingAssistant";
import { TrendingSidebar } from "@/ds/organisms/TrendingSidebar";
import { AnalyticsDashboard } from "@/ds/organisms/AnalyticsDashboard";
import { ContentDiscovery } from "@/ds/organisms/ContentDiscovery";
import { ConversationThreads } from "@/ds/organisms/ConversationThreads";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ds/atoms/tabs";
import { useState } from "react";

export default function EnhancedFeaturesPage() {
  const [postContent, setPostContent] = useState("");

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">LittleX Enhanced</h1>
        <p className="text-muted-foreground">
          AI-powered social media features for better engagement
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="create">Create</TabsTrigger>
              <TabsTrigger value="discover">Discover</TabsTrigger>
              <TabsTrigger value="threads">Threads</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-4 mt-6">
              <h2 className="text-2xl font-semibold">Create Post with AI</h2>
              <AIWritingAssistant
                onSuggestionApply={(content) => setPostContent(content)}
                context={postContent}
              />
              
              {postContent && (
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-medium mb-2">Preview:</h3>
                  <p>{postContent}</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="discover" className="mt-6">
              <h2 className="text-2xl font-semibold mb-4">Discover Content</h2>
              <ContentDiscovery />
            </TabsContent>

            <TabsContent value="threads" className="mt-6">
              <h2 className="text-2xl font-semibold mb-4">Conversation Threads</h2>
              <ConversationThreads />
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <AnalyticsDashboard />
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <TrendingSidebar />
          
          <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border">
            <h3 className="font-semibold mb-3">✨ AI Features</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Smart content suggestions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Auto-generated hashtags</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Intelligent replies</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Trending topic detection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Personalized discovery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Engagement analytics</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-muted rounded-lg">
            <h3 className="font-semibold mb-3">📊 Quick Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Users</span>
                <span className="font-medium">1,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Posts Today</span>
                <span className="font-medium">567</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Trending Topics</span>
                <span className="font-medium">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Threads</span>
                <span className="font-medium">89</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
