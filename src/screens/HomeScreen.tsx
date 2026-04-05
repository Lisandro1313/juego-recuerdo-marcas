import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, SafeAreaView,
} from 'react-native';
import { CATEGORIAS_INFO, Categoria } from '../data/marcas';
import { EntradaRanking } from '../../App';

type Props = {
  onSeleccionarCategoria: (categoria: Categoria | 'todas') => void;
  modoContrarreloj: boolean;
  onToggleModo: () => void;
  ranking: EntradaRanking[];
};

export default function HomeScreen({ onSeleccionarCategoria, modoContrarreloj, onToggleModo, ranking }: Props) {
  const categorias = Object.entries(CATEGORIAS_INFO) as [Categoria, typeof CATEGORIAS_INFO[Categoria]][];
  const [tabActivo, setTabActivo] = useState<'jugar' | 'ranking'>('jugar');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.titulo}>🏆 Juego de Marcas</Text>
        <Text style={styles.subtitulo}>¿Reconocés las marcas famosas?</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tabActivo === 'jugar' && styles.tabActivo]}
          onPress={() => setTabActivo('jugar')}
        >
          <Text style={[styles.tabText, tabActivo === 'jugar' && styles.tabTextActivo]}>🎮 Jugar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tabActivo === 'ranking' && styles.tabActivo]}
          onPress={() => setTabActivo('ranking')}
        >
          <Text style={[styles.tabText, tabActivo === 'ranking' && styles.tabTextActivo]}>
            📊 Ranking {ranking.length > 0 ? `(${ranking.length})` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>

        {tabActivo === 'jugar' && (
          <>
            {/* Modo selector */}
            <View style={styles.modoRow}>
              <TouchableOpacity
                style={[styles.modoBtn, !modoContrarreloj && styles.modoBtnActivo]}
                onPress={() => modoContrarreloj && onToggleModo()}
              >
                <Text style={[styles.modoBtnText, !modoContrarreloj && styles.modoBtnTextActivo]}>
                  🎯 Normal
                </Text>
                <Text style={styles.modoDesc}>Sin límite de tiempo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modoBtn, modoContrarreloj && styles.modoBtnActivoRojo]}
                onPress={() => !modoContrarreloj && onToggleModo()}
              >
                <Text style={[styles.modoBtnText, modoContrarreloj && styles.modoBtnTextRojo]}>
                  ⏱ Contrarreloj
                </Text>
                <Text style={styles.modoDesc}>15 seg por pregunta</Text>
              </TouchableOpacity>
            </View>

            {/* Jugar todas */}
            <TouchableOpacity
              style={[styles.cardTodas, modoContrarreloj && styles.cardTodasRoja]}
              onPress={() => onSeleccionarCategoria('todas')}
            >
              <Text style={styles.cardEmojiGrande}>🎯</Text>
              <Text style={[styles.cardTituloGrande, modoContrarreloj && { color: '#FF5252' }]}>
                TODAS las categorías
              </Text>
              <Text style={styles.cardDesc}>
                30 preguntas mezcladas {modoContrarreloj ? '· ⏱ 15 seg c/u' : ''}
              </Text>
            </TouchableOpacity>

            <Text style={styles.seccion}>O elegí una categoría:</Text>

            <View style={styles.grilla}>
              {categorias.map(([key, info]) => (
                <TouchableOpacity
                  key={key}
                  style={[styles.card, { borderColor: info.color }]}
                  onPress={() => onSeleccionarCategoria(key)}
                >
                  <Text style={styles.cardEmoji}>{info.emoji}</Text>
                  <Text style={[styles.cardLabel, { color: info.color }]}>{info.label}</Text>
                  <Text style={styles.cardSub}>5 preguntas</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {tabActivo === 'ranking' && (
          <View style={styles.rankingContainer}>
            {ranking.length === 0 ? (
              <View style={styles.rankingVacio}>
                <Text style={{ fontSize: 50, marginBottom: 12 }}>📊</Text>
                <Text style={styles.rankingVacioText}>Todavía no hay partidas</Text>
                <Text style={styles.rankingVacioSub}>¡Jugá para aparecer en el ranking!</Text>
              </View>
            ) : (
              ranking.map((entry, i) => (
                <View key={i} style={[styles.rankingFila, i === 0 && styles.rankingFilaTop]}>
                  <Text style={styles.rankingPos}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                  </Text>
                  <View style={styles.rankingInfo}>
                    <View style={styles.rankingTopRow}>
                      <Text style={styles.rankingPuntaje}>
                        {entry.puntaje}/{entry.total}
                      </Text>
                      <Text style={[
                        styles.rankingModo,
                        entry.modo === 'contrarreloj' && styles.rankingModoRojo,
                      ]}>
                        {entry.modo === 'contrarreloj' ? '⏱ Contrarreloj' : '🎯 Normal'}
                      </Text>
                    </View>
                    <Text style={styles.rankingMeta}>
                      {entry.categoria} · {entry.fecha}
                    </Text>
                  </View>
                  <Text style={styles.rankingPct}>
                    {Math.round((entry.puntaje / entry.total) * 100)}%
                  </Text>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D0D1A' },
  header: { paddingTop: 16, paddingBottom: 4, alignItems: 'center' },
  titulo: { fontSize: 28, fontWeight: '900', color: '#FFD700', textAlign: 'center' },
  subtitulo: { fontSize: 14, color: '#aaa', textAlign: 'center', marginTop: 4 },

  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#ffffff11', marginTop: 12 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabActivo: { borderBottomWidth: 2, borderBottomColor: '#FFD700' },
  tabText: { color: '#666', fontSize: 14, fontWeight: '600' },
  tabTextActivo: { color: '#FFD700' },

  scroll: { padding: 16, paddingBottom: 40 },

  modoRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  modoBtn: {
    flex: 1, backgroundColor: '#1a1a2e', borderRadius: 14,
    padding: 14, alignItems: 'center',
    borderWidth: 2, borderColor: '#333',
  },
  modoBtnActivo: { borderColor: '#FFD700', backgroundColor: '#FFD70011' },
  modoBtnActivoRojo: { borderColor: '#FF5252', backgroundColor: '#FF525211' },
  modoBtnText: { color: '#888', fontSize: 15, fontWeight: '700' },
  modoBtnTextActivo: { color: '#FFD700' },
  modoBtnTextRojo: { color: '#FF5252' },
  modoDesc: { color: '#555', fontSize: 11, marginTop: 3 },

  cardTodas: {
    backgroundColor: '#1a1a2e', borderRadius: 18,
    padding: 24, alignItems: 'center',
    borderWidth: 2, borderColor: '#FFD700',
    marginBottom: 20,
  },
  cardTodasRoja: { borderColor: '#FF5252' },
  cardEmojiGrande: { fontSize: 40, marginBottom: 8 },
  cardTituloGrande: { fontSize: 20, fontWeight: '800', color: '#FFD700' },
  cardDesc: { fontSize: 13, color: '#aaa', marginTop: 4 },
  seccion: { fontSize: 15, color: '#888', marginBottom: 12, textAlign: 'center' },
  grilla: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  card: {
    width: '47%', backgroundColor: '#1a1a2e',
    borderRadius: 14, padding: 18,
    alignItems: 'center', borderWidth: 2,
  },
  cardEmoji: { fontSize: 32, marginBottom: 6 },
  cardLabel: { fontSize: 15, fontWeight: '700' },
  cardSub: { fontSize: 11, color: '#777', marginTop: 4 },

  rankingContainer: { gap: 10 },
  rankingVacio: { alignItems: 'center', paddingVertical: 60 },
  rankingVacioText: { color: '#888', fontSize: 18, fontWeight: '600' },
  rankingVacioSub: { color: '#555', fontSize: 13, marginTop: 6 },
  rankingFila: {
    backgroundColor: '#1a1a2e', borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: '#333',
  },
  rankingFilaTop: { borderColor: '#FFD700', backgroundColor: '#FFD70008' },
  rankingPos: { fontSize: 22, width: 34, textAlign: 'center' },
  rankingInfo: { flex: 1 },
  rankingTopRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rankingPuntaje: { color: '#fff', fontSize: 18, fontWeight: '800' },
  rankingModo: { color: '#888', fontSize: 11, backgroundColor: '#ffffff11', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  rankingModoRojo: { color: '#FF5252', backgroundColor: '#FF525211' },
  rankingMeta: { color: '#555', fontSize: 12, marginTop: 2, textTransform: 'capitalize' },
  rankingPct: { color: '#FFD700', fontSize: 20, fontWeight: '800', minWidth: 44, textAlign: 'right' },
});
