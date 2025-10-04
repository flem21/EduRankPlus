'use client';

import { useMemo } from 'react';
import { Cell, Legend, Pie, PieChart, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Creator } from '@/lib/types';

export default function OverallDifficultyChart({ data }: { data: Creator[] }) {
  const chartData = useMemo(() => {
    const totals = data.reduce(
      (acc, creator) => {
        acc.Beginner += creator.distribution.beginner;
        acc.Intermediate += creator.distribution.intermediate;
        acc.Advanced += creator.distribution.advanced;
        return acc;
      },
      { Beginner: 0, Intermediate: 0, Advanced: 0 }
    );

    return [
      { name: 'Beginner', value: totals.Beginner, fill: 'hsl(var(--chart-2))' },
      { name: 'Intermediate', value: totals.Intermediate, fill: 'hsl(var(--chart-4))' },
      { name: 'Advanced', value: totals.Advanced, fill: 'hsl(var(--chart-1))' },
    ];
  }, [data]);

  const totalVideos = useMemo(() => chartData.reduce((acc, curr) => acc + curr.value, 0), [chartData]);

  const chartConfig = {
    value: {
      label: 'Videos',
    },
    Beginner: {
      label: 'Beginner',
      color: 'hsl(var(--chart-2))',
    },
    Intermediate: {
      label: 'Intermediate',
      color: 'hsl(var(--chart-4))',
    },
    Advanced: {
      label: 'Advanced',
      color: 'hsl(var(--chart-1))',
    },
  } as const;

  if (totalVideos === 0) {
    return (
      <div className="flex h-60 w-full items-center justify-center">
        <p className="text-muted-foreground">Not enough data to display chart.</p>
      </div>
    );
  }

  return (
    <div className="h-60 w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <PieChart>
          <Tooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
          <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} strokeWidth={2}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} stroke={entry.fill} />
            ))}
          </Pie>
          <Legend content={<ChartLegendContent />} />
        </PieChart>
      </ChartContainer>
    </div>
  );
}
