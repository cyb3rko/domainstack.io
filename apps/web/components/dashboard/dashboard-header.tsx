import { Button } from "@domainstack/ui/button";
import { Separator } from "@domainstack/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@domainstack/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@domainstack/ui/tooltip";
import { IconGridDots, IconPlus, IconTable } from "@tabler/icons-react";
import Link from "next/link";
import { CalendarFeedPopover } from "@/components/dashboard/calendar-feed-popover";
import { useSubscription } from "@/hooks/use-subscription";
import type { DashboardViewModeOptions } from "@/lib/dashboard-utils";
import { usePreferencesStore } from "@/lib/stores/preferences-store";

export function DashboardHeader() {
  const viewMode = usePreferencesStore((s) => s.viewMode);
  const setViewMode = usePreferencesStore((s) => s.setViewMode);
  const { subscription } = useSubscription();

  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3 lg:flex lg:justify-between">
      {/* Welcome message */}
      <div className="flex items-center gap-3">
        <h1 className="font-semibold text-2xl tracking-tight">Welcome back</h1>
      </div>

      {/* Add Domain button - top-right on mobile, far right on desktop */}
      <div className="lg:order-last">
        <Button
          nativeButton={false}
          render={
            <Link href="/dashboard/add-domain" scroll={false}>
              <IconPlus />
              Add Domain
            </Link>
          }
        />
      </div>

      {/* Bottom row on mobile: quota + view controls */}
      <div className="col-span-2 flex items-start justify-between gap-3 lg:col-auto lg:ml-auto lg:items-center lg:gap-4">
        {/* View toggle and Calendar */}
        <div className="flex items-center gap-2.5">
          {/* View toggle - only show when there are domains */}
          {subscription?.activeCount && subscription.activeCount > 0 ? (
            <ToggleGroup
              multiple={false}
              value={[viewMode]}
              onValueChange={(groupValue) => {
                const next = groupValue[0] as
                  | DashboardViewModeOptions
                  | undefined;
                if (next) setViewMode(next);
              }}
              className="relative h-9 gap-0 overflow-hidden rounded-md border bg-transparent p-0 shadow-xs"
            >
              <Tooltip>
                <TooltipTrigger
                  render={
                    <ToggleGroupItem
                      value="grid"
                      type="button"
                      variant="secondary"
                      aria-label="Grid view"
                      className="!px-3"
                    >
                      <IconGridDots className="size-4" />
                      <span className="sr-only">Grid</span>
                    </ToggleGroupItem>
                  }
                />
                <TooltipContent>Grid view</TooltipContent>
              </Tooltip>
              <Separator orientation="vertical" />
              <Tooltip>
                <TooltipTrigger
                  render={
                    <ToggleGroupItem
                      value="table"
                      type="button"
                      variant="secondary"
                      aria-label="Table view"
                      className="!px-3"
                    >
                      <IconTable className="size-4" />
                      <span className="sr-only">Table</span>
                    </ToggleGroupItem>
                  }
                />
                <TooltipContent>Table view</TooltipContent>
              </Tooltip>
            </ToggleGroup>
          ) : null}

          {/* Calendar feed */}
          <CalendarFeedPopover />
        </div>
      </div>
    </div>
  );
}
