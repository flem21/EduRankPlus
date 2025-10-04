'use client';

import { TrendingUp } from 'lucide-react';
import { Donut, DonutChart as TremorDonutChart, Legend } from '@tremor/react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { Creator } from '@/lib/types';
import { useMemo } from 'react';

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
      { name: 'Beginner', value: totals.Beginner, color: 'hsl(var(--chart-2))' },
      { name: 'Intermediate', value: totals.Intermediate, color: 'hsl(var(--chart-4))' },
      { name: 'Advanced', value: totals.Advanced, color: 'hsl(var(--chart-1))' },
    ];
  }, [data]);
  
  const totalVideos = useMemo(() => chartData.reduce((acc, curr) => acc + curr.value, 0), [chartData]);


  const chartConfig = {
    value: {
      label: "Videos",
    },
    Beginner: {
      label: "Beginner",
      color: "hsl(var(--chart-2))",
    },
    Intermediate: {
      label: "Intermediate",
      color: "hsl(var(--chart-4))",
    },
    Advanced: {
      label: "Advanced",
      color: "hsl(var(--chart-1))",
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
        <TremorDonutChart
          data={chartData}
          category="value"
          index="name"
          colors={["Beginner", "Intermediate", "Advanced"]}
          showAnimation
          className="h-40"
        >
        <Donut
            label={`${totalVideos.toLocaleString()} Videos`}
            size="70%"
            labelClassName="text-lg font-bold"
        />
        </TremorDonutChart>
         <Legend
            categories={['Beginner', 'Intermediate', 'Advanced']}
            colors={['Beginner', 'Intermediate', 'Advanced']}
            className="flex justify-center mt-4"
        />
      </ChartContainer>
    </div>
  );
}