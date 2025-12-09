"use client";

import React from "react";
import {
  Settings,
  User,
  Shield,
  Bell,
  Palette,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/ds/atoms/button";
import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";
import useAppNavigation from "@/_core/hooks/useAppNavigation";

export default function MorePage() {
  const { userData, logout, navMenu } = useDashboard();
  const navigation = useAppNavigation();

  const menuItems = [
    {
      icon: Settings,
      label: "Settings and privacy",
      route: "/settings",
    },
    {
      icon: HelpCircle,
      label: "Help Center",
      route: "/help",
    },
    {
      icon: Palette,
      label: "Display",
      route: "/display",
    },
    {
      icon: Bell,
      label: "Notifications",
      route: "/notifications",
    },
    {
      icon: Shield,
      label: "Privacy and safety",
      route: "/privacy",
    },
    {
      icon: FileText,
      label: "Terms of Service",
      route: "/terms",
    },
    {
      icon: FileText,
      label: "Privacy Policy",
      route: "/privacy-policy",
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
            currentRoute="/more"
          />
        }
        main={
          <div className="min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
              <div className="p-4">
                <h1 className="text-xl font-bold">Settings and Support</h1>
              </div>
            </div>

            {/* Account Section */}
            <div className="border-b border-border">
              <div className="p-4">
                <h2 className="text-sm font-bold text-muted-foreground mb-3">
                  ACCOUNT
                </h2>
                <button
                  onClick={() => navigation.navigate("/?tab=profile")}
                  className="w-full flex items-center justify-between p-3 hover:bg-accent rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5" />
                    <div className="text-left">
                      <p className="font-semibold">{userData.username}</p>
                      <p className="text-sm text-muted-foreground">
                        View profile
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Settings Menu */}
            <div className="border-b border-border">
              <div className="p-4">
                <h2 className="text-sm font-bold text-muted-foreground mb-3">
                  SETTINGS AND SUPPORT
                </h2>
                <div className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => navigation.navigate(item.route)}
                      className="w-full flex items-center justify-between p-3 hover:bg-accent rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Logout */}
            <div className="p-4">
              <Button
                variant="destructive"
                className="w-full"
                onClick={logout}
              >
                <LogOut className="w-5 h-5 mr-2" />
                Log out @{userData.username.toLowerCase()}
              </Button>
            </div>
          </div>
        }
        rightSidebar={<div className="p-4"></div>}
        sidebarWidth="w-72"
      />
    </ProtectedRoute>
  );
}
