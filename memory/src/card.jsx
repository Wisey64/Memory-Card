import React from "react";


function Card({name, imgurl}){
    return (
    <div className="card">
        <img src={imgurl} alt="" className="cardimg" />
        <p className="imgname">{name}</p>
    </div>
    )
}

export default Card