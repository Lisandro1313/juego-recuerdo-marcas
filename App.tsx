import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import ResultScreen from './src/screens/ResultScreen';
import { Categoria, Pregunta, getPreguntasPorCategoria, getPreguntasMezcladas } from './src/data/marcas';

export type EntradaRanking = {
  puntaje: number;
  total: number;
  categoria: string;
  modo: 'normal' | 'contrarreloj';
  fecha: string;
};

type Pantalla = 'home' | 'juego' | 'resultado';

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('home');
  const [categoriaActual, setCategoriaActual] = useState<Categoria | 'todas'>('todas');
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [puntajeFinal, setPuntajeFinal] = useState(0);
  const [record, setRecord] = useState(0);
  const [modoContrarreloj, setModoContrarreloj] = useState(false);
  const [ranking, setRanking] = useState<EntradaRanking[]>([]);

  useEffect(() => {
    AsyncStorage.getItem('record_marcas').then(v => { if (v) setRecord(parseInt(v)); });
    AsyncStorage.getItem('ranking_marcas').then(v => { if (v) setRanking(JSON.parse(v)); });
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

    const entrada: EntradaRanking = {
      puntaje,
      total: preguntas.length,
      categoria: categoriaActual === 'todas' ? 'Todas' : categoriaActual,
      modo: modoContrarreloj ? 'contrarreloj' : 'normal',
      fecha: new Date().toLocaleDateString('es-AR'),
    };
    const nuevo = [entrada, ...ranking].slice(0, 10);
    setRanking(nuevo);
    await AsyncStorage.setItem('ranking_marcas', JSON.stringify(nuevo));

    setPantalla('resultado');
  };

  const reintentar = () => iniciarJuego(categoriaActual);
  const volverHome = () => setPantalla('home');

  return (
    <>
      <StatusBar style="light" />
      {pantalla === 'home' && (
        <HomeScreen
          onSeleccionarCategoria={iniciarJuego}
          modoContrarreloj={modoContrarreloj}
          onToggleModo={() => setModoContrarreloj(m => !m)}
          ranking={ranking}
        />
      )}
      {pantalla === 'juego' && preguntas.length > 0 && (
        <GameScreen
          preguntas={preguntas}
          categoria={categoriaActual}
          modoContrarreloj={modoContrarreloj}
          onFinalizar={finalizarJuego}
          onVolver={volverHome}
        />
      )}
      {pantalla === 'resultado' && (
        <ResultScreen
          puntaje={puntajeFinal}
          total={preguntas.length}
          record={record}
          modo={modoContrarreloj ? 'contrarreloj' : 'normal'}
          onReintentar={reintentar}
          onVolver={volverHome}
        />
      )}
    </>
  );
}
