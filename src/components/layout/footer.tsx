import { Logo } from '@/components/logo';

export default function Footer() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="container mx-auto py-8 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} EduRank+. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
