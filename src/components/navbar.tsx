"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSidebar } from "@/components/ui/sidebar";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Phones get smaller, tighter cells so all nine items fit, down to 320px wide.
// The `!` beats the inline width that DockIcon animates.
const dockIconClass = "max-sm:w-7.5!";
const buttonClass = "size-12 max-sm:size-7.5";
const iconClass = "size-4 max-sm:size-3.5";

export default function Navbar() {
  const { open } = useSidebar();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 max-sm:mb-3 flex origin-bottom h-full max-h-14 max-sm:max-h-10 transition-[right] duration-300 ease-in-out"
      style={{ right: open ? "var(--sidebar-width)" : "0" }}
    >
      <div className="fixed bottom-0 inset-x-0 h-16 max-sm:h-14 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)] dark:bg-background"></div>
      <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center hover:px-0 max-sm:p-1 bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] ">
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href} className={dockIconClass}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "rounded-full",
                    buttonClass,
                  )}
                >
                  <item.icon className={iconClass} />
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-full max-sm:mx-1" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name} className={dockIconClass}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "rounded-full",
                      buttonClass,
                    )}
                  >
                    <social.icon className={iconClass} />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        <Separator orientation="vertical" className="h-full py-2 max-sm:mx-1" />
        <DockIcon className={dockIconClass}>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle className={buttonClass} iconClassName={iconClass} />
            </TooltipTrigger>
            <TooltipContent>
              <p>Theme</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
  );
}
