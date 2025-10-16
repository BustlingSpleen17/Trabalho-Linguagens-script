import React, { useState } from 'react';
import './Playerform.css';

function PlayerForm({ modoJogo, onStartGame }) {
  const [jogador1, setJogador1] = useState('');
  const [jogador2, setJogador2] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação dos nomes antes de iniciar
    if (!jogador1.trim()) {
      alert('Por favor, insira o nome do Jogador 1.');
      return;
    }

    if (modoJogo === 'pvp' && jogador1.trim() === jogador2.trim()) {
      alert('Os jogadores não podem ter o mesmo nome!');
      return;
    }

    if (modoJogo === 'pve') {
      onStartGame({ jogador1: jogador1.trim(), jogador2: 'Computador' });
    } else {
      onStartGame({ jogador1: jogador1.trim(), jogador2: jogador2.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Nomes dos jogadores</h2>
      <div className="inputGroup">
        <h4>Jogador 1:</h4>
        <input
          type="text"
          autoComplete="off"
          value={jogador1}
          onChange={(e) => setJogador1(e.target.value)}
          required
        />
      </div>

      {modoJogo === 'pvp' && (
        <div className="inputGroup">
          <h4>Jogador 2:</h4>
          <input
            type="text"
            autoComplete="off"
            value={jogador2}
            onChange={(e) => setJogador2(e.target.value)}
            required
          />
        </div>
      )}

      <button className="button" type="submit">
        <span className="button-content">Começar Jogo</span>
      </button>
    </form>
  );
}

export default PlayerForm;
