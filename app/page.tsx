
import BannersTop from "./components/Banners/BannerTop";
import Carousel from "./components/Banners/Carousel";
import FeaturedProducts from "./components/Product/FeaturedProducts";

export default function Home() {
 
  
  return (
    <main className="min-h-screen">
      <Carousel/>
      <BannersTop />
      <FeaturedProducts/>
    </main>
  );
}
