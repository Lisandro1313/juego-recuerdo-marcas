import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

type Props = {
  puntaje: number;
  total: number;
  record: number;
  modo: 'normal' | 'contrarreloj';
  onReintentar: () => void;
  onVolver: () => void;
};

export default function ResultScreen({ puntaje, total, record, modo, onReintentar, onVolver }: Props) {
  const porcentaje = Math.round((puntaje / total) * 100);

  const getMensaje = () => {
    if (porcentaje === 100) return { texto: '¡PERFECTO! 🌟', color: '#FFD700' };
    if (porcentaje >= 80) return { texto: '¡Excelente! 🎉', color: '#4CAF50' };
    if (porcentaje >= 60) return { texto: '¡Muy bien! 👏', color: '#2196F3' };
    if (porcentaje >= 40) return { texto: 'Bien, seguí practicando 💪', color: '#FF9800' };
    return { texto: 'Seguí intentando 😅', color: '#F44336' };
  };

  const { texto, color } = getMensaje();
  const esRecord = puntaje > 0 && puntaje >= record;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Resultado Final</Text>

        {modo === 'contrarreloj' && (
          <View style={styles.modoBadge}>
            <Text style={styles.modoBadgeText}>⏱ Modo Contrarreloj</Text>
          </View>
        )}

        <View style={[styles.circulo, esRecord && styles.circuloRecord]}>
          <Text style={[styles.puntajeBig, esRecord && { color: '#FFD700' }]}>{puntaje}</Text>
          <Text style={styles.puntajeSub}>de {total}</Text>
        </View>

        <Text style={[styles.mensaje, { color }]}>{texto}</Text>

        {esRecord && (
          <View style={styles.recordBanner}>
            <Text style={styles.recordTexto}>🏆 ¡Nuevo récord!</Text>
          </View>
        )}

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{porcentaje}%</Text>
            <Text style={styles.statLabel}>Aciertos</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{record}</Text>
            <Text style={styles.statLabel}>Récord</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{total - puntaje}</Text>
            <Text style={styles.statLabel}>Errores</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.btnReintentar} onPress={onReintentar}>
          <Text style={styles.btnReintentarTexto}>🔄 Jugar de nuevo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnVolver} onPress={onVolver}>
          <Text style={styles.btnVolverTexto}>🏠 Menú principal</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0D0D1A' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 22, color: '#aaa', fontWeight: '600', marginBottom: 12 },
  modoBadge: {
    backgroundColor: '#FF525222', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 6, marginBottom: 16,
    borderWidth: 1, borderColor: '#FF5252',
  },
  modoBadgeText: { color: '#FF5252', fontWeight: '700', fontSize: 13 },
  circulo: {
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: '#1a1a2e', borderWidth: 4, borderColor: '#333',
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  circuloRecord: { borderColor: '#FFD700' },
  puntajeBig: { fontSize: 56, fontWeight: '900', color: '#fff' },
  puntajeSub: { fontSize: 16, color: '#888' },
  mensaje: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  recordBanner: {
    backgroundColor: '#FFD700', borderRadius: 20,
    paddingHorizontal: 20, paddingVertical: 8, marginBottom: 20,
  },
  recordTexto: { fontSize: 16, fontWeight: '800', color: '#000' },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 32, marginTop: 8 },
  statBox: {
    backgroundColor: '#1a1a2e', borderRadius: 12,
    paddingHorizontal: 20, paddingVertical: 14, alignItems: 'center',
  },
  statNum: { fontSize: 24, fontWeight: '800', color: '#FFD700' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  btnReintentar: {
    backgroundColor: '#FFD700', borderRadius: 14,
    paddingHorizontal: 40, paddingVertical: 16, marginBottom: 12, width: '100%',
    alignItems: 'center',
  },
  btnReintentarTexto: { fontSize: 18, fontWeight: '800', color: '#000' },
  btnVolver: {
    backgroundColor: '#1a1a2e', borderRadius: 14,
    paddingHorizontal: 40, paddingVertical: 16, width: '100%',
    alignItems: 'center', borderWidth: 1, borderColor: '#333',
  },
  btnVolverTexto: { fontSize: 16, fontWeight: '600', color: '#aaa' },
});
