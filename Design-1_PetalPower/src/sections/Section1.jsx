import React from "react";
import Top from "../components/section1/Top";
import Category from "../components/section1/Category";
import BottomCards from "../components/section1/BottomCards";

const Section1 = () => {
  return (
    <div className="section1">
      <Top />
      <Category />
      <BottomCards />
    </div>
  );
};

export default Section1;
