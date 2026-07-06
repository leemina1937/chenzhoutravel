import type { Metadata } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const pageUrl = `${baseUrl}/ai-trip-planner`;

export const metadata: Metadata = {
  title: 'Plan Your Chenzhou Trip — AI Travel Assistant',
  description:
  'Chat with our AI travel assistant to craft your perfect Chenzhou itinerary. Get personalized recommendations for attractions, food, and travel tips.',
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    title: 'Plan Your Chenzhou Trip — AI Travel Assistant',
    description: 'Chat with our AI travel assistant to craft your perfect Chenzhou itinerary. Get personalized recommendations for attractions, food, and travel tips.',
    url: pageUrl,
    type: 'website',
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1ead38684-1783324973028.png",
      width: 1200,
      height: 630,
      alt: 'Misty mountain peaks at dawn in Chenzhou, Hunan'
    }]

  }
};

export default function AITripPlannerLayout({
  children


}: {children: React.ReactNode;}) {
  return children;
}