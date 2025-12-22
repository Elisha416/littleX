"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/ds/atoms/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/ds/atoms/card";
import { Label } from "@/ds/atoms/label";
import { Switch } from "@/ds/atoms/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ds/atoms/tabs";
import { 
  Bell, 
  Shield, 
  Palette, 
  Bot, 
  Globe, 
  Eye,
  Moon,
  Sun,
  Monitor,
  LogOutIcon
} from "lucide-react";
import { useAppTheme } from "../use-app-theme";
import { Badge } from "@/ds/atoms/badge";

interface SettingsSectionProps {
  logout?: () => void;
}

export function SettingsSection({ logout }: SettingsSectionProps) {
  const { theme, setTheme, isDark } = useAppTheme();
  
  // Notification settings
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    mentions: true,
    follows: true,
    likes: false,
    retweets: true,
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showActivity: true,
    allowMessages: true,
    showOnlineStatus: false,
  });

  // AI settings
  const [aiSettings, setAiSettings] = useState({
    smartReplies: true,
    contentSuggestions: true,
    engagementPrediction: true,
    autoHashtags: false,
    sentimentAnalysis: true,
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const handleAiChange = (key: string, value: boolean) => {
    setAiSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Tabs defaultValue="notifications" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="notifications">
          <Bell className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Notifications</span>
        </TabsTrigger>
        <TabsTrigger value="privacy">
          <Shield className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Privacy</span>
        </TabsTrigger>
        <TabsTrigger value="appearance">
          <Palette className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Appearance</span>
        </TabsTrigger>
        <TabsTrigger value="ai">
          <Bot className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">AI</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="notifications" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Preferences
            </CardTitle>
            <CardDescription>
              Choose what notifications you want to receive
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications via email
                </p>
              </div>
              <Switch
                checked={notifications.email}
                onCheckedChange={(value) => handleNotificationChange('email', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive push notifications in browser
                </p>
              </div>
              <Switch
                checked={notifications.push}
                onCheckedChange={(value) => handleNotificationChange('push', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Mentions & Replies</Label>
                <p className="text-sm text-muted-foreground">
                  When someone mentions or replies to you
                </p>
              </div>
              <Switch
                checked={notifications.mentions}
                onCheckedChange={(value) => handleNotificationChange('mentions', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>New Followers</Label>
                <p className="text-sm text-muted-foreground">
                  When someone follows you
                </p>
              </div>
              <Switch
                checked={notifications.follows}
                onCheckedChange={(value) => handleNotificationChange('follows', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Likes</Label>
                <p className="text-sm text-muted-foreground">
                  When someone likes your posts
                </p>
              </div>
              <Switch
                checked={notifications.likes}
                onCheckedChange={(value) => handleNotificationChange('likes', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Retweets</Label>
                <p className="text-sm text-muted-foreground">
                  When someone retweets your posts
                </p>
              </div>
              <Switch
                checked={notifications.retweets}
                onCheckedChange={(value) => handleNotificationChange('retweets', value)}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="privacy" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Privacy & Safety
            </CardTitle>
            <CardDescription>
              Control who can see your content and interact with you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Public Profile</Label>
                <p className="text-sm text-muted-foreground">
                  Allow anyone to see your profile and posts
                </p>
              </div>
              <Switch
                checked={privacy.profilePublic}
                onCheckedChange={(value) => handlePrivacyChange('profilePublic', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Activity Status</Label>
                <p className="text-sm text-muted-foreground">
                  Let others see when you're active
                </p>
              </div>
              <Switch
                checked={privacy.showActivity}
                onCheckedChange={(value) => handlePrivacyChange('showActivity', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow Direct Messages</Label>
                <p className="text-sm text-muted-foreground">
                  Let anyone send you direct messages
                </p>
              </div>
              <Switch
                checked={privacy.allowMessages}
                onCheckedChange={(value) => handlePrivacyChange('allowMessages', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Online Status</Label>
                <p className="text-sm text-muted-foreground">
                  Display when you're online to other users
                </p>
              </div>
              <Switch
                checked={privacy.showOnlineStatus}
                onCheckedChange={(value) => handlePrivacyChange('showOnlineStatus', value)}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="appearance" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </CardTitle>
            <CardDescription>
              Customize how Little X looks and feels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto p-4"
                  onClick={() => setTheme('light')}
                >
                  <Sun className="w-5 h-5" />
                  <span className="text-sm">Light</span>
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto p-4"
                  onClick={() => setTheme('dark')}
                >
                  <Moon className="w-5 h-5" />
                  <span className="text-sm">Dark</span>
                </Button>
                <Button
                  variant={theme === 'system' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto p-4"
                  onClick={() => setTheme('system')}
                >
                  <Monitor className="w-5 h-5" />
                  <span className="text-sm">System</span>
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Current Theme</Label>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {theme === 'system' ? '(Following system preference)' : '(Manual selection)'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="ai" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              AI Features
              <Badge variant="secondary" className="ml-2">Enhanced</Badge>
            </CardTitle>
            <CardDescription>
              Configure AI-powered features to enhance your experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Smart Reply Suggestions</Label>
                <p className="text-sm text-muted-foreground">
                  Get AI-powered reply suggestions for tweets
                </p>
              </div>
              <Switch
                checked={aiSettings.smartReplies}
                onCheckedChange={(value) => handleAiChange('smartReplies', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Content Suggestions</Label>
                <p className="text-sm text-muted-foreground">
                  Receive AI suggestions for what to post
                </p>
              </div>
              <Switch
                checked={aiSettings.contentSuggestions}
                onCheckedChange={(value) => handleAiChange('contentSuggestions', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Engagement Prediction</Label>
                <p className="text-sm text-muted-foreground">
                  See predicted engagement scores for your posts
                </p>
              </div>
              <Switch
                checked={aiSettings.engagementPrediction}
                onCheckedChange={(value) => handleAiChange('engagementPrediction', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Hashtag Suggestions</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically suggest relevant hashtags
                </p>
              </div>
              <Switch
                checked={aiSettings.autoHashtags}
                onCheckedChange={(value) => handleAiChange('autoHashtags', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Sentiment Analysis</Label>
                <p className="text-sm text-muted-foreground">
                  Analyze sentiment of your posts and replies
                </p>
              </div>
              <Switch
                checked={aiSettings.sentimentAnalysis}
                onCheckedChange={(value) => handleAiChange('sentimentAnalysis', value)}
              />
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">AI Status</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                AI features are powered by your enhanced backend. All processing happens securely on your server.
              </p>
              {logout && (
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={logout}
                  className="w-full"
                >
                  <LogOutIcon className="w-4 h-4 mr-2" />
                  Log out of LittleX
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}