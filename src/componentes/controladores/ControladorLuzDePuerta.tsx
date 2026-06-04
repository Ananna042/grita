import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

import { LuzDePuerta } from "../contenidos/LuzDePuerta";
import { ControladorPoemas } from "./ControladorPoemas";
export function ControladorLuzDePuerta() {

  const progresoDeApertura = useRef(
    new Animated.Value(1)
  ).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(progresoDeApertura, {
          toValue: 0,
          duration: 19500,
          useNativeDriver: false,
        }),

        Animated.timing(progresoDeApertura, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

   return (
    <>
      <LuzDePuerta
        progresoDeApertura={progresoDeApertura}
      />

      <ControladorPoemas
        progresoDeApertura={progresoDeApertura}
      />
    </>
  );
}