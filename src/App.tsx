import Header from "./components/Header";
import HotelIntro from "./components/HotelIntro";
import HotelMain from "./components/HotelMain";
import HotelReservation from "./components/HotelReservation";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <HotelMain />
        <HotelIntro />
        <HotelReservation />
      </main>
      <Footer />
    </>
  );
}

export default App;