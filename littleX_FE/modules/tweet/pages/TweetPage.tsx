"use client";

import React from "react";

import LeftTweetSideBar from "@/ds/molecules/left-tweet-sidebar";
import RightTweetSidebar from "@/ds/molecules/right-tweet-sidebar";
import MainFeed from "@/ds/molecules/tweet-main";
import CheckProfile from "@/ds/molecules/check-profile-dialog";
import { ProtectedRoute } from "@/ds/wrappers/prtoected-auth";
import {
  MobileNavBar,
  MobileBottomNav,
  MobileRightSidebar,
} from "@/ds/molecules/mobile-components";

import ResponsiveDashboardTemplate from "@/ds/templates/responsive-dashboard-template";
import { useDashboard } from "@/_core/hooks/useDashboard";

const TweetPage = () => {
  const {
    profile,
    userData,
    following,
    suggestions,
    isLoading,
    navMenu,
    currentTab,
    logout,
    handleSearch,
    handleFollow,
    handleUnfollow,
    feeds,
    searchResult,
    userTweets,
    isAuthenticated,
    initialCheckComplete,
  } = useDashboard();

  // Listen for search events from trending topics
  React.useEffect(() => {
    const handleSearchTopic = (event: CustomEvent) => {
      if (event.detail) {
        handleSearch(event.detail);
      }
    };

    window.addEventListener('search-topic', handleSearchTopic as EventListener);
    return () => {
      window.removeEventListener('search-topic', handleSearchTopic as EventListener);
    };
  }, [handleSearch]);
  return (
    <ProtectedRoute>
      {initialCheckComplete &&
        isAuthenticated &&
        profile?.user?.id !== "" &&
        profile?.user?.username === "" && (
          <CheckProfile open={true} isLoading={isLoading} />
        )}
      <ResponsiveDashboardTemplate
        // Mobile components
        mobileNavBar={
          <MobileNavBar userData={userData} onSearchSubmit={handleSearch} logout={logout} />
        }
        mobileBottomNav={<MobileBottomNav />}
        mobileRightSidebar={
          <MobileRightSidebar
            userData={userData}
            following={following}
            suggestions={suggestions}
            onFollow={handleFollow}
            onUnfollow={handleUnfollow}
          />
        }
        // Desktop components
        leftSidebar={
          <LeftTweetSideBar
            logout={logout}
            userData={userData}
            navMenu={navMenu}
            currentRoute={`/?tab=${currentTab}`}
          />
        }
        main={
          <MainFeed
            feeds={feeds}
            userTweets={userTweets}
            searchResult={searchResult}
            profile={profile.user}
            suggestions={suggestions}
            isLoading={isLoading}
          />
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
};

export default TweetPage;
