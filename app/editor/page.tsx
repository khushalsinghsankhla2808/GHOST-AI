"use client";

import * as React from "react";
import { useState } from "react";
import { EditorLayout, useEditor } from "@/components/editor/editor-layout";
import { SharedDialog } from "@/components/editor/shared-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, MousePointer, Layers } from "lucide-react";

import Ferrofluid from "@/components/ui/Ferrofluid";

function EditorWorkspaceContent() {
  const { toggleSidebar } = useEditor();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");

  const handleCreateProject = () => {
    console.log("Creating project:", { name: projectName, description: projectDesc });
    setProjectName("");
    setProjectDesc("");
    setIsDialogOpen(false);
  };

  return (
    <main
      className="flex flex-1 flex-col items-center justify-center p-6 relative overflow-hidden h-full w-full"
      style={{
        backgroundImage: "radial-gradient(var(--border-default) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Dynamic Ferrofluid background effect */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Ferrofluid
          colors={["#72D9F5", "#4A6FE8", "#7E9FF5"]}
          speed={0.4}
          scale={1.2}
          turbulence={1}
          fluidity={0.15}
          rimWidth={0.2}
          sharpness={3}
          shimmer={1}
          glow={2}
          flowDirection="down"
          opacity={0.8}
          mouseInteraction={true}
          mouseStrength={1}
          mouseRadius={0.3}
        />
      </div>

      {/* Decorative ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-ai/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-primary-dim/30 rounded-full blur-[96px] pointer-events-none" />

      {/* Welcome Screen & Showcase */}
      <div className="z-10 max-w-md w-full text-center space-y-6 bg-bg-surface/60 backdrop-blur-md p-8 border border-border-default/80 rounded-2xl shadow-xl">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-bg-subtle border border-border-default text-accent-primary mb-2 shadow-inner">
          <Sparkles className="h-6 w-6" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-text-primary">
            Ghost AI Canvas Workspace
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            A collaborative space to map your system architecture. Open the projects drawer from the top-left, or experiment with our reusable dialog pattern below.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2 hover:bg-bg-subtle text-text-primary border-border-default hover:text-text-primary transition-all duration-200"
            onClick={() => setIsDialogOpen(true)}
          >
            <Layers className="h-4 w-4" />
            Test Dialog Foundation
          </Button>
          <Button
            variant="ghost"
            className="w-full text-text-secondary hover:text-text-primary hover:bg-bg-subtle transition-all duration-200"
            onClick={toggleSidebar}
          >
            Open Projects Drawer
          </Button>
        </div>
      </div>

      {/* Quick Info Badges */}
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 text-xs text-text-muted select-none">
        <div className="flex h-2 w-2 rounded-full bg-state-success animate-pulse" />
        <span>Ready for collaboration</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-4 text-xs text-text-muted select-none">
        <span className="flex items-center gap-1">
          <MousePointer className="h-3.5 w-3.5" /> Right-click to add node
        </span>
      </div>

      {/* Shared Dialog Foundation Showcase */}
      <SharedDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Create New Project"
        description="Fill out the details below to initialize a new collaborative canvas project. This dialog implements our shared dialog foundation."
        primaryAction={{
          label: "Create Project",
          onClick: handleCreateProject,
          disabled: !projectName.trim(),
        }}
        secondaryAction={{
          label: "Cancel",
          onClick: () => setIsDialogOpen(false),
        }}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="project-name"
              className="text-xs font-semibold text-text-secondary"
            >
              Project Name
            </label>
            <Input
              id="project-name"
              placeholder="e.g., Event-Driven Ordering System"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="border-border-default/80 focus-visible:border-accent-primary bg-bg-base/50"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="project-desc"
              className="text-xs font-semibold text-text-secondary"
            >
              Description (Optional)
            </label>
            <Textarea
              id="project-desc"
              placeholder="Briefly describe the system architecture you want to build..."
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
              className="border-border-default/80 focus-visible:border-accent-primary bg-bg-base/50 resize-none min-h-[80px]"
            />
          </div>
        </div>
      </SharedDialog>
    </main>
  );
}

export default function EditorPage() {
  return (
    <EditorLayout>
      <EditorWorkspaceContent />
    </EditorLayout>
  );
}
