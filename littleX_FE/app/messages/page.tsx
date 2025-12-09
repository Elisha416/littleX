"use client";

import React from "react";
import { Mail, Settings, Search } from "lucide-react";
import { Button } from "@/ds/atoms/button";
import { Input } from "@/ds/atoms/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/ds/atoms/avatar";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";

export default function MessagesPage() {
  const { userData, logout, navMenu } = useDashboard();
  const [selectedChat, setSelectedChat] = React.useState<number | null>(null);

  // Mock messages - replace with real data
  const conversations = [
    {
      id: 1,
      user: "john_doe",
      lastMessage: "Hey, how are you?",
      time: "2h ago",
      unread: true,
    },
    {
      id: 2,
      user: "jane_smith",
      lastMessage: "Thanks for the follow!",
      time: "1d ago",
      unread: false,
    },
  ];

  return (
    <ProtectedRoute>
      <ResponsiveDashboardTemplate
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute="/messages"
          />
        }
        main={
          <div className="min-h-screen flex">
            {/* Conversations List */}
            <div className="w-full md:w-96 border-r border-border">
              {/* Header */}
              <div className="sticky top-0 z-10 bg-background border-b border-border">
                <div className="flex items-center justify-between p-4">
                  <h1 className="text-xl font-bold">Messages</h1>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                      <Settings className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Mail className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                {/* Search */}
                <div className="p-4 pt-0">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search Direct Messages"
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              {/* Conversations */}
              <div>
                {conversations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 px-4">
                    <Mail className="w-16 h-16 text-muted-foreground mb-4" />
                    <h2 className="text-xl font-bold mb-2">No messages yet</h2>
                    <p className="text-muted-foreground text-center text-sm">
                      Start a conversation by sending a message.
                    </p>
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedChat(conv.id)}
                      className={`p-4 border-b border-border hover:bg-accent cursor-pointer transition-colors ${
                        selectedChat === conv.id ? "bg-accent" : ""
                      }`}
                    >
                      <div className="flex gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage
                            src={`https://i.pravatar.cc/150?u=${conv.user}`}
                          />
                          <AvatarFallback>{conv.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-sm truncate">
                              {conv.user}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {conv.time}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {conv.lastMessage}
                          </p>
                        </div>
                        {conv.unread && (
                          <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Chat Area */}
            <div className="hidden md:flex flex-1 items-center justify-center">
              {selectedChat ? (
                <div className="text-center">
                  <h2 className="text-xl font-bold mb-2">Chat with user</h2>
                  <p className="text-muted-foreground">
                    Message functionality coming soon!
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2">Select a message</h2>
                  <p className="text-muted-foreground">
                    Choose from your existing conversations or start a new one.
                  </p>
                </div>
              )}
            </div>
          </div>
        }
        rightSidebar={<div className="p-4"></div>}
        sidebarWidth="w-72"
      />
    </ProtectedRoute>
  );
}
