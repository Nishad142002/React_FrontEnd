import React, { useState } from "react";
import { card1, card2, card3, logo } from "../../assets/assets";

const BottomCards = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  function toggleCards(index) {
    setActiveIndex(index);
  }

  return (
    <div className="section1-cardsContainer">
      <div
        className={`card ${activeIndex === 0 ? "active" : ""}`}
        onClick={() => {
          toggleCards(0);
        }}
      >
        <img src={card1} alt="" />
        <div className="content">
          <div>
            <h3>Pet Friendly Plants</h3>
          </div>
          <div>
            <p>
              There are many housepalnts options for your home that are
              non-toxic. These plants will add life to your home while keeping
              your kids and pets safe.
            </p>
          </div>
          <div className="cardTag">
            <div className="tag">
              <div className="tagimg">
                <img src={logo} alt="" />
              </div>
              <p>Piperaceae</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`card ${activeIndex === 1 ? "active" : ""}`}
        onClick={() => {
          toggleCards(1);
        }}
      >
        <img src={card2} alt="" />
        <div className="content">
          <div>
            <h3>Orchids</h3>
          </div>
          <div>
            <p>
              Orchids are easily everyone's favorite flowering plant. Find new
              orchids, and orchid success items in this collection.
            </p>
          </div>
          <div className="cardTag">
            <div className="tag">
              <div className="tagimg">
                <img src={logo} alt="" />
              </div>
              <p>Araceae</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`card ${activeIndex === 2 ? "active" : ""}`}
        onClick={() => {
          toggleCards(2);
        }}
      >
        <img src={card3} alt="" />
        <div className="content">
          <div>
            <h3>Succulents</h3>
          </div>
          <div>
            <p>
              All succulents are cacti, but not all cacti are succulents. Both
              make low maintenance houseplants
            </p>
          </div>
          <div className="cardTag">
            <div className="tag">
              <div className="tagimg">
                <img src={logo} alt="" />
              </div>
              <p>Moraceoe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomCards;
