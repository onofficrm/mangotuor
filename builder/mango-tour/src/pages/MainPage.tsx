import Hero from '../components/Hero';
import LatestTravelTalk from '../components/LatestTravelTalk';
import PoolVillas from '../components/PoolVillas';
import LatestGallery from '../components/LatestGallery';
import TravelGuides from '../components/TravelGuides';
import RecommendedCourses from '../components/RecommendedCourses';
import LatestNews from '../components/LatestNews';
import CommunityCTA from '../components/CommunityCTA';

export default function MainPage() {
  return (
    <>
      <Hero />
      <LatestTravelTalk />
      <PoolVillas />
      <LatestGallery />
      <TravelGuides />
      <RecommendedCourses />
      <LatestNews />
      <CommunityCTA />
    </>
  );
}
