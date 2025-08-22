import { type NextRequest, NextResponse } from "next/server";

// Mock ad data - in a real app, this would come from a database or ad management system
const mockAds = {
  header: [
    {
      id: "header-1",
      title: "Premium Headphones - 50% Off",
      image: "/placeholder.svg?height=60&width=300",
      link: "https://example.com/headphones",
      description: "Limited time offer on noise-canceling headphones",
      cta: "Shop Now",
      priority: 1,
      active: true,
      impressions: 12450,
      clicks: 234,
      ctr: 1.88,
    },
    {
      id: "header-2",
      title: "Smart Home Bundle Deal",
      image: "/placeholder.svg?height=60&width=300",
      link: "https://example.com/smarthome",
      description: "Complete smart home starter kit",
      cta: "Learn More",
      priority: 2,
      active: true,
      impressions: 8920,
      clicks: 156,
      ctr: 1.75,
    },
  ],
  sidebar: [
    {
      id: "sidebar-1",
      title: "Smart Watch Deal",
      image: "/placeholder.svg?height=250&width=300",
      link: "https://example.com/smartwatch",
      description: "Track your fitness goals with advanced health monitoring",
      cta: "Buy Now",
      priority: 1,
      active: true,
      impressions: 15670,
      clicks: 445,
      ctr: 2.84,
    },
    {
      id: "sidebar-2",
      title: "Wireless Earbuds",
      image: "/placeholder.svg?height=250&width=300",
      link: "https://example.com/earbuds",
      description: "Crystal clear sound with active noise cancellation",
      cta: "Shop Now",
      priority: 2,
      active: true,
      impressions: 11230,
      clicks: 289,
      ctr: 2.57,
    },
  ],
  footer: [
    {
      id: "footer-1",
      title: "Home Security System",
      image: "/placeholder.svg?height=100&width=400",
      link: "https://example.com/security",
      description: "Protect your family with 24/7 monitoring",
      cta: "Get Quote",
      priority: 1,
      active: true,
      impressions: 9840,
      clicks: 198,
      ctr: 2.01,
    },
  ],
  inline: [
    {
      id: "inline-1",
      title: "Kitchen Appliances Sale",
      image: "/placeholder.svg?height=200&width=300",
      link: "https://example.com/kitchen",
      description: "Up to 40% off premium kitchen appliances",
      cta: "Shop Sale",
      priority: 1,
      active: true,
      impressions: 18920,
      clicks: 567,
      ctr: 3.0,
    },
    {
      id: "inline-2",
      title: "Outdoor Furniture Collection",
      image: "/placeholder.svg?height=200&width=300",
      link: "https://example.com/outdoor",
      description: "Transform your outdoor space",
      cta: "Explore",
      priority: 2,
      active: true,
      impressions: 7650,
      clicks: 183,
      ctr: 2.39,
    },
  ],
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const placement = searchParams.get("placement") as keyof typeof mockAds;
  const limit = Number.parseInt(searchParams.get("limit") || "1");

  if (!placement || !mockAds[placement]) {
    return NextResponse.json({ error: "Invalid placement" }, { status: 400 });
  }

  // Get active ads for the placement, sorted by priority
  const ads = mockAds[placement]
    .filter((ad) => ad.active)
    .sort((a, b) => a.priority - b.priority)
    .slice(0, limit);

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  return NextResponse.json({
    ads,
    placement,
    timestamp: new Date().toISOString(),
  });
}
