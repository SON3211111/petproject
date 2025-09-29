import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PetshopSection from "./components/PetshopSection";
import HotelSection from "./components/HotelSection";
import BeautySection from "./components/BeautySection";
import HospitalSection from "./components/HospitalSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="w-full max-w-screen-lg mx-auto px-4 flex flex-col gap-20">
          <HeroSection />
          <PetshopSection />
          <HotelSection />
          <BeautySection />
          <HospitalSection />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
