import React, { useRef, useEffect } from "react";
import "./CreditosModal.css";


function CreditosModal({ isOpen, onClose }) {
  const dialogRef = useRef(); 

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal(); // Native HTML dialog method
    } else {
      if (dialogRef.current?.hasAttribute('open')) {
          dialogRef.current?.close();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const currentDialog = dialogRef.current;
    const handleCancel = (event) => {
      
      event.preventDefault(); 
      onClose();
    };

    currentDialog?.addEventListener('cancel', handleCancel);

    return () => {
      currentDialog?.removeEventListener('cancel', handleCancel);
    };
  }, [onClose]);


  return (
    <dialog id="modal-creditos" ref={dialogRef} onClose={onClose}>
      <div className="modal-estilos-creditos">         
        <header className="modal-header-creditos">
          <h2>Créditos</h2> 
          <button className="modal-close-button-creditos" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </header>
        <div className="modal-info-creditos">
          <p>Jogo desenvolvido por: Leonardo Samagaio 
             e Ruben Almeida</p>
        </div>
        <footer className="modal-footer-creditos">
          <button onClick={onClose}>Fechar</button>
          <p style={{marginTop: "15px"}}>
            <em>© Linguagens Script @ DEIS - ISEC</em>
          </p>
        </footer>
      </div>
    </dialog>
  );
}

export default CreditosModal;