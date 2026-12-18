"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { techStack } from "@/data/portfolio";

const entries = Object.entries(techStack);

export default function StackExplorer() {
  const totalTools = entries.reduce((sum, [, items]) => sum + items.length, 0);

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList aria-label="Filter tech stack by category" className="w-full justify-start">
        <TabsTrigger value="all">
          <span>All</span>
          <span className="opacity-60 tabular-nums">{totalTools}</span>
        </TabsTrigger>
        {entries.map(([category, items]) => (
          <TabsTrigger key={category} value={category}>
            <span>{category}</span>
            <span className="opacity-60 tabular-nums">{items.length}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="all">
        <dl className="card-surface divide-y divide-line overflow-hidden rounded-lg">
          {entries.map(([category, items]) => (
            <div
              key={category}
              className="grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-[168px_minmax(0,1fr)] sm:items-center sm:gap-4"
            >
              <dt className="font-mono text-xs text-muted">{category}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {items.map((tech) => (
                  <Badge key={tech} tone="neutral">
                    {tech}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      {entries.map(([category, items]) => (
        <TabsContent key={category} value={category}>
          <div className="card-surface rounded-lg p-4">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <p className="font-mono text-xs font-medium text-ink">{category}</p>
              <span className="font-mono text-[11px] text-muted tabular-nums">
                {items.length} technologies
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((tech) => (
                <Badge key={tech} tone="neutral" className="px-2.5 py-1 text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
