
import { Toolbar } from "@mui/material";
import BannersTop from "./components/Banners/BannerTop";
import FeaturedProducts from "./components/Product/FeaturedProducts";
import InfoActions from "./components/Informations/InfoActions";

export default function Home() {
 
  
  return (
    <main className="min-h-screen">
     
      <InfoActions/>
      <BannersTop />
      <FeaturedProducts/>
    </main>
  );
}
