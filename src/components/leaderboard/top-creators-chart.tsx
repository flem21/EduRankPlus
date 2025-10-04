'use client';

import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { Creator } from '@/lib/types';
import { useMemo } from 'react';

export default function TopCreatorsChart({ data }: { data: Creator[] }) {
  const chartData = useMemo(() => {
    return data
      .slice()
      .sort((a, b) => b.distribution.advanced - a.distribution.advanced)
      .slice(0, 5)
      .map(creator => ({
        name: creator.name,
        advanced: creator.distribution.advanced,
      }))
      .reverse(); // For horizontal bar chart display
  }, [data]);
  
  const chartConfig = {
    advanced: {
      label: 'Advanced Videos',
      color: 'hsl(var(--chart-1))',
    },
  };

  if (chartData.length === 0) {
    return (
      <div className="flex h-60 w-full items-center justify-center">
        <p className="text-muted-foreground">Not enough data to display chart.</p>
      </div>
    );
  }

  return (
    <div className="h-60 w-full">
      <ChartContainer config={chartConfig} className="w-full h-full">
        <RechartsBarChart
          data={chartData}
          layout="vertical"
          margin={{ left: 10, right: 30 }}
        >
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
            width={120}
          />
          <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
          <Bar dataKey="advanced" fill="var(--color-advanced)" radius={4} />
        </RechartsBarChart>
      </ChartContainer>
    </div>
  );
}
