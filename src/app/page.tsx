import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BrainCircuit, BarChart3, Presentation } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
const featureAiAnalysisImage = PlaceHolderImages.find((img) => img.id === 'feature-ai-analysis');
const featureBadgeDisplayImage = PlaceHolderImages.find((img) => img.id === 'feature-badge-display');
const featureLeaderboardImage = PlaceHolderImages.find((img) => img.id === 'feature-leaderboard');
const featureDashboardImage = PlaceHolderImages.find((img) => img.id === 'feature-dashboard');


const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Smart Difficulty Classification',
    description: 'Uses Gemini AI to rate educational content based on vocabulary, topic density, and technical terminology.',
    image: featureAiAnalysisImage
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Real-Time In-Page Rating',
    description: 'Instantly see a difficulty badge (🟢 Beginner, 🟡 Intermediate, 🔴 Advanced) on video pages.',
    image: featureBadgeDisplayImage
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: 'Global Educator Leaderboard',
    description: 'Discover and follow top educators ranked by their average content difficulty.',
    image: featureLeaderboardImage
  },
  {
    icon: <Presentation className="h-8 w-8 text-primary" />,
    title: 'Analytics Dashboard',
    description: 'Visualize learning trends, difficulty distributions, and top creators in specific fields.',
    image: featureDashboardImage
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
                EduRank+
              </h1>
              <p className="text-2xl md:text-3xl font-medium font-headline">
                Know your level before you learn.
              </p>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                EduRank+ is an AI-powered Chrome extension that analyzes educational videos, rates their difficulty, and ranks creators on a public leaderboard.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="#">
                    Get Chrome Extension
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/leaderboard">
                    View Leaderboard
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-xl shadow-2xl">
              {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                  />
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Core Features</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Empowering learners with clarity and insight, one video at a time.
            </p>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-2">
            {features.map((feature) => (
              <Card key={feature.title} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                  {feature.icon}
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                   {feature.image && (
                     <div className="relative aspect-video w-full overflow-hidden rounded-lg mt-4">
                        <Image
                          src={feature.image.imageUrl}
                          alt={feature.image.description}
                          data-ai-hint={feature.image.imageHint}
                          fill
                          className="object-cover"
                        />
                     </div>
                   )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
