import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/not-found")({
  component: NotFoundPage,
});

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_50%)] px-4">
      <div className="w-full max-w-xl rounded-[2rem] border border-border/70 bg-white/80 p-10 text-center shadow-[0_30px_120px_-50px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-primary">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">This page went missing.</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">The route you requested does not exist, but there are many opportunities waiting for you on the main experience.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/opportunities">Explore opportunities</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
