import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoryNav } from "@/components/home/CategoryNav";
import { LifestyleSection } from "@/components/home/LifestyleSection";
import { FashionSection } from "@/components/home/FashionSection";
import { HealthyLivingSection } from "@/components/home/HealthyLivingSection";
import { TechSection } from "@/components/home/TechSection";
import { StyleSection } from "@/components/home/StyleSection";
import { VideosSection } from "@/components/home/VideosSection";
import { LatestPostsSection } from "@/components/home/LatestPostsSection";
import { Sidebar } from "@/components/layout/Sidebar";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryNav />

      <div className="container-soledad py-8 lg:py-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-12 lg:col-span-8 lg:space-y-14">
            <LifestyleSection />
            <FashionSection />
            <HealthyLivingSection />
            <StyleSection />
            <VideosSection />
            <LatestPostsSection />
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>

      <TechSection />
    </>
  );
}
