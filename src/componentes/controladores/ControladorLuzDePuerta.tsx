import React, { useEffect, useRef } from "react";
import { Animated, View, Text } from "react-native";
import { LuzDePuerta } from "../contenidos/LuzDePuerta";
import { ControladorPoemas } from "./ControladorPoemas";
import { useDeteccionVolumen } from "../../hooks/useDeteccionDeVolumen";

export function ControladorLuzDePuerta() {
  const progresoDeApertura = useRef(new Animated.Value(1)).current;
  const { nivelDeVolumen, iniciarDeteccion, detenerDeteccion } =
    useDeteccionVolumen();

  useEffect(() => {
    iniciarDeteccion();

    return () => {
      detenerDeteccion();
    };
  }, []);

  useEffect(() => {
    // Animated.timing(progresoDeApertura, {
    //   toValue: nivelDeVolumen,
    //   duration: 400,
    //   useNativeDriver: false,
    // });
    progresoDeApertura.setValue(nivelDeVolumen);
  }, [nivelDeVolumen]);

  return (
    <>
      <LuzDePuerta progresoDeApertura={progresoDeApertura} />
      <View>
        <Text
          style={{
            textAlign: "center",
          }}
        >
          {nivelDeVolumen}
        </Text>
      </View>
      <ControladorPoemas progresoDeApertura={progresoDeApertura} />
    </>
  );
}
