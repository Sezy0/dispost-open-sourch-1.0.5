import { Skeleton } from "./skeleton";

interface StatItemProps {
  value: string | number;
  label: string;
  loading?: boolean;
  formatNumber?: boolean;
}

function formatDisplayNumber(num: number): string {
  return num.toLocaleString('id-ID');
}

export function StatItem({ value, label, loading = false, formatNumber = true }: StatItemProps) {
  // Always render content to prevent layout shift
  const displayValue = typeof value === 'number' && formatNumber 
    ? formatDisplayNumber(value)
    : value;

  return (
    <div className="flex flex-col items-center text-center relative">
      <div className={`text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
        {displayValue}
      </div>
      <div className="text-muted-foreground text-sm md:text-base">
        {label}
      </div>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-md">
          <div className="animate-pulse bg-primary/20 rounded-md h-2 w-12"></div>
        </div>
      )}
    </div>
  );
}
