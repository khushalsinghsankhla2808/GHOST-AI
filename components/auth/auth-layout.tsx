import * as React from "react";
import { Sparkles } from "lucide-react";
import Ferrofluid from "@/components/ui/Ferrofluid";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-bg-base text-text-primary">
      {/* Left Panel: Displayed on large screens only */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between border-r border-border-default bg-bg-surface p-12 relative overflow-hidden">
        {/* Background Ferrofluid Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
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

        {/* Top: Compact Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-bg-subtle border border-border-default text-accent-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-base font-semibold tracking-wide text-text-primary">
            Ghost AI
          </span>
        </div>

        {/* Center: Tagline & Text-only Feature List */}
        <div className="space-y-6 max-w-md">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              Real-time Collaborative System Architecture
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">
              Describe your infrastructure in natural language, map system components on a shared live canvas, and generate technical specifications.
            </p>
          </div>

          <div className="space-y-3 border-t border-border-subtle pt-6 text-sm text-text-secondary">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-primary shrink-0" />
              <span>Interactive canvas with live collaborator presence</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-primary shrink-0" />
              <span>AI-powered node and edge generation from text prompts</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-primary shrink-0" />
              <span>Starter system design templates and automated spec generation</span>
            </div>
          </div>
        </div>

        {/* Bottom: Footer label */}
        <div className="text-xs text-text-muted select-none">
          Ghost AI Workspace
        </div>
      </div>

      {/* Right Panel: Centered Clerk Form (Small screens: Form only) */}
      <div className="flex flex-1 items-center justify-center p-6 bg-bg-base">
        <div className="w-full max-w-md flex justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}
