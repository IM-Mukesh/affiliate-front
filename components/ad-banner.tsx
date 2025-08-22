"use client";

import { AdSlot } from "@/components/ad-slot";
import type { AdPlacement } from "@/lib/ads";

interface AdBannerProps {
  placement: AdPlacement;
  title?: string;
  className?: string;
  useAdSense?: boolean;
}

export function AdBanner({
  placement,
  title,
  className = "",
  useAdSense = false,
}: AdBannerProps) {
  return (
    <div className={`ad-banner ${className}`}>
      {title && (
        <div className="text-xs text-muted-foreground mb-2 text-center">
          {title}
        </div>
      )}
      {/* <AdSlot placement={placement} useAdSense={useAdSense} className="mx-auto" /> */}
    </div>
  );
}
