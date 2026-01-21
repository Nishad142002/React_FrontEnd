import React from "react";
import "remixicon/fonts/remixicon.css";
import HeroSection from "./sections/HeroSection";
import Section1 from "./sections/Section1";
import Section2 from "./sections/Section2";
import Section3 from "./sections/Section3";
import Section4 from "./sections/Section4";

const App = () => {
  return (
    <main>
      <div className="container">
        <HeroSection />
        <div className="allSection">
          <Section1 />
          <Section2 />
          <Section3 />
          <Section4 />
        </div>
      </div>
    </main>
  );
};

export default App;
