"use client";

import React from "react";
import { Users, Plus, Search, Loader2 } from "lucide-react";
import { Button } from "@/ds/atoms/button";
import { Input } from "@/ds/atoms/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/ds/atoms/avatar";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import RightTweetSidebar from "@/ds/molecules/right-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";
import { useToast } from "@/ds/atoms/hooks/use-toast";

interface Community {
  id: string;
  name: string;
  description: string;
  creator: string;
  member_count: number;
  created_at: string;
  is_private: boolean;
}

export default function CommunitiesPage() {
  const { userData, logout, navMenu, following, suggestions } = useDashboard();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = React.useState<"discover" | "your">("discover");
  const [allCommunities, setAllCommunities] = React.useState<Community[]>([]);
  const [userCommunities, setUserCommunities] = React.useState<Community[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [joiningId, setJoiningId] = React.useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = React.useState(false);
  const [newCommunity, setNewCommunity] = React.useState({
    name: "",
    description: "",
    is_private: false,
  });
  const [creating, setCreating] = React.useState(false);

  // Fetch all communities
  const fetchAllCommunities = React.useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/communities/list?search=${searchQuery}`);
      const data = await response.json();
      setAllCommunities(data.reports?.[0] || []);
    } catch (error) {
      console.error("Error fetching communities:", error);
      toast({
        title: "Error",
        description: "Failed to load communities",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [searchQuery, toast]);

  // Fetch user's communities
  const fetchUserCommunities = React.useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch("/api/communities/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setUserCommunities(data.reports?.[0] || []);
    } catch (error) {
      console.error("Error fetching user communities:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchAllCommunities();
    fetchUserCommunities();
  }, [fetchAllCommunities, fetchUserCommunities]);

  const handleJoinCommunity = async (communityId: string) => {
    try {
      setJoiningId(communityId);
      const token = localStorage.getItem("token");
      const response = await fetch("/api/communities/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ community_id: communityId }),
      });

      const data = await response.json();
      
      if (data.reports?.[0]?.success) {
        toast({
          title: "Success",
          description: "Joined community successfully",
        });
        fetchAllCommunities();
        fetchUserCommunities();
      } else {
        toast({
          title: "Error",
          description: data.reports?.[0]?.message || "Failed to join community",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error joining community:", error);
      toast({
        title: "Error",
        description: "Failed to join community",
        variant: "destructive",
      });
    } finally {
      setJoiningId(null);
    }
  };

  const handleLeaveCommunity = async (communityId: string) => {
    try {
      setJoiningId(communityId);
      const token = localStorage.getItem("token");
      const response = await fetch("/api/communities/leave", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ community_id: communityId }),
      });

      const data = await response.json();
      
      if (data.reports?.[0]?.success) {
        toast({
          title: "Success",
          description: "Left community successfully",
        });
        fetchAllCommunities();
        fetchUserCommunities();
      } else {
        toast({
          title: "Error",
          description: data.reports?.[0]?.message || "Failed to leave community",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error leaving community:", error);
      toast({
        title: "Error",
        description: "Failed to leave community",
        variant: "destructive",
      });
    } finally {
      setJoiningId(null);
    }
  };

  const isUserMember = (communityId: string) => {
    return userCommunities.some((c) => c.id === communityId);
  };

  const handleCreateCommunity = async () => {
    if (!newCommunity.name.trim()) {
      toast({
        title: "Error",
        description: "Community name is required",
        variant: "destructive",
      });
      return;
    }

    try {
      setCreating(true);
      const token = localStorage.getItem("token");
      const response = await fetch("/api/communities/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCommunity),
      });

      const data = await response.json();
      
      if (data.reports?.[0]?.success) {
        toast({
          title: "Success",
          description: "Community created successfully",
        });
        setShowCreateDialog(false);
        setNewCommunity({ name: "", description: "", is_private: false });
        fetchAllCommunities();
        fetchUserCommunities();
      } else {
        toast({
          title: "Error",
          description: data.reports?.[0]?.message || "Failed to create community",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error creating community:", error);
      toast({
        title: "Error",
        description: "Failed to create community",
        variant: "destructive",
      });
    } finally {
      setCreating(false);
    }
  };

  const communities = activeTab === "discover" ? allCommunities : userCommunities;

  return (
    <ProtectedRoute>
      <ResponsiveDashboardTemplate
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute="/communities"
          />
        }
        main={
          <div className="min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
              <div className="flex items-center justify-between p-4">
                <h1 className="text-xl font-bold">Communities</h1>
                <Button size="sm" onClick={() => setShowCreateDialog(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create
                </Button>
              </div>
              {/* Tabs */}
              <div className="flex border-b border-border">
                <button
                  onClick={() => setActiveTab("discover")}
                  className={`flex-1 py-4 text-sm font-semibold hover:bg-accent transition-colors relative ${
                    activeTab === "discover" ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  Discover
                  {activeTab === "discover" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("your")}
                  className={`flex-1 py-4 text-sm font-semibold hover:bg-accent transition-colors relative ${
                    activeTab === "your" ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  Your communities
                  {activeTab === "your" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                  )}
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search communities"
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Communities List */}
            <div className="p-4">
              {loading ? (
                <div className="flex justify-center py-20">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : communities.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <Users className="w-16 h-16 text-muted-foreground mb-4" />
                  <h2 className="text-2xl font-bold mb-2">
                    {activeTab === "discover"
                      ? "No communities found"
                      : "No communities yet"}
                  </h2>
                  <p className="text-muted-foreground text-center max-w-sm">
                    {activeTab === "discover"
                      ? "Be the first to create a community!"
                      : "Join communities to connect with people who share your interests"}
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {communities.map((community) => {
                    const isMember = isUserMember(community.id);
                    const isJoining = joiningId === community.id;
                    
                    return (
                      <div
                        key={community.id}
                        className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex gap-4">
                          <Avatar className="w-16 h-16 rounded-lg">
                            <AvatarImage
                              src={`https://i.pravatar.cc/150?u=${community.name}`}
                            />
                            <AvatarFallback>
                              <Users className="w-8 h-8" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{community.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {community.member_count.toLocaleString()} members
                            </p>
                            <p className="text-sm mb-2">{community.description}</p>
                            <p className="text-xs text-muted-foreground mb-3">
                              Created by @{community.creator}
                            </p>
                            <Button
                              size="sm"
                              variant={isMember ? "outline" : "default"}
                              onClick={() =>
                                isMember
                                  ? handleLeaveCommunity(community.id)
                                  : handleJoinCommunity(community.id)
                              }
                              disabled={isJoining}
                            >
                              {isJoining ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  {isMember ? "Leaving..." : "Joining..."}
                                </>
                              ) : isMember ? (
                                "Leave"
                              ) : (
                                "Join"
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Create Community Dialog */}
            {showCreateDialog && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-background rounded-lg max-w-md w-full p-6 border border-border">
                  <h2 className="text-xl font-bold mb-4">Create Community</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Community Name
                      </label>
                      <Input
                        placeholder="Enter community name"
                        value={newCommunity.name}
                        onChange={(e) =>
                          setNewCommunity({ ...newCommunity, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Description
                      </label>
                      <textarea
                        className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background"
                        placeholder="Describe your community"
                        value={newCommunity.description}
                        onChange={(e) =>
                          setNewCommunity({
                            ...newCommunity,
                            description: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="private"
                        checked={newCommunity.is_private}
                        onChange={(e) =>
                          setNewCommunity({
                            ...newCommunity,
                            is_private: e.target.checked,
                          })
                        }
                      />
                      <label htmlFor="private" className="text-sm">
                        Make this community private
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setShowCreateDialog(false);
                        setNewCommunity({ name: "", description: "", is_private: false });
                      }}
                      disabled={creating}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleCreateCommunity}
                      disabled={creating}
                    >
                      {creating ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create"
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        }
        rightSidebar={
          <RightTweetSidebar
            userData={userData}
            following={following}
            suggetions={suggestions}
          />
        }
        sidebarWidth="w-72"
      />
    </ProtectedRoute>
  );
}
