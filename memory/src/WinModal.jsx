import React from "react";
import "./WinModal.css";

function WinModal({ onRestart }) {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-confetti">
          <span>🌟</span><span>⭐</span><span>✨</span>
          <span>🌟</span><span>⭐</span><span>✨</span>
        </div>

        <h2 className="modal-title">You Won!</h2>
        <p className="modal-subtitle">You remembered every character.</p>

        <button className="modal-btn" onClick={onRestart}>
          <span>Play Again</span>
          <span className="modal-btn-icon">↺</span>
        </button>
      </div>
    </div>
  );
}

export default WinModal;
