"use client";

import DashboardRoom from "@/components/DashboardRoom";
import ChangeTimerSettingsModal from "@/components/ChangeTimerSettingsModal";

export default function ComponentPreview() {
    return (
        <main className="min-h-screen bg-black flex items-center justify-center">
            <ChangeTimerSettingsModal />
        </main>
    );
}