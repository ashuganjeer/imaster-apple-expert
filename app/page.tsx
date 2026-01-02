import Navbar from "../components/sections/navbar/default";
import Hero from "../components/sections/hero/default";
import Items from "../components/sections/items/default";
import Stats from "../components/sections/stats/default";
import InstagramGallery from "../components/sections/instagram-gallery/default";
import GoogleReviews from "../components/sections/google-reviews/default";
import ServicePricing from "../components/sections/pricing-services/default";
import Warranty from "../components/sections/warranty/default";
import FAQ from "../components/sections/faq/default";
import Footer from "../components/sections/footer/default";
import { LayoutLines } from "../components/ui/layout-lines";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <LayoutLines />
      <Navbar />
      <Hero />
      <Items />
      <Stats />
      <InstagramGallery />
      <GoogleReviews />
      <ServicePricing />
      <Warranty />
      <FAQ />
      <Footer />
    </main>
  );
}
