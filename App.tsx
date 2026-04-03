import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import ResultScreen from './src/screens/ResultScreen';
import { Categoria, Pregunta, getPreguntasPorCategoria, getPreguntasMezcladas } from './src/data/marcas';

type Pantalla = 'home' | 'juego' | 'resultado';

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('home');
  const [categoriaActual, setCategoriaActual] = useState<Categoria | 'todas'>('todas');
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [puntajeFinal, setPuntajeFinal] = useState(0);
  const [record, setRecord] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem('record_marcas').then(v => {
      if (v) setRecord(parseInt(v));
    });
  }, []);

  const iniciarJuego = (categoria: Categoria | 'todas') => {
    setCategoriaActual(categoria);
    const qs = categoria === 'todas'
      ? getPreguntasMezcladas()
      : getPreguntasPorCategoria(categoria);
    setPreguntas(qs);
    setPantalla('juego');
  };

  const finalizarJuego = async (puntaje: number) => {
    setPuntajeFinal(puntaje);
    if (puntaje > record) {
      setRecord(puntaje);
      await AsyncStorage.setItem('record_marcas', String(puntaje));
    }
    setPantalla('resultado');
  };

  const reintentar = () => iniciarJuego(categoriaActual);
  const volverHome = () => setPantalla('home');

  return (
    <>
      <StatusBar style="light" />
      {pantalla === 'home' && (
        <HomeScreen onSeleccionarCategoria={iniciarJuego} />
      )}
      {pantalla === 'juego' && preguntas.length > 0 && (
        <GameScreen
          preguntas={preguntas}
          categoria={categoriaActual}
          onFinalizar={finalizarJuego}
          onVolver={volverHome}
        />
      )}
      {pantalla === 'resultado' && (
        <ResultScreen
          puntaje={puntajeFinal}
          total={preguntas.length}
          record={record}
          onReintentar={reintentar}
          onVolver={volverHome}
        />
      )}
    </>
  );
}
