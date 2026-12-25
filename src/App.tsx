import MainLayout from "./pages/public-catalog/MainLayout";

import HeroSection from "./pages/public-catalog/sections/HeroSection";
import FeaturedSection from "./pages/public-catalog/sections/FeaturedSection";
import AboutSection from "./pages/public-catalog/sections/AboutSection";
import CatalogSection from "./pages/public-catalog/sections/CatalogSection";
import LocationSection from "./pages/public-catalog/sections/LocationSection";

export default function App() {
  return (
    <MainLayout>
      <HeroSection />
      <FeaturedSection />
      <AboutSection />
      <CatalogSection />
      <LocationSection />
    </MainLayout>
  );
}
