"use client";

import { toast as sonnerToast, Toaster } from "sonner";
import React from "react";

function useToast() {
  // Simple wrapper around Sonner
  const toast = (options) => {
    const { title, description, ...rest } = options;

    // Sonner supports: title, description, action, duration, etc.
    return sonnerToast(`${title ? title + ": " : ""}${description || ""}`, {
      ...rest,
    });
  };

  const dismiss = (id) => {
    // Sonner doesn't support programmatic dismiss by default.
    // You can set duration for auto-dismiss
    console.warn("Sonner dismiss: use duration instead of manual dismiss");
  };

  return { toast, dismiss, Toaster };
}

export { useToast };
