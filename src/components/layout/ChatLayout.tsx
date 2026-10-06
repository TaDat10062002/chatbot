'use client';

import { useState } from 'react';

import ChatScreen from '../chat/ChatScreen';
import ChatSideBar from './ChatSideBar';

export default function ChatLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      <aside aria-label="Lịch sử trò chuyện" className={`hidden shrink-0 overflow-hidden border-r border-default-200 bg-default-50 transition-[width] duration-200 ease-out md:block ${isSidebarOpen ? 'w-80' : 'w-0 border-r-0'}`}>
        <div className="h-full w-full">
          <ChatSideBar onClose={() => setIsSidebarOpen(false)} />
        </div>
      </aside>
      <ChatScreen isSidebarOpen={isSidebarOpen} onSidebarOpen={() => setIsSidebarOpen(true)} />
    </div>
  );
}
