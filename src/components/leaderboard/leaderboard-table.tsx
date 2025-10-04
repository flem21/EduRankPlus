import Image from 'next/image';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Creator } from '@/lib/types';
import { DifficultyBadge } from '@/components/icons/difficulty-badge';
import { Progress } from '@/components/ui/progress';

function DifficultyDistribution({ distribution }: { distribution: Creator['distribution'] }) {
    const total = distribution.beginner + distribution.intermediate + distribution.advanced;
    if (total === 0) return <div className="w-full h-2 bg-muted rounded-full" />;
    
    const beginnerPct = (distribution.beginner / total) * 100;
    const intermediatePct = (distribution.intermediate / total) * 100;
    
    return (
        <div className="flex w-full h-3 rounded-full overflow-hidden bg-red-200">
            <div style={{ width: `${beginnerPct}%`}} className="bg-green-400" />
            <div style={{ width: `${intermediatePct}%`}} className="bg-yellow-400" />
        </div>
    )
}

export default function LeaderboardTable({ data }: { data: Creator[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-16 text-center">Rank</TableHead>
          <TableHead>Creator</TableHead>
          <TableHead className="w-40 text-center">Videos Analyzed</TableHead>
          <TableHead className="w-64">Difficulty Distribution</TableHead>
          <TableHead className="w-48 text-center">Avg. Difficulty</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((creator) => {
          const avatar = PlaceHolderImages.find(img => img.id === creator.avatarId);
          const difficultyLevel = creator.avgDifficultyScore > 2.5 ? 'Advanced' : creator.avgDifficultyScore > 1.5 ? 'Intermediate' : 'Beginner';

          return (
            <TableRow key={creator.id}>
              <TableCell className="text-center font-bold text-lg text-primary">{creator.rank}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar>
                    {avatar && <AvatarImage src={avatar.imageUrl} alt={creator.name} data-ai-hint={avatar.imageHint} />}
                    <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{creator.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-center">{creator.videosAnalyzed}</TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                    <DifficultyDistribution distribution={creator.distribution} />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Beginner</span>
                        <span>Advanced</span>
                    </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <DifficultyBadge level={difficultyLevel} />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
