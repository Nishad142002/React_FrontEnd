import React from "react";

const PlantCard = ({ elem, handleLike }) => {
  return (
    <div className="plant-card">
      <div className="plant-img">
        <img src={elem.img} alt="" />
        <div className="likeicon" onClick={() => handleLike(elem.id)}>
          {elem.isLike ? (
            <i class="ri-poker-hearts-fill"></i>
          ) : (
            <i className="ri-poker-hearts-line"></i>
          )}
        </div>
      </div>
      <div className="details">
        <h3 className="plantname">{elem.name}</h3>
        <p className="desc">{elem.desc}</p>
        <p className="price">{elem.price}</p>

        <div className="arrow-btn">
          <i className="ri-arrow-right-long-line"></i>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
