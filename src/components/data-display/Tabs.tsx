import React from "react";
import {
  Tabs as AriaTabs,
  Tab,
  TabList,
  TabPanel,
  type TabsProps as AriaTabsProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends AriaTabsProps {
  tabs?: TabItem[];
  className?: string;
  listClassName?: string;
}

export function Tabs({
  tabs,
  className,
  listClassName,
  children,
  ...props
}: TabsProps) {
  return (
    <AriaTabs className={cn("flex flex-col gap-2", className)} {...props}>
      {tabs ? (
        <>
          <TabList
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--muted))] p-1",
              "text-[hsl(var(--muted-foreground))]",
              listClassName,
            )}
          >
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                id={tab.id}
                isDisabled={tab.disabled}
                className={cn(
                  "inline-flex items-center justify-center whitespace-nowrap rounded px-3 py-1.5",
                  "text-sm font-medium transition-all",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
                  "disabled:pointer-events-none disabled:opacity-50",
                  "rac-selected:bg-[hsl(var(--background))] rac-selected:text-[hsl(var(--foreground))] rac-selected:shadow-sm",
                )}
              >
                {tab.label}
              </Tab>
            ))}
          </TabList>
          {tabs.map((tab) => (
            <TabPanel
              key={tab.id}
              id={tab.id}
              className="mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2"
            >
              {tab.content}
            </TabPanel>
          ))}
        </>
      ) : (
        children
      )}
    </AriaTabs>
  );
}

Tabs.displayName = "Tabs";
