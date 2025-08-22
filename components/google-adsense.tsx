"use client"

import { useEffect, useRef } from "react"
import { adManager, type AdSenseConfig } from "@/lib/ads"

interface GoogleAdSenseProps {
  config: AdSenseConfig
  className?: string
}

export function GoogleAdSense({ config, className = "" }: GoogleAdSenseProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const isInitialized = useRef(false)

  useEffect(() => {
    const initializeAd = async () => {
      if (isInitialized.current || !adRef.current) return

      try {
        // Load AdSense script
        await adManager.loadAdSenseScript(config.client)

        // Initialize the ad
        adManager.initializeAdSenseAd(adRef.current)
        isInitialized.current = true
      } catch (error) {
        console.error("Failed to initialize Google AdSense:", error)
      }
    }

    initializeAd()
  }, [config.client])

  return (
    <div className={`adsense-container ${className}`} ref={adRef}>
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          ...config.style,
        }}
        data-ad-client={config.client}
        data-ad-slot={config.slot}
        data-ad-format={config.format}
        data-full-width-responsive={config.responsive ? "true" : "false"}
      />
    </div>
  )
}
