"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ModeToggle({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      className={cn("px-2 rounded-full size-12", className)}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <SunIcon
        className={cn(
          "size-4 text-neutral-800 dark:hidden dark:text-neutral-200",
          iconClassName,
        )}
      />
      <MoonIcon
        className={cn(
          "hidden size-4 text-neutral-800 dark:block dark:text-neutral-200",
          iconClassName,
        )}
      />
    </Button>
  );
}
