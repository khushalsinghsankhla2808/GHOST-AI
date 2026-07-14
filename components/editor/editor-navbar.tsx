"use client";

import * as React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function EditorNavbar({ isSidebarOpen, onToggleSidebar }: EditorNavbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-border-default bg-bg-surface px-4 text-text-primary backdrop-blur-md">
      {/* Left Section: Sidebar Toggle and Brand */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="text-text-secondary hover:text-text-primary hover:bg-bg-subtle transition-colors duration-200"
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-5 w-5" />
          ) : (
            <PanelLeftOpen className="h-5 w-5" />
          )}
        </Button>
        <span className="text-sm font-semibold tracking-wide text-text-primary select-none">
          Ghost AI
        </span>
      </div>

      {/* Center Section: Reserved for future editor controls */}
      <div className="flex items-center gap-2">
        {/* Placeholder for future editor controls */}
      </div>

      {/* Right Section: Reserved for future user actions, export, AI features */}
      <div className="flex items-center gap-2">
        {/* Placeholder for future actions */}
      </div>
    </header>
  );
}
