import React, {
  useEffect,
  useRef,
} from "react";

import {
  Animated,
  Dimensions,
} from "react-native";

import { Poemas } from "../contenidos/Poemas";

import { useGeneradorDePoemas } from "../../hooks/useGeneradorPoemas";

const { width } =
  Dimensions.get("window");

const ANCHO_DE_LUZ =
  width * 0.5;

type Props = {
  progresoDeApertura: Animated.Value;
};

export function ControladorPoemas({
  progresoDeApertura,
}: Props) {
  const {
    palabras,
    regenerarPoema,
  } = useGeneradorDePoemas();

  const animacionesDeCaida =
    useRef([
      new Animated.Value(-440),
      new Animated.Value(-440),
      new Animated.Value(-440),
    ]).current;

  useEffect(() => {
    animacionesDeCaida.forEach(
      (animacion) => {
        animacion.setValue(-440);
      }
    );

    Animated.stagger(
      3000,

      animacionesDeCaida.map(
        (animacion) =>
          Animated.timing(
            animacion,
            {
              toValue: 0,
              duration: 1300,
              useNativeDriver: true,
            }
          )
      )
    ).start();
  }, [palabras]);

  useEffect(() => {
    const escucha =
      progresoDeApertura.addListener(
        ({ value }) => {
          if (value < 0.08) {
            regenerarPoema();
          }
        }
      );

    return () => {
      progresoDeApertura.removeListener(
        escucha
      );
    };
  }, [
    progresoDeApertura,
    regenerarPoema,
  ]);

  const desplazamientoHorizontal =
    progresoDeApertura.interpolate({
      inputRange: [0, 1],

      outputRange: [
        ANCHO_DE_LUZ / 2,
        0,
      ],
    });

  const escalaHorizontal =
    progresoDeApertura.interpolate({
      inputRange: [0, 1],

      outputRange: [
        0,
        1,
      ],
    });

  const opacidad =
    progresoDeApertura.interpolate({
      inputRange: [0, 0.12, 1],

      outputRange: [0, 1, 1],
    });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",

        top: 270,

        left: 0,
        right: 0,

        opacity: opacidad,

        transform: [
          {
            translateX:
              desplazamientoHorizontal,
          },

          {
            scaleX:
              escalaHorizontal,
          },
        ],
      }}
    >
      <Poemas
        palabras={palabras}
        animacionesDeCaida={
          animacionesDeCaida
        }
      />
    </Animated.View>
  );
}