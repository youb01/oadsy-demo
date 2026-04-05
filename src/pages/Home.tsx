import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import FeaturedProducts from '../components/home/FeaturedProducts';
import HowItWorks from '../components/home/HowItWorks';
import StorySection from '../components/home/StorySection';
import Reviews from '../components/home/Reviews';

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <HowItWorks />
      <StorySection />
      <Reviews />
    </main>
  );
}
