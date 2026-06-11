import React, { useEffect, useRef } from "react";
import { Animated, View, Text } from "react-native";
import { LuzDePuerta } from "../contenidos/LuzDePuerta";
import { ControladorPoemas } from "./ControladorPoemas";

type Props = {
  nivelDeVolumen: number;
};

export function ControladorLuzDePuerta({
  nivelDeVolumen,
}: Props) {
  const progresoDeApertura = useRef(
    new Animated.Value(0)
  ).current;

  const aperturaActual = useRef(0);

  // useEffect(() => {
  //   Animated.timing(progresoDeApertura, {
  //     toValue: nivelDeVolumen,
  //     duration: 400,
  //     useNativeDriver: false,
  //   });
  //   progresoDeApertura.setValue(nivelDeVolumen);
  // }, [nivelDeVolumen]);

  useEffect(() => {
    if (
      nivelDeVolumen > 0.03 &&
      nivelDeVolumen < 0.65
    ) {
      aperturaActual.current += 0.03;
    } else {
      aperturaActual.current -= 0.08;
    }

    aperturaActual.current = Math.max(
      0,
      Math.min(
        1,
        aperturaActual.current
      )
    );

    progresoDeApertura.setValue(
      aperturaActual.current
    );
  }, [nivelDeVolumen]);

  return (
    <>
      <LuzDePuerta
        progresoDeApertura={
          progresoDeApertura
        }
      />

      <View>
        <Text
          style={{
            textAlign: "center",
          }}
        >
          {nivelDeVolumen}
        </Text>
      </View>

      <ControladorPoemas
        progresoDeApertura={
          progresoDeApertura
        }
      />
    </>
  );
}