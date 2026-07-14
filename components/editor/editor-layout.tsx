"use client";

import * as React from "react";
import { useState, createContext, useContext } from "react";
import { EditorNavbar } from "./editor-navbar";
import { ProjectSidebar } from "./project-sidebar";

interface EditorContextType {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("useEditor must be used within an EditorProvider");
  }
  return context;
}

interface EditorLayoutProps {
  children: React.ReactNode;
}

export function EditorLayout({ children }: EditorLayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <EditorContext.Provider value={{ isSidebarOpen, setSidebarOpen, toggleSidebar }}>
      <div className="flex h-screen w-screen flex-col overflow-hidden bg-bg-base text-text-primary">
        {/* Editor Navbar */}
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
        />

        {/* Main Layout Area */}
        <div className="relative flex flex-1 overflow-hidden">
          {/* Floating Project Sidebar */}
          <ProjectSidebar
            isOpen={isSidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Children: Main Page Canvas / Content */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </EditorContext.Provider>
  );
}
