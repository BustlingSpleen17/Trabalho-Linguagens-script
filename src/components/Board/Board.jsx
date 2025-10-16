import { useEffect, useRef, useState, useCallback } from 'react';
import './Board.css';
import TimerAlternadoComponent from './TimerAlternado';
import FimJogoModal from './FimJogoModal';

const linhas = 6;
const colunas = 7;

const Board = ({ nomesJogadores, setTempoJogador1, setTempoJogador2, jogadorAtual, setJogadorAtual, modojogo, onGoToMenu }) => {
  const [tabuleiro, setTabuleiro] = useState(
    () => Array.from({ length: linhas }, () => Array(colunas).fill(0))
  );
  const [hoveredColumn, setHoveredColumn] = useState(null);
  const boardRef = useRef(null);
  const [vencedor, setVencedor] = useState(null);
  const [isGameOverModalOpen, setIsGameOverModalOpen] = useState(false);
  const [gameOverMessage, setGameOverMessage] = useState('');
  
  // Função para reiniciar o jogo
  const reiniciarJogo = useCallback(() => {
    setTabuleiro(Array.from({ length: linhas }, () => Array(colunas).fill(0)));
    setVencedor(null);
    setHoveredColumn(null);
    setGameOverMessage('');
    setIsGameOverModalOpen(false);
    
    const primeiroJogadorAleatorio = Math.random() < 0.5 ? 1 : 2;
    setJogadorAtual(primeiroJogadorAleatorio);

  }, [setJogadorAtual, setTempoJogador1, setTempoJogador2 ]);

  const verificarVitoria = useCallback((tabuleiroVerificar, jogador) => {
    // Horizontal
    for (let i = 0; i < linhas; i++) {
      for (let j = 0; j <= colunas - 4; j++) {
        if (
          tabuleiroVerificar[i][j] === jogador &&
          tabuleiroVerificar[i][j + 1] === jogador &&
          tabuleiroVerificar[i][j + 2] === jogador &&
          tabuleiroVerificar[i][j + 3] === jogador
        ) return true;
      }
    }
    // Vertical
    for (let i = 0; i <= linhas - 4; i++) {
      for (let j = 0; j < colunas; j++) {
        if (
          tabuleiroVerificar[i][j] === jogador &&
          tabuleiroVerificar[i + 1][j] === jogador &&
          tabuleiroVerificar[i + 2][j] === jogador &&
          tabuleiroVerificar[i + 3][j] === jogador
        ) return true;
      }
    }
    // Diagonal positiva (\)
    for (let i = 0; i <= linhas - 4; i++) {
      for (let j = 0; j <= colunas - 4; j++) {
        if (
          tabuleiroVerificar[i][j] === jogador &&
          tabuleiroVerificar[i + 1][j + 1] === jogador &&
          tabuleiroVerificar[i + 2][j + 2] === jogador &&
          tabuleiroVerificar[i + 3][j + 3] === jogador
        ) return true;
      }
    }
    // Diagonal negativa (/)
    for (let i = 3; i < linhas; i++) {
      for (let j = 0; j <= colunas - 4; j++) {
        if (
          tabuleiroVerificar[i][j] === jogador &&
          tabuleiroVerificar[i - 1][j + 1] === jogador &&
          tabuleiroVerificar[i - 2][j + 2] === jogador &&
          tabuleiroVerificar[i - 3][j + 3] === jogador
        ) return true;
      }
    }
    return false;
  }, []);


  const openGameOverModal = (message) => {
    setGameOverMessage(message);
    setIsGameOverModalOpen(true);
  };

  const closeGameOverModal = () => {
    setIsGameOverModalOpen(false);
  };

  const handlePlayAgain = () => {
    reiniciarJogo();
  };

  const jogar = useCallback((coluna) => {
    if (vencedor || isGameOverModalOpen) {
      return;
    }
    if (tabuleiro[0][coluna] !== 0) {
        return;
    }
    if (jogadorAtual !== 1 && jogadorAtual !== 2) {
        return;
    }

    const novaMatriz = tabuleiro.map((linha) => [...linha]);
    let landedRow = -1; 
    for (let i = linhas - 1; i >= 0; i--) {
      if (novaMatriz[i][coluna] === 0) {
        novaMatriz[i][coluna] = jogadorAtual;
        landedRow = i;
        setTabuleiro(novaMatriz);
        break;
      }
    }

    if (landedRow === -1) { 
        return;
    }

    if (verificarVitoria(novaMatriz, jogadorAtual)) {
      setVencedor(jogadorAtual);
      setJogadorAtual(0); // Indica que o jogo acabou, nenhum jogador está ativo
      const nomeVencedor = jogadorAtual === 1
        ? nomesJogadores.jogador1
        : (modojogo === 'pve' ? 'Computador' : nomesJogadores.jogador2);
      setTimeout(() => openGameOverModal(`${nomeVencedor} venceu!`), 100);
    } else {
      const temEspacoVazio = novaMatriz.flat().some(celula => celula === 0);
      if (!temEspacoVazio) {
        setVencedor('empate');
        setJogadorAtual(0); // Indica que o jogo acabou
        setTimeout(() => openGameOverModal("Empate!"), 100);
      } else {
        setJogadorAtual(jogadorAtual === 1 ? 2 : 1);
      }
    }

  }, [jogadorAtual, tabuleiro, vencedor, modojogo, nomesJogadores, setTabuleiro, setVencedor, setJogadorAtual, verificarVitoria, isGameOverModalOpen]);

  const fazerJogadaComputador = useCallback(() => {
    if (vencedor || isGameOverModalOpen || jogadorAtual !== 2) {
      return;
    }

    const colunasValidas = [];
    for (let j = 0; j < colunas; j++) {
      if (tabuleiro[0][j] === 0) {
        colunasValidas.push(j);
      }
    }

    if (colunasValidas.length > 0) {
      let chosenColumn = -1;
      
      chosenColumn = colunasValidas[Math.floor(Math.random() * colunasValidas.length)];
      setTimeout(() => jogar(chosenColumn), 2500); // Delay da jogada do computador
    }
  }, [tabuleiro, vencedor, jogadorAtual, jogar, isGameOverModalOpen]);
  
  useEffect(() => {
    if (modojogo === 'pve' && jogadorAtual === 2 && !vencedor && !isGameOverModalOpen) {
      const timerId = setTimeout(() => {
        fazerJogadaComputador();
      });
      return () => clearTimeout(timerId);
    }
  }, [jogadorAtual, modojogo, vencedor, fazerJogadaComputador, isGameOverModalOpen]);


  const handleMouseMove = (e) => {
    if (!boardRef.current || vencedor || isGameOverModalOpen) return;
    const rect = boardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const columnWidth = rect.width / colunas;
    const col = Math.floor(mouseX / columnWidth);

    if (col >= 0 && col < colunas && tabuleiro[0][col] === 0) {
      setHoveredColumn(col);
    } else {
      setHoveredColumn(null);
    }
  };

  const handleMouseLeave = () => {
    setHoveredColumn(null);
  };

  useEffect(() => {
    reiniciarJogo();
  }, [modojogo, reiniciarJogo]); // reiniciarJogo


  return (
    <div className="board-container">
      <TimerAlternadoComponent
        jogadorAtual={jogadorAtual}
        setJogadorAtual={setJogadorAtual}
        setTempoJogador1={setTempoJogador1}
        setTempoJogador2={setTempoJogador2}
      />
      <div
        className={`board ${vencedor || isGameOverModalOpen ? 'jogo-acabou' : ''} ${jogadorAtual === 2 && modojogo === 'pve' && !vencedor && !isGameOverModalOpen ? 'vez-computador' : ''}`}
        ref={boardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ opacity: (vencedor || isGameOverModalOpen) ? 0.7 : 1 }}
      >
        {hoveredColumn !== null &&
          (jogadorAtual === 1 || (modojogo === 'pvp' && jogadorAtual === 2)) &&
          !vencedor && !isGameOverModalOpen &&
          tabuleiro[0][hoveredColumn] === 0 && (
          <div
            className="drop-indicator"
            style={{
              left: `${(hoveredColumn * 100) / colunas}%`,
              width: `${100 / colunas}%`,
              backgroundColor: jogadorAtual === 1 ? 'red' : 'yellow',
            }}
          />
        )}

        {tabuleiro.map((linha, l) =>
          linha.map((celula, c) => {
            const cellClassName = `cell player${celula}`;
            return (
              <div
                key={`${l}-${c}`}
                className={cellClassName}
                onClick={() => {
                  if (vencedor || isGameOverModalOpen) return;
                  if (tabuleiro[0][c] !== 0) return; // Coluna cheia

                  if (modojogo === 'pvp') {
                    if (jogadorAtual === 1 || jogadorAtual === 2) {
                      jogar(c);
                    }
                  } else if (modojogo === 'pve') {
                    if (jogadorAtual === 1) { 
                      jogar(c);
                    }
                  }
                }}
              />
            );
          })
        )}
      </div>
      <FimJogoModal
        isOpen={isGameOverModalOpen}
        message={gameOverMessage}
        onPlayAgain={handlePlayAgain}
        onClose={closeGameOverModal}
        onGoToMenu={onGoToMenu}
    />
    </div>
  );
};

export default Board;