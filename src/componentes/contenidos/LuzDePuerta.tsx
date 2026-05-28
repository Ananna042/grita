import React from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  View,
} from "react-native";

import Svg, { Polygon } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const ANCHO_DE_LUZ = width * 0.5;
const POSICION_DEL_PISO = height * 0.82;

const IZQUIERDA_DE_LUZ = width / 2 - ANCHO_DE_LUZ / 2;
const DERECHA_DE_LUZ = IZQUIERDA_DE_LUZ + ANCHO_DE_LUZ;

type Props = {
  progresoDeApertura: Animated.Value;
};

const PolygonAnimado =
  Animated.createAnimatedComponent(Polygon);

export function LuzDePuerta({
  progresoDeApertura,
}: Props) {
  const izquierdaAnimada =
    progresoDeApertura.interpolate({
      inputRange: [0, 1],
      outputRange: [
        DERECHA_DE_LUZ,
        IZQUIERDA_DE_LUZ,
      ],
    });

  const anchoAnimado =
    progresoDeApertura.interpolate({
      inputRange: [0, 1],
      outputRange: [0, ANCHO_DE_LUZ],
    });

  const puntosDelHaz =
    progresoDeApertura.interpolate({
      inputRange: [0, 1],
      outputRange: [
        `
          ${DERECHA_DE_LUZ},${POSICION_DEL_PISO}
          ${DERECHA_DE_LUZ},${POSICION_DEL_PISO}
          ${width},${height}
        `,

        `
          ${IZQUIERDA_DE_LUZ},${POSICION_DEL_PISO}
          ${DERECHA_DE_LUZ},${POSICION_DEL_PISO}
          ${width},${height}
        `,
      ],
    });

  return (
    <View
      pointerEvents="none"
      style={styles.contenedor}
    >
      <Animated.View
        style={[
          styles.luzVertical,
          {
            left: izquierdaAnimada,
            width: anchoAnimado,
          },
        ]}
      />

      <Svg
        style={styles.hazDeLuzEnElPiso}
        width={width}
        height={height}
      >
        <PolygonAnimado
          points={puntosDelHaz}
          fill="#ff5a1f"
          opacity={0.82}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    ...StyleSheet.absoluteFillObject,
  },

  luzVertical: {
    position: "absolute",

    top: 0,

    height: POSICION_DEL_PISO,

    backgroundColor: "#ff5a1f",

    opacity: 0.97,

    shadowColor: "#ff6b2c",
    shadowOpacity: 0.45,
    shadowRadius: 32,
  },

  hazDeLuzEnElPiso: {
    ...StyleSheet.absoluteFillObject,
  },
});