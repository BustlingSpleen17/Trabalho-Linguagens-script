// src/GameOverModal.js
import React, { useRef, useEffect } from "react";
import "./FimJogoModal.css"; 

function GameOverModal({ isOpen, message, onPlayAgain, onClose,onGoToMenu }) {
  const dialogRef = useRef();

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      // Check if the dialog is open before trying to close, to avoid errors
      if (dialogRef.current?.hasAttribute("open")) {
        dialogRef.current?.close();
      }
    }
  }, [isOpen]);



  const handlePlayAgainClick = () => {
    onPlayAgain(); // This function will be passed from Board.js
  };

  return (
    <dialog id="modal-game-over" ref={dialogRef} onClose={onClose}>
      <div className="modal-content-game-over">
        <header className="modal-header-game-over">
          <h2>Fim de Jogo!</h2>
        </header>
        <div className="modal-body-game-over">
          <p>{message}</p>
        </div>
         <footer className="modal-footer-game-over">
          <button onClick={handlePlayAgainClick} className="play-again-button">
            Jogar Novamente?
          </button>
          <button onClick={onGoToMenu} className="menu-button"> {/* Added menu-button class */}
            Menu Principal
          </button>
        </footer>
      </div>
    </dialog>
  );
}

export default GameOverModal;