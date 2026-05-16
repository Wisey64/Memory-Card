import React from "react";
import "./score.css";

function Score({ score, bestscore }) {
  return (
    <div className="scorediv">
      <div className="score-item">
        <span className="score-label">Score</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="score-divider" />
      <div className="score-item">
        <span className="score-label">Best</span>
        <span className="score-value score-best">{bestscore}</span>
      </div>
    </div>
  );
}

export default Score;
