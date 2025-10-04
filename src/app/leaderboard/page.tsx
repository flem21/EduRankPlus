import { creators } from '@/lib/data';
import LeaderboardTable from '@/components/leaderboard/leaderboard-table';
import OverallDifficultyChart from '@/components/leaderboard/overall-difficulty-chart';
import TopCreatorsChart from '@/components/leaderboard/top-creators-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, DonutChart } from 'lucide-react';

export default function LeaderboardPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Educator Leaderboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mt-2">
          Discover top creators and analyze content difficulty trends.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7 mb-8">
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center gap-2">
             <DonutChart className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Overall Difficulty Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <OverallDifficultyChart data={creators} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center gap-2">
             <BarChart className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Top Creators by Advanced Content</CardTitle>
          </CardHeader>
          <CardContent>
            <TopCreatorsChart data={creators} />
          </CardContent>
        </Card>
      </div>

      <Card>
         <CardHeader>
            <CardTitle className="font-headline text-2xl">Creator Rankings</CardTitle>
         </CardHeader>
         <CardContent>
            <LeaderboardTable data={creators} />
         </CardContent>
      </Card>

    </div>
  );
}
