import { Button } from '@/components/ui/button';

type ErrorViewProps = {
  reference?: string;
  onRetry: () => void;
};

export function ErrorView({ reference, onRetry }: ErrorViewProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">
        Please try again. If it keeps happening, contact support.
      </p>
      {reference ? <p className="text-sm text-muted-foreground">Reference: {reference}</p> : null}
      <Button type="button" onClick={onRetry}>
        Try again
      </Button>
    </main>
  );
}
