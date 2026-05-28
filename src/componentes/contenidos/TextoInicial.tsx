import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * TextoInicial: Componente de presentación pura (Contenido).
 * Responsabilidad: Mostrar el mensaje de calma de forma estática y minimalista [3].
 */
export function TextoInicial() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.texto}>
        no grites
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    // Posicionamiento absoluto para que flote sobre el fondo [2]
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 25, // Ubicación cerca del borde inferior del escenario
  },
  texto: {
    fontFamily: 'sans-serif-light', 
    fontSize: 15,
    letterSpacing: 10,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: 'rgba(250, 247, 247, 0.9)', 

    // Efecto de iluminación (Glow) que emana de las letras hacia afuera [4]
    textShadowColor: 'rgba(252, 249, 249, 0.8)', 
    textShadowOffset: { width: 0, height: 0 }, 
    textShadowRadius: 20, 
  },
});