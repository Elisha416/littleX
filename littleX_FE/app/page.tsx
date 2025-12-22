"use client";

import TweetPage from "@/modules/tweet/pages/TweetPage";
import LoginPage from "@/modules/users/pages/login-page";
import { useAuth } from "@/modules/users/hooks/use-auth";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { isAuthenticated, initialCheckComplete, isLoading } = useAuth();

  if (!initialCheckComplete || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <TweetPage />;
}

