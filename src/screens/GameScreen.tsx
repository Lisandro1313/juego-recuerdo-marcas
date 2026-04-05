import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, Animated,
} from 'react-native';
import { Pregunta, CATEGORIAS_INFO, Categoria } from '../data/marcas';

const TIEMPO_LIMITE = 15;

type Props = {
  preguntas: Pregunta[];
  categoria: Categoria | 'todas';
  modoContrarreloj: boolean;
  onFinalizar: (puntaje: number) => void;
  onVolver: () => void;
};

type Estado = 'jugando' | 'respondido';

export default function GameScreen({ preguntas, categoria, modoContrarreloj, onFinalizar, onVolver }: Props) {
  const [indice, setIndice] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [estado, setEstado] = useState<Estado>('jugando');
  const [seleccionada, setSeleccionada] = useState<string | null>(null);
  const [tiempoRestante, setTiempoRestante] = useState(TIEMPO_LIMITE);
  const [fadeAnim] = useState(new Animated.Value(1));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pregunta = preguntas[indice];
  const esUltima = indice === preguntas.length - 1;

  const detenerTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const responder = useCallback((opcion: string | null) => {
    if (estado === 'respondido') return;
    detenerTimer();
    setSeleccionada(opcion);
    setEstado('respondido');
    if (opcion === pregunta.respuestaCorrecta) {
      setPuntaje(p => p + 1);
    }
  }, [estado, pregunta, detenerTimer]);

  // Timer para modo contrarreloj
  useEffect(() => {
    if (!modoContrarreloj || estado === 'respondido') return;

    setTiempoRestante(TIEMPO_LIMITE);
    timerRef.current = setInterval(() => {
      setTiempoRestante(prev => {
        if (prev <= 1) {
          detenerTimer();
          responder(null); // tiempo agotado = respuesta nula = error
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return detenerTimer;
  }, [indice, modoContrarreloj]);

  const animar = useCallback(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim]);

  const siguiente = () => {
    if (esUltima) {
      const extra = seleccionada === pregunta.respuestaCorrecta ? 1 : 0;
      onFinalizar(puntaje + extra);
    } else {
      animar();
      setIndice(i => i + 1);
      setEstado('jugando');
      setSeleccionada(null);
    }
  };

  const getColorBoton = (opcion: string) => {
    if (estado === 'jugando') return '#1a1a2e';
    if (opcion === pregunta.respuestaCorrecta) return '#1B5E20';
    if (opcion === seleccionada) return '#B71C1C';
    return '#111122';
  };

  const getBorderBoton = (opcion: string) => {
    if (estado === 'jugando') return '#333';
    if (opcion === pregunta.respuestaCorrecta) return '#4CAF50';
    if (opcion === seleccionada) return '#F44336';
    return '#222';
  };

  const timerColor = tiempoRestante > 8 ? '#4CAF50' : tiempoRestante > 4 ? '#FF9800' : '#F44336';
  const timerPct = (tiempoRestante / TIEMPO_LIMITE) * 100;

  const categoriaInfo = categoria === 'todas'
    ? { label: 'Todas', emoji: '🎯', color: '#FFD700' }
    : CATEGORIAS_INFO[categoria];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onVolver} style={styles.btnVolver}>
          <Text style={styles.btnVolverTexto}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.categoriaChip}>
          {categoriaInfo.emoji} {categoriaInfo.label}
        </Text>
        <Text style={styles.puntaje}>⭐ {puntaje}</Text>
      </View>

      {/* Barra de progreso de preguntas */}
      <View style={styles.progresoBarra}>
        <View style={[styles.progresoRelleno, { width: `${(indice / preguntas.length) * 100}%` }]} />
      </View>
      <Text style={styles.progresoTexto}>{indice + 1} / {preguntas.length}</Text>

      {/* Timer contrarreloj */}
      {modoContrarreloj && (
        <View style={styles.timerContainer}>
          <View style={styles.timerBarFondo}>
            <View style={[
              styles.timerBarRelleno,
              { width: `${timerPct}%`, backgroundColor: timerColor },
            ]} />
          </View>
          <Text style={[styles.timerTexto, { color: timerColor }]}>
            {estado === 'jugando' ? `⏱ ${tiempoRestante}s` : ''}
          </Text>
        </View>
      )}

      <Animated.View style={[styles.contenido, { opacity: fadeAnim }]}>
        <Text style={styles.emoji}>{pregunta.emoji}</Text>
        <Text style={styles.pista}>{pregunta.pista}</Text>

        <View style={styles.opciones}>
          {pregunta.opciones.map((opcion) => (
            <TouchableOpacity
              key={opcion}
              style={[
                styles.boton,
                {
                  backgroundColor: getColorBoton(opcion),
                  borderColor: getBorderBoton(opcion),
                },
              ]}
              onPress={() => responder(opcion)}
              disabled={estado === 'respondido'}
            >
              <Text style={styles.botonTexto}>{opcion}</Text>
              {estado === 'respondido' && opcion === pregunta.respuestaCorrecta && (
                <Text style={styles.botonIcono}>✓</Text>
              )}
              {estado === 'respondido' && opcion === seleccionada && opcion !== pregunta.respuestaCorrecta && (
                <Text style={[styles.botonIcono, { color: '#F44336' }]}>✗</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {estado === 'respondido' && (
          <View style={styles.datoBox}>
            {seleccionada === null && (
              <Text style={styles.tiempoAgotadoLabel}>⏰ ¡Tiempo agotado!</Text>
            )}
            <Text style={styles.datoTitulo}>💡 ¿Sabías que...?</Text>
            <Text style={styles.datoTexto}>{pregunta.datoInteresante}</Text>
            <TouchableOpacity style={styles.btnSiguiente} onPress={siguiente}>
              <Text style={styles.btnSiguienteTexto}>
                {esUltima ? '🏆 Ver resultado' : 'Siguiente →'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D0D1A' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', padding: 16,
  },
  btnVolver: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center',
  },
  btnVolverTexto: { color: '#aaa', fontSize: 16, fontWeight: '700' },
  categoriaChip: { color: '#FFD700', fontSize: 15, fontWeight: '700' },
  puntaje: { color: '#FFD700', fontSize: 18, fontWeight: '800' },
  progresoBarra: { height: 6, backgroundColor: '#1a1a2e', marginHorizontal: 16, borderRadius: 3 },
  progresoRelleno: { height: 6, backgroundColor: '#FFD700', borderRadius: 3 },
  progresoTexto: { color: '#666', fontSize: 12, textAlign: 'center', marginTop: 4 },

  timerContainer: { marginHorizontal: 16, marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  timerBarFondo: { flex: 1, height: 8, backgroundColor: '#1a1a2e', borderRadius: 4, overflow: 'hidden' },
  timerBarRelleno: { height: '100%', borderRadius: 4 },
  timerTexto: { fontSize: 15, fontWeight: '800', minWidth: 48, textAlign: 'right' },

  contenido: { flex: 1, padding: 20 },
  emoji: { fontSize: 50, textAlign: 'center', marginVertical: 12 },
  pista: {
    fontSize: 18, color: '#EEE', textAlign: 'center',
    lineHeight: 26, marginBottom: 24, fontStyle: 'italic',
  },
  opciones: { gap: 10 },
  boton: {
    borderRadius: 12, padding: 16, borderWidth: 2,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  botonTexto: { fontSize: 17, color: '#FFF', fontWeight: '600' },
  botonIcono: { fontSize: 20, color: '#4CAF50', fontWeight: '800' },
  datoBox: {
    marginTop: 20, backgroundColor: '#1a1a2e',
    borderRadius: 14, padding: 16,
    borderLeftWidth: 3, borderLeftColor: '#FFD700',
  },
  tiempoAgotadoLabel: {
    color: '#FF5252', fontWeight: '800', fontSize: 15, marginBottom: 8,
  },
  datoTitulo: { color: '#FFD700', fontWeight: '700', fontSize: 14, marginBottom: 6 },
  datoTexto: { color: '#CCC', fontSize: 14, lineHeight: 20 },
  btnSiguiente: {
    marginTop: 14, backgroundColor: '#FFD700',
    borderRadius: 10, padding: 14, alignItems: 'center',
  },
  btnSiguienteTexto: { fontSize: 16, fontWeight: '800', color: '#000' },
});
