import React, { useState, useEffect } from 'react';

function TimerAlternadoSimplificado({ jogadorAtual, setJogadorAtual, setTempoJogador1, setTempoJogador2 }) {
  const [seconds, setSeconds] = useState(10);
  const [idInterval, setIdInterval] = useState(null);

  useEffect(() => {
    if (!jogadorAtual){
      return;
    } 

    // Resetar tempo e guardar função de atualizar tempo correspondente
    if (jogadorAtual === 1) {
      setTempoJogador1(0);
    } else {
      setTempoJogador2(0);
    }

    setSeconds(9);

    const interval = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);
    setIdInterval(interval);

    return () => clearInterval(interval);
  }, [jogadorAtual]);

  useEffect(() => {
    // Atualizar tempo individual
    if (jogadorAtual === 1) {
      setTempoJogador1(prev => prev + 1);
    } else if (jogadorAtual === 2) {
      setTempoJogador2(prev => prev + 1);
    }

    if (seconds === 0) {
      clearInterval(idInterval);
      setIdInterval(null);
      setJogadorAtual(jogadorAtual === 1 ? 2 : 1);
    }
  }, [seconds]);
}

export default TimerAlternadoSimplificado;
