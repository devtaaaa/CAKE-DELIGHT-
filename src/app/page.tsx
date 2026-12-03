import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { OccasionSlider } from "@/components/home/OccasionSlider";
import { CakeFinder } from "@/components/home/CakeFinder";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FlavourCatalogue } from "@/components/home/FlavourCatalogue";
import {
  BhogSpecialSection,
  FeaturedCakesSection,
  ReviewsAndInstagramSection,
  WhyChooseAndPromiseSection,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OccasionSlider />
      <CakeFinder />
      <CategoryGrid />
      <FlavourCatalogue />
      <FeaturedCakesSection />
      <WhyChooseAndPromiseSection />
      <BhogSpecialSection />
      <ReviewsAndInstagramSection />
    </>
  );
}
