import React, { useState, useEffect } from 'react'; // Make sure useState, useEffect are imported
import './Menu.css';
import CreditosModal from './CreditosModal'; // Import the renamed component

function Menu({ setModoJogo }) {
  const [isCreditosModalOpen, setIsCreditosModalOpen] = useState(false); // Renamed state for clarity

  const openCreditosModal = () => {
    setIsCreditosModalOpen(true);
  };

  const closeCreditosModal = () => {
    setIsCreditosModalOpen(false);
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeCreditosModal();
      }
    };

    if (isCreditosModalOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isCreditosModalOpen]);
  
  return (
    <nav className="nav-container">
      <h2>Menu principal</h2>
      <button className="button" onClick={() => setModoJogo('pvp')}>1 VS 1</button>
      <button className="button" onClick={() => setModoJogo('pve')}>Jogar contra o computador</button>
      <button className="button" onClick={openCreditosModal}>Créditos</button>
      <CreditosModal 
        isOpen={isCreditosModalOpen} 
        onClose={closeCreditosModal} 
      />
    </nav>
  );
}

export default Menu;