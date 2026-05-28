import { useEffect } from 'react';
import { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export function useAnimacionDeFrases(duracion: number = 10000) {
  // Iniciamos la posición fuera de la pantalla a la izquierda
  const translateX = useSharedValue(-width);

  useEffect(() => {
    // Animación continua de izquierda a derecha
    translateX.value = withRepeat(
      withTiming(width, {
        duration: duracion,
        easing: Easing.linear,
      }),
      -1, // Loop infinito
      false // No vuelve atrás, reinicia desde el inicio
    );
  }, []);

  // Devolvemos el estilo animado para aplicarlo al componente
  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return estiloAnimado;
}