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
        SUSURRA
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
    bottom: 145, // Ubicación cerca del borde inferior del escenario
    right: 105,
  },
  texto: {
    fontFamily: 'sans-serif-light' , 
    fontSize: 15,
    letterSpacing: 8,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: '#1c223a',
    fontWeight: 'bold',
 

    // Efecto de iluminación (Glow) que emana de las letras hacia afuera [4]
    textShadowColor: 'rgba(252, 249, 249, 0.8)', 
    textShadowOffset: { width: 0, height: 0 }, 
    textShadowRadius: 20, 
  },
});