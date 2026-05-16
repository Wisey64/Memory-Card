import React from "react";


function Card({name, imgurl, id, onClick}){
    return (
    <div className="card" onClick={() => onClick(id)}>
        <img src={imgurl} alt="" className="cardimg" />
        <p className="imgname">{name}</p>
    </div>
    )
}

export default Card