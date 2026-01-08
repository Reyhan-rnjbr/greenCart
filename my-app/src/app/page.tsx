import Image from "next/image";
import Header from "./cpmponents/Header";
import Banner from "@/UI/Banner";
import Categories from "@/UI/Categories";
import Delivery from "@/UI/Delivery";
import Never from "@/UI/Never";
import Footer from "./cpmponents/Footer";
import BestSeller from "@/UI/BestSeller";

export default function Home() {
  return (
    <>
    
    <Banner/>
    <Categories/>
    <BestSeller/>
    <Delivery/>
    <Never/>
    
    </>
  );
}
