'use client';

import { useSocket } from '@/hooks/useSocket';
import { useHydration } from '@/hooks/useHydration';
import { TopNavbar } from '@/components/TopNavbar';
import { Sidebar } from '@/components/Sidebar';
import { DashboardGrid } from '@/components/DashboardGrid';
import { ToastContainer } from '@/components/Toast';

export default function Home() {
  useSocket();
  useHydration();

  return (
    <div className="min-h-screen bg-background">
      <TopNavbar />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 ml-16">
          <DashboardGrid />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
