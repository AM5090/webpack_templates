import React from "react";
import cardImg from "../../assets/images/comp.png";
import "./card.scss";

function Card() {
  return (
    <div className="cardImgWrapp">
      <img className="cardImg" src={cardImg} alt="" />
    </div>
  );
}

export default Card;
