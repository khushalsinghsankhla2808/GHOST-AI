"use client";

import * as React from "react";
import { X, FolderOpen, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  // Add ESC key listener to close sidebar
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-45 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ease-in-out",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Floating Sidebar Panel */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 z-50 flex h-full w-80 flex-col border-r border-border-default bg-bg-surface text-text-primary shadow-2xl transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-border-default px-4">
          <h2 className="text-md font-semibold tracking-wide text-text-primary select-none">
            Projects
          </h2>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close sidebar"
            className="text-text-secondary hover:text-text-primary hover:bg-bg-subtle transition-colors duration-200"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs Area */}
        <Tabs defaultValue="my-projects" className="flex flex-1 flex-col overflow-hidden p-4">
          <TabsList className="grid w-full grid-cols-2 bg-bg-subtle mb-4">
            <TabsTrigger value="my-projects" className="w-full">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="w-full">
              Shared
            </TabsTrigger>
          </TabsList>

          {/* My Projects Empty State */}
          <TabsContent
            value="my-projects"
            className="flex flex-1 flex-col items-center justify-center text-center px-4 py-8 outline-none"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-subtle border border-border-default/50 mb-4 text-text-muted">
              <FolderOpen className="h-8 w-8 stroke-[1.5]" />
            </div>
            <h3 className="text-sm font-medium text-text-primary mb-1">
              No projects yet
            </h3>
            <p className="text-xs text-text-muted max-w-[200px] leading-relaxed">
              Create a new project to start designing your system architecture.
            </p>
          </TabsContent>

          {/* Shared Projects Empty State */}
          <TabsContent
            value="shared"
            className="flex flex-1 flex-col items-center justify-center text-center px-4 py-8 outline-none"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bg-subtle border border-border-default/50 mb-4 text-text-muted">
              <Users className="h-8 w-8 stroke-[1.5]" />
            </div>
            <h3 className="text-sm font-medium text-text-primary mb-1">
              No shared projects
            </h3>
            <p className="text-xs text-text-muted max-w-[200px] leading-relaxed">
              Projects shared with you by other collaborators will appear here.
            </p>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="border-t border-border-default bg-bg-surface/50 p-4">
          <Button className="w-full flex items-center justify-center gap-2" size="lg">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
