import React from "react";
import GridBoxes from "./GridBoxes";
import { plantInfos } from "../../assets/assets";

const GridContainer = () => {
  return (
    <div className="grid-container">
      {plantInfos.map((plantinfo) => {
        return <GridBoxes idx={plantinfo.id} plantinfo={plantinfo} />;
      })}
      {/* <GridBoxes idx={0} />
      <GridBoxes idx={1} /> */}
    </div>
  );
};

export default GridContainer;
