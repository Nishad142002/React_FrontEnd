import React, { useState } from "react";
import { card1, card2 } from "../../assets/assets";

const GridBoxes = ({ idx, plantinfo }) => {
  console.log(plantinfo.info1);

  const [activeIndex, setActiveIndex] = useState(idx);
  function toggleCards(index) {
    setActiveIndex(index);
  }

  return (
    <div className="box-container">
      <div
        className={`box ${activeIndex === 0 ? "active" : ""}`}
        onClick={() => {
          toggleCards(0);
        }}
      >
        <img src={plantinfo.info1.img} alt="" />
        <div className="arrow-btn">
          {activeIndex === 0 ? (
            <i class="ri-arrow-left-long-line"></i>
          ) : (
            <i class="ri-arrow-right-long-line"></i>
          )}
        </div>
        <div className="details">
          <h2>{plantinfo.info1.name}</h2>
          <p className="desc">{plantinfo.info1.desc}</p>
        </div>
      </div>
      <div
        className={`box ${activeIndex === 1 ? "active" : ""}`}
        onClick={() => {
          toggleCards(1);
        }}
      >
        <img src={plantinfo.info2.img} alt="" />
        <div className="arrow-btn">
          {activeIndex === 0 ? (
            <i class="ri-arrow-left-long-line"></i>
          ) : (
            <i class="ri-arrow-right-long-line"></i>
          )}
        </div>
        <div className="details">
          <h2>{plantinfo.info2.name}</h2>
          <p className="desc">{plantinfo.info2.desc}</p>
        </div>
      </div>
    </div>
  );
};

export default GridBoxes;
