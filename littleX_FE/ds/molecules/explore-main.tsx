"use client";

import React, { useState, useEffect } from "react";
import { Search, TrendingUp, Hash, Users, Sparkles } from "lucide-react";
import { Input } from "../atoms/input";
import { Button } from "../atoms/button";
import { Card, CardContent, CardHeader, CardTitle } from "../atoms/card";
import { Badge } from "../atoms/badge";

interface ExploreMainProps {
  onSearch: (query: string) => void;
}

const ExploreMain = ({ onSearch }: ExploreMainProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch trending topics on component mount
  useEffect(() => {
    const fetchTrendingTopics = async () => {
      setIsLoading(true);
      try {
    const response = await fetch("/api/trending/topics");
        if (response.ok) {
          const data = await response.json();
          // Handle both array and object responses
          const topics = Array.isArray(data) ? data : (data.topics || []);
          setTrendingTopics(topics);
        }
      } catch (error) {
        console.error("Failed to fetch trending topics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrendingTopics();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const handleTopicClick = (topic: string) => {
    onSearch(topic);
  };

  // Mock data for explore sections
  const exploreCategories = [
    {
      title: "For You",
      icon: Sparkles,
      description: "Personalized content based on your interests",
      color: "text-purple-500",
    },
    {
      title: "Trending",
      icon: TrendingUp,
      description: "What's happening right now",
      color: "text-orange-500",
    },
    {
      title: "News",
      icon: Hash,
      description: "Latest news and updates",
      color: "text-blue-500",
    },
    {
      title: "Sports",
      icon: Users,
      description: "Sports updates and discussions",
      color: "text-green-500",
    },
  ];

  return (
    <div className="bg-background h-screen text-foreground flex flex-col">
      <div className="max-w-xl lg:max-w-2xl mx-auto w-full flex flex-col h-full">
        {/* Header */}
        <div className="flex-shrink-0 bg-background/80 backdrop-blur-sm sticky top-0 z-10 border-b border-border">
          <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Explore</h1>
            
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for topics, hashtags, or users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full rounded-full bg-muted/50 border-0 focus:bg-background focus:ring-2 focus:ring-primary"
              />
            </form>
          </div>
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-6">
            
            {/* Explore Categories */}
            <div className="grid grid-cols-2 gap-4">
              {exploreCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Card key={category.title} className="cursor-pointer hover:bg-accent/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <IconComponent className={`w-5 h-5 ${category.color}`} />
                        <h3 className="font-semibold">{category.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  Trending Topics
                  <Badge variant="secondary" className="ml-auto">Live</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-muted rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : trendingTopics.length > 0 ? (
                  <div className="space-y-3">
                    {trendingTopics.slice(0, 10).map((topic, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors group"
                        onClick={() => handleTopicClick(topic.hashtag || topic.topic)}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">#{index + 1} Trending</span>
                            {index < 3 && (
                              <Badge variant="destructive" className="text-xs">
                                Hot
                              </Badge>
                            )}
                          </div>
                          <p className="font-semibold group-hover:text-primary transition-colors">
                            {topic.hashtag || topic.topic}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {topic.count || Math.floor(Math.random() * 10000)} posts
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge variant="secondary" className="ml-2">
                            {topic.engagement_score ? `${Math.round(topic.engagement_score * 100)}%` : 'Hot'}
                          </Badge>
                          {topic.sentiment && (
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                topic.sentiment === 'positive' ? 'text-green-600' :
                                topic.sentiment === 'negative' ? 'text-red-600' : 'text-yellow-600'
                              }`}
                            >
                              {topic.sentiment}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No trending topics yet</h3>
                    <p className="text-sm text-muted-foreground">
                      Check back later to see what's trending!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI-Powered Content Discovery */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  AI Content Discovery
                  <Badge variant="secondary" className="ml-auto">Enhanced</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => handleTopicClick("ai recommendations")}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get Personalized Recommendations
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="ghost" 
                      className="h-auto p-4 flex flex-col items-start"
                      onClick={() => handleTopicClick("trending content")}
                    >
                      <TrendingUp className="w-5 h-5 mb-2 text-orange-500" />
                      <span className="font-medium">Trending Content</span>
                      <span className="text-xs text-muted-foreground">AI-curated trending posts</span>
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      className="h-auto p-4 flex flex-col items-start"
                      onClick={() => handleTopicClick("similar interests")}
                    >
                      <Users className="w-5 h-5 mb-2 text-green-500" />
                      <span className="font-medium">Similar Interests</span>
                      <span className="text-xs text-muted-foreground">Find like-minded users</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Popular Hashtags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="w-5 h-5 text-blue-500" />
                  Popular Hashtags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "#technology", "#ai", "#programming", "#design", "#startup",
                    "#innovation", "#coding", "#webdev", "#react", "#javascript"
                  ].map((hashtag) => (
                    <Badge
                      key={hashtag}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => handleTopicClick(hashtag)}
                    >
                      {hashtag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="w-5 h-5 text-blue-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => handleTopicClick("create thread")}
                  >
                    <Hash className="w-6 h-6 text-blue-500" />
                    <span className="text-sm font-medium">Start Thread</span>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => handleTopicClick("join community")}
                  >
                    <Users className="w-6 h-6 text-green-500" />
                    <span className="text-sm font-medium">Join Community</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Discover People */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-green-500" />
                  Discover People
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Find interesting people</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Discover new accounts to follow based on your interests
                  </p>
                  <Button variant="outline" onClick={() => handleTopicClick("people")}>
                    Browse Suggestions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreMain;