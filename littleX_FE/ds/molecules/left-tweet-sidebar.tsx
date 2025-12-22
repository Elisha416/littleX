"use client";

import React, {
  ForwardRefExoticComponent,
  JSX,
  RefAttributes,
  useState,
} from "react";
import {
  Search,
  LogOutIcon,
  LucideProps,
  Home,
  Bell,
  Mail,
  Bookmark,
  Users,
  User,
  MoreHorizontal,
  Settings,
  Feather,
} from "lucide-react";
import { cn } from "@/_core/utils";
import AppLogo from "../atoms/app-logo";
import { Avatar, AvatarFallback, AvatarImage } from "../atoms/avatar";
import { Button } from "../atoms/button";
import useAppNavigation from "@/_core/hooks/useAppNavigation";
import { NavMenu } from "@/_core/hooks/useDashboard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../atoms/dropdown-menu";

interface LeftTweetSidebarProps {
  userData: {
    username: string;
    email: string;
  };
  navMenu: NavMenu[];
  logout: () => void;
  currentRoute?: string;
}

const LeftTweetSidebar = ({
  userData,
  navMenu,
  logout,
  currentRoute = "",
}: LeftTweetSidebarProps) => {
  const navigation = useAppNavigation();

  const handleNavigation = (route: string) => {
    navigation.navigate(route);
  };

  // X-style navigation items
  const xNavItems = [
    { name: "Home", icon: Home, route: "/?tab=home" },
    { name: "Explore", icon: Search, route: "/explore" },
    { name: "Notifications", icon: Bell, route: "/notifications" },
    { name: "Messages", icon: Mail, route: "/messages" },
    { name: "Bookmarks", icon: Bookmark, route: "/bookmarks" },
    { name: "Communities", icon: Users, route: "/communities" },
    { name: "My Tweets", icon: User, route: "/?tab=profile" },
    { name: "Connect", icon: Users, route: "/?tab=connect" },
    { name: "Settings", icon: Settings, route: "/settings" },
  ];

  return (
    <div className="w-full h-screen flex flex-col px-2">
      {/* Logo */}
      <div className="p-3 mb-1">
        <button
          onClick={() => handleNavigation("/")}
          className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-accent transition-colors"
        >
          <AppLogo width={28} height={28} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-1">
          {xNavItems.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === "/?tab=home" && currentRoute === "/");
            const IconComponent = item.icon;

            return (
              <li key={item.name}>
                <button
                  onClick={() => handleNavigation(item.route)}
                  className={cn(
                    "w-full flex items-center gap-5 px-4 py-3 text-xl rounded-full hover:bg-accent transition-colors group",
                    isActive && "font-bold"
                  )}
                >
                  <IconComponent
                    className={cn(
                      "w-7 h-7",
                      isActive ? "stroke-[2.5]" : "stroke-[2]"
                    )}
                  />
                  <span className="hidden xl:inline">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Tweet Button */}
        <div className="mt-4 px-2">
          <Button
            onClick={() => {
              // Focus on tweet compose
              const composeElement = document.querySelector(
                'textarea[placeholder*="What"]'
              );
              if (composeElement) {
                (composeElement as HTMLElement).focus();
              }
            }}
            className="w-full h-12 rounded-full text-base font-bold hidden xl:flex"
            size="lg"
          >
            Post
          </Button>
          {/* Icon only for smaller screens */}
          <Button
            onClick={() => {
              const composeElement = document.querySelector(
                'textarea[placeholder*="What"]'
              );
              if (composeElement) {
                (composeElement as HTMLElement).focus();
              }
            }}
            className="w-12 h-12 rounded-full xl:hidden flex items-center justify-center p-0"
            size="icon"
          >
            <Feather className="w-6 h-6" />
          </Button>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-3 mb-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full flex items-center gap-3 p-3 rounded-full hover:bg-accent transition-colors">
              <Avatar className="w-10 h-10">
                <AvatarImage
                  src={`https://i.pravatar.cc/150?u=${userData?.username}`}
                  alt="User Avatar"
                />
                <AvatarFallback>{userData?.username.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div className="hidden xl:flex flex-1 items-center justify-between">
                <div className="flex flex-col items-start">
                  <p className="text-sm font-bold leading-tight">
                    {userData?.username}
                  </p>
                  <p className="text-sm text-muted-foreground leading-tight">
                    @{userData?.username.toLowerCase()}
                  </p>
                </div>
                <MoreHorizontal className="w-5 h-5" />
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => handleNavigation("/?tab=profile")}>
              <User className="w-4 h-4 mr-2" />
              View Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleNavigation("/settings")}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
              <LogOutIcon className="w-4 h-4 mr-2" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default LeftTweetSidebar;
