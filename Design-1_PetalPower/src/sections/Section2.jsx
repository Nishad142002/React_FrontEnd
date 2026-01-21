import React, { useState } from "react";
import Sec2Top from "../components/section2/Sec2Top";
import PlantCard from "../components/section2/PlantCard";
import { plantCards } from "../assets/assets";

const Section2 = () => {
  const [plantCardsList, setPlantCardsList] = useState(plantCards);

  const toggleLike = (id) => {
    const updatedPlantsList = plantCardsList.map((p) =>
      p.id === id ? { ...p, isLike: !p.isLike } : p,
    );
    setPlantCardsList(updatedPlantsList);
  };

  return (
    <div className="section2">
      <Sec2Top />
      <div className="cardContainer">
        {plantCardsList.map((elem, key) => {
          return (
            <PlantCard key={elem.id} elem={elem} handleLike={toggleLike} />
          );
        })}
      </div>
    </div>
  );
};

export default Section2;
