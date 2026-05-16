import React from "react";
import "./card.css";

function Card({ name, imgurl, id, onClick }) {
  return (
    <div className="card" onClick={() => onClick(id)}>
      <div className="card-inner">
        <img src={imgurl} alt={name} className="cardimg" />
        <p className="imgname">{name}</p>
      </div>
    </div>
  );
}

export default Card;
