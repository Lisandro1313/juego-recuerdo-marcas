import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, SafeAreaView,
} from 'react-native';
import { CATEGORIAS_INFO, Categoria } from '../data/marcas';

type Props = {
  onSeleccionarCategoria: (categoria: Categoria | 'todas') => void;
};

export default function HomeScreen({ onSeleccionarCategoria }: Props) {
  const categorias = Object.entries(CATEGORIAS_INFO) as [Categoria, typeof CATEGORIAS_INFO[Categoria]][];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.titulo}>🏆 Juego de Marcas</Text>
        <Text style={styles.subtitulo}>¿Reconocés las marcas famosas?</Text>

        <TouchableOpacity
          style={[styles.cardTodas]}
          onPress={() => onSeleccionarCategoria('todas')}
        >
          <Text style={styles.cardEmojiGrande}>🎯</Text>
          <Text style={styles.cardTituloGrande}>TODAS las categorías</Text>
          <Text style={styles.cardDesc}>30 preguntas mezcladas</Text>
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D0D1A' },
  scroll: { padding: 20, paddingBottom: 40 },
  titulo: {
    fontSize: 30, fontWeight: '900', color: '#FFD700',
    textAlign: 'center', marginTop: 10,
  },
  subtitulo: {
    fontSize: 15, color: '#aaa', textAlign: 'center',
    marginBottom: 24, marginTop: 4,
  },
  cardTodas: {
    backgroundColor: '#1a1a2e', borderRadius: 18,
    padding: 24, alignItems: 'center',
    borderWidth: 2, borderColor: '#FFD700',
    marginBottom: 24,
  },
  cardEmojiGrande: { fontSize: 40, marginBottom: 8 },
  cardTituloGrande: {
    fontSize: 20, fontWeight: '800', color: '#FFD700',
  },
  cardDesc: { fontSize: 14, color: '#aaa', marginTop: 4 },
  seccion: {
    fontSize: 16, color: '#888', marginBottom: 14,
    textAlign: 'center',
  },
  grilla: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-between', gap: 12,
  },
  card: {
    width: '47%', backgroundColor: '#1a1a2e',
    borderRadius: 14, padding: 18,
    alignItems: 'center', borderWidth: 2,
  },
  cardEmoji: { fontSize: 32, marginBottom: 6 },
  cardLabel: { fontSize: 16, fontWeight: '700' },
  cardSub: { fontSize: 12, color: '#777', marginTop: 4 },
});
