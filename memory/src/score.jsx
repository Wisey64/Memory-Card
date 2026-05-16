import React from "react";


function score({score, bestscore}){
    return(
        <div className="scorediv">
            <h2 className="score">Score:{score}</h2>
            <h2 className="bestscore">Bestscore:{bestscore}</h2>
        </div>
    )
}

export default score