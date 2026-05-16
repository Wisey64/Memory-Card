import React from "react";
import "./StartScreen.css";

function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <div className="ooo-bg" />
      <div className="sparkles">
        <span className="sparkle s1" />
        <span className="sparkle s2" />
        <span className="sparkle s3" />
        <span className="sparkle s4" />
        <span className="sparkle s5" />
        <span className="sparkle s6" />
      </div>

      <div className="start-content">
        <div className="title-block">
          <p className="start-eyebrow">Land of Ooo presents</p>
          <h1 className="start-title">
            Adventure Time
            <br />
            <span className="start-title-accent">Memory Game</span>
          </h1>
        </div>

        <p className="start-subtitle">
          Click every character once.&nbsp; Don't repeat.
        </p>

        <button className="start-btn" onClick={onStart}>
          <span className="start-btn-text">Start Game</span>
          <span className="start-btn-icon">▶</span>
        </button>

        <div className="start-chips">
          <span className="chip chip-blue">9 Characters</span>
          <span className="chip chip-gold">Beat your best score</span>
        </div>
      </div>
    </div>
  );
}

export default StartScreen;
