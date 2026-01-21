import React from "react";
import "./section.scss";
import { heroBg, tagimg1, tagimg2, tagimg3 } from "../assets/assets";

import Navbar from "../components/Navbar";

const HeroSection = () => {
  return (
    <div className="heroContainer">
      <img src={heroBg} alt="" />
      <div className="heroDetails">
        <div className="navContainer">
          <Navbar />
        </div>

        <div className="heroTitle">
          <h4>Petal power</h4>
          <h1>growth</h1>
          <div className="subtitle">
            <p>
              We're your online houseplant destination. We offer a wide range of
              houseplants and <br /> accessories shipped directly from our
              (green) house to yours!
            </p>
          </div>
        </div>
        <div className="heroBottom">
          <div className="heroTag">
            <div className="tag1">
              <h4>100+Plants</h4>
              <p>
                We want our visitors to be inspired to get their hands dirty
              </p>
            </div>
            <div className="tag2">
              <div className="circle">
                <img src={tagimg1} alt="" />
              </div>
              <div className="circle">
                <img src={tagimg2} alt="" />
              </div>
              <div className="circle">
                <img src={tagimg3} alt="" />
              </div>
            </div>
          </div>

          <div className="heroBtn">
            <div className="arrow">
              <i class="ri-arrow-down-line"></i>
            </div>
            <div className="btnContainer">
              <button>Shop tropical plants</button>
              <div className="borderCircle"></div>
              <div className="borderCircle"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
