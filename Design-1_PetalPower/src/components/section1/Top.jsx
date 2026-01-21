import React from "react";
import "../component.scss";
import { img1 } from "../../assets/assets";
import { img2 } from "./../../assets/assets";

const Top = () => {
  return (
    <div className="section1-top">
      <div className="left">
        <h3>Plants for the People</h3>
        <p>We want our visitors to be inspired to get their hands dirty</p>
      </div>
      <div className="mid">
        <img src={img1} alt="" />
        <div className="playIcon">
          <i class="ri-play-fill"></i>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
      </div>
      <div className="right">
        <p>
          Each plant is cared{" "}
          <span className="p-img">
            <img src={img2} alt="" />
          </span>{" "}
          for by our horticultural experts, so they are as <br /> happy as
          healthy as they get
        </p>
      </div>
    </div>
  );
};

export default Top;
