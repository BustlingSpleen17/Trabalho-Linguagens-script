import React, { useState } from 'react';
import Board from './components/Board/Board';
import PlayerForm from './components/Playerform/Playerform';
import Menu from './components/Menu/Menu';
import './App.css';

function App() {
  const [modoJogo, setModoJogo] = useState(null);
  const [nomesJogadores, setNomesJogadores] = useState(null);
  const [tempoJogador1, setTempoJogador1] = useState(10); // Tempo inicial jogador1
  const [tempoJogador2, setTempoJogador2] = useState(10); // Tempo inicial jogador2

  const [jogadorAtual, setJogadorAtual] = useState(null); 

  const handleStartGame = (nomesDoForm) => {
    if (modoJogo === 'pve') {
      setNomesJogadores({ jogador1: nomesDoForm.jogador1, jogador2: 'Computador' });
    } else {
      setNomesJogadores(nomesDoForm);
    }

    setTempoJogador1(10);
    setTempoJogador2(10); 
   
  };

  //Funcao para voltar para o menu principal
  const handleGoToMenu = () => {
    setModoJogo(null);
    setNomesJogadores(null);
    setTempoJogador1(10);
    setTempoJogador2(10);
    setJogadorAtual(null);
  };

  if (!modoJogo) {
    return <Menu setModoJogo={setModoJogo} />;
  }

  if (!nomesJogadores) {
    return (
      <PlayerForm
        modoJogo={modoJogo}
        onStartGame={handleStartGame}
      />
    );
  }
  
  return (
    <div className="app-container">
      <div className="game-ui-container">
        <div
          className={`player-info-box ${jogadorAtual === 1 ? 'player-1-active' : ''}`}
        >
          <strong>{nomesJogadores.jogador1}</strong>
          <p>{tempoJogador1}s</p>
          {jogadorAtual === 1 && (
            <span>➤{jogadorAtual}</span>
          )}
        </div>

        <Board
          nomesJogadores={nomesJogadores}
          setTempoJogador1={setTempoJogador1}
          setTempoJogador2={setTempoJogador2}
          jogadorAtual={jogadorAtual}
          setJogadorAtual={setJogadorAtual} // Esta função é usada pelo Board para definir o jogador
          modojogo={modoJogo}
          onGoToMenu={handleGoToMenu}
        />

        <div
          className={`player-info-box ${jogadorAtual === 2 ? 'player-2-active' : ''}`}
        >
          <strong>{nomesJogadores.jogador2}</strong>
          <p>{tempoJogador2}s</p>
          {jogadorAtual === 2 && (
            <span>➤ {jogadorAtual}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;