"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DialogActionConfig {
  label: string;
  onClick: () => void | Promise<void>;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
  disabled?: boolean;
  isLoading?: boolean;
}

interface SharedDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  primaryAction?: DialogActionConfig;
  secondaryAction?: DialogActionConfig;
}

export function SharedDialog({
  isOpen,
  onOpenChange,
  title,
  description,
  children,
  primaryAction,
  secondaryAction,
}: SharedDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-bg-surface border border-border-default/80 text-text-primary rounded-2xl shadow-xl overflow-hidden p-6 gap-6">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-lg font-semibold tracking-wide text-text-primary">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-sm text-text-secondary leading-relaxed">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        {children && <div className="text-sm text-text-secondary py-2">{children}</div>}

        {(primaryAction || secondaryAction) && (
          <DialogFooter className="mt-2">
            {secondaryAction && (
              <Button
                variant={secondaryAction.variant || "outline"}
                onClick={secondaryAction.onClick}
                disabled={secondaryAction.disabled || secondaryAction.isLoading}
                className="text-text-primary hover:bg-bg-subtle"
              >
                {secondaryAction.label}
              </Button>
            )}
            {primaryAction && (
              <Button
                variant={primaryAction.variant || "default"}
                onClick={primaryAction.onClick}
                disabled={primaryAction.disabled || primaryAction.isLoading}
                className="min-w-[80px]"
              >
                {primaryAction.isLoading ? "Loading..." : primaryAction.label}
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
