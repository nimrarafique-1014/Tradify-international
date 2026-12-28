import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function BrandMark({ size = 40, className, priority = false }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/25",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/tradify-logo.jpeg"
        alt="Tradify International"
        width={size * 2}
        height={size * 2}
        priority={priority}
        className="h-full w-full scale-[1.03] object-cover"
      />
    </span>
  );
}
