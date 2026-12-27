"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export function ChatTrigger() {
  const { open, toggleSidebar } = useSidebar();

  if (open) return null;

  return (
    <Button
      onClick={toggleSidebar}
      size="icon"
      className={cn(
        "size-14 max-sm:size-7 rounded-full fixed z-50 shadow-xl",
        "bottom-20 max-sm:bottom-14.5 right-4 max-sm:right-2 md:bottom-4 md:right-4",
      )}
      aria-label="Open chat"
    >
      <MessageCircle className="size-4 max-sm:size-3" />
    </Button>
  );
}
