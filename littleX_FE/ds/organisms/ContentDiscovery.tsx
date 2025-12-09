"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/ds/atoms/card";
import { Button } from "@/ds/atoms/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ds/atoms/tabs";
import { Compass, Users, MessageSquareText } from "lucide-react";

interface DiscoveryItem {
  type: "tweet" | "group" | "thread";
  data: any;
  reason: string;
}

export function ContentDiscovery() {
  const [discoveries, setDiscoveries] = useState<DiscoveryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const discoverContent = async (contentType: string) => {
    setLoading(true);
    try {
      // Call backend walker: discover_content
      const response = await fetch("/api/discover/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content_type: contentType }),
      });
      const data = await response.json();
      setDiscoveries(data.results || []);
    } catch (error) {
      console.error("Failed to discover content:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    discoverContent(value);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Compass className="h-5 w-5" />
          Discover Content
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="tweets">Posts</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4 mt-4">
            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 bg-muted animate-pulse rounded" />
                ))}
              </div>
            ) : discoveries.length > 0 ? (
              discoveries.map((item, idx) => (
                <Card key={idx} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {item.type === "tweet" && <MessageSquareText className="h-5 w-5 text-blue-500" />}
                      {item.type === "group" && <Users className="h-5 w-5 text-green-500" />}
                      
                      <div className="flex-1">
                        {item.type === "tweet" && (
                          <>
                            <p className="font-medium">@{item.data.username}</p>
                            <p className="text-sm mt-1">{item.data.content}</p>
                            <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                              <span>{item.data.likes?.length || 0} likes</span>
                              <span>{item.data.comments?.length || 0} comments</span>
                            </div>
                          </>
                        )}
                        
                        {item.type === "group" && (
                          <>
                            <p className="font-medium">{item.data.name}</p>
                            <p className="text-sm mt-1 text-muted-foreground">
                              {item.data.description}
                            </p>
                            <p className="text-xs mt-2 text-muted-foreground">
                              {item.data.member_count} members
                            </p>
                          </>
                        )}
                        
                        <p className="text-xs text-primary mt-2">{item.reason}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No discoveries yet. Start exploring!</p>
                <Button
                  onClick={() => discoverContent(activeTab)}
                  className="mt-4"
                  variant="outline"
                >
                  Discover Now
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
