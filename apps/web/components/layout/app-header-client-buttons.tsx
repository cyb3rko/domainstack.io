"use client";

import { Button } from "@domainstack/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@domainstack/ui/tooltip";
import { IconLayoutDashboard } from "@tabler/icons-react";
import Link from "next/link";
import { AppHeaderSeparator } from "@/components/layout/app-header-separator";

export function AppHeaderClientButtons() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden sm:inline-flex"
              nativeButton={false}
              render={
                <Link href="/dashboard">
                  <IconLayoutDashboard />
                  <span className="sr-only">Dashboard</span>
                </Link>
              }
            />
          }
        />
        <TooltipContent>Dashboard</TooltipContent>
      </Tooltip>
      <AppHeaderSeparator className="hidden sm:inline-flex" />
    </>
  );
}
