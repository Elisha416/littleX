"use client";

import React from "react";
import { ProfileSection } from "../organisms/profile-section";
import { SettingsSection } from "../organisms/settings-section";

interface SettingMainProps {
  logout?: () => void;
}

const SettingMain = ({ logout }: SettingMainProps) => {
  return (
    <div className="my-auto max-w-xl lg:max-w-2xl mx-auto flex flex-col items-center px-4">
      <div className="py-6">
        <h2 className="text-xl font-bold">Settings</h2>
      </div>
      <div className="w-full space-y-6">
        <ProfileSection />
        <SettingsSection logout={logout} />
      </div>
    </div>
  );
};

export default SettingMain;
