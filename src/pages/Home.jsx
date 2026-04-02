import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

function Home() {
  const [buttonText, setButtonText] = useState("Get Started");

  useEffect(() => {
    console.log("Home page loaded");
  }, []);

  return (
    <>
      <Navbar />

      <HeroSection
        title="Welcome to Solution"
        description="We build modern, simple and professional websites for businesses."
      />

      <div className="text-center">
        <button
          onClick={() => setButtonText("Thank You")}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:bg-blue-700"
        >
          {buttonText}
        </button>
      </div>

      <Footer />
    </>
  );
}

export default Home;