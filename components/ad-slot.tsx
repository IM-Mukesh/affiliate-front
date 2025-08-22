"use client";

import { useEffect, useState, useRef } from "react";
import { GoogleAdSense } from "@/components/google-adsense";
import {
  adManager,
  adSenseConfigs,
  type CustomAd,
  type AdPlacement,
} from "@/lib/ads";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
  useAdSense?: boolean;
  adSenseOnly?: boolean;
}

export function AdSlot({
  placement,
  className = "",
  useAdSense = false,
  adSenseOnly = false,
}: AdSlotProps) {
  const [customAds, setCustomAds] = useState<CustomAd[]>([]);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const impressionTracked = useRef(false);

  useEffect(() => {
    if (adSenseOnly) {
      setIsLoading(false);
      return;
    }

    const fetchAds = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const ads = await adManager.fetchCustomAds(placement, 3); // Fetch multiple ads for rotation
        setCustomAds(ads);

        // Track impression for the first ad
        if (ads.length > 0 && !impressionTracked.current) {
          adManager.trackImpression(ads[0].id, placement);
          impressionTracked.current = true;
        }
      } catch (err) {
        console.error("Failed to fetch ads:", err);
        setError("Failed to load advertisement");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAds();
  }, [placement, adSenseOnly]);

  // Ad rotation effect
  useEffect(() => {
    if (customAds.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % customAds.length);
    }, 10000); // Rotate every 10 seconds

    return () => clearInterval(interval);
  }, [customAds.length]);

  const getAdDimensions = () => {
    switch (placement) {
      case "header":
        return "h-16 w-full max-w-md";
      case "sidebar":
        return "h-64 w-full max-w-xs";
      case "footer":
        return "h-24 w-full max-w-lg";
      case "inline":
        return "h-48 w-full max-w-sm";
      default:
        return "h-32 w-full";
    }
  };

  const handleAdClick = (ad: CustomAd) => {
    // Track click
    adManager.trackClick(ad.id, placement);

    // Open link
    window.open(ad.link, "_blank", "noopener,noreferrer");
  };

  // Show Google AdSense if requested
  if (useAdSense || adSenseOnly) {
    const adSenseConfig = adSenseConfigs[placement];
    return (
      <div className={`${getAdDimensions()} ${className}`}>
        <GoogleAdSense config={adSenseConfig} className="h-full w-full" />
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div
        className={`${getAdDimensions()} ${className} bg-muted animate-pulse rounded-lg flex items-center justify-center`}
      >
        <div className="text-center">
          <div className="h-4 w-16 bg-muted-foreground/20 rounded mb-2 mx-auto"></div>
          <span className="text-muted-foreground text-xs">Loading ad...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (error || customAds.length === 0) {
    return (
      <div
        className={`${getAdDimensions()} ${className} bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border`}
      >
        <div className="text-center p-4">
          <div className="text-muted-foreground text-sm mb-1">
            Advertisement
          </div>
          {error ? (
            <span className="text-xs text-destructive">{error}</span>
          ) : (
            <span className="text-xs text-muted-foreground">
              No ads available
            </span>
          )}
        </div>
      </div>
    );
  }

  const currentAd = customAds[currentAdIndex];

  return (
    <div
      className={`${getAdDimensions()} ${className} group cursor-pointer relative`}
    >
      <Card className="h-full w-full overflow-hidden hover:shadow-md transition-shadow">
        <div
          onClick={() => handleAdClick(currentAd)}
          className="relative h-full w-full bg-card"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleAdClick(currentAd);
            }
          }}
        >
          {/* Ad Image */}
          <img
            src={currentAd.image || "/placeholder.svg"}
            alt={currentAd.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

          {/* Ad Content */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h4 className="text-white text-sm font-medium truncate">
                  {currentAd.title}
                </h4>
                {currentAd.description && (
                  <p className="text-white/80 text-xs truncate mt-1">
                    {currentAd.description}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2 ml-2">
                <Badge variant="secondary" className="text-xs px-2 py-1">
                  {currentAd.cta}
                </Badge>
                <ExternalLink className="h-3 w-3 text-white/80" />
              </div>
            </div>
          </div>

          {/* Ad Indicator */}
          <div className="absolute top-2 left-2">
            <Badge variant="outline" className="text-xs bg-white/90 text-black">
              Ad
            </Badge>
          </div>

          {/* Rotation Indicator */}
          {customAds.length > 1 && (
            <div className="absolute top-2 right-2 flex space-x-1">
              {customAds.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    index === currentAdIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Performance Metrics (only visible in development) */}
      {process.env.NODE_ENV === "development" && (
        <div className="absolute -bottom-6 left-0 text-xs text-muted-foreground">
          CTR: {currentAd.ctr}% | Impressions:{" "}
          {currentAd.impressions.toLocaleString()}
        </div>
      )}
    </div>
  );
}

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
