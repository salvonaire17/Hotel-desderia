import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  textColor?: string;
}

export function Logo({ className, textColor = 'text-gold-500' }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <img 
        src="/logo.svg" 
        alt="Hotel Desderia Logo" 
        className="h-10 w-10 md:h-12 md:w-12 object-contain drop-shadow-sm shrink-0" 
      />
      <span className={cn('font-display font-semibold text-lg md:text-xl tracking-widest uppercase', textColor)}>
        Hotel Desderia
      </span>
    </div>
  );
}
