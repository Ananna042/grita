import React from "react";
import { View } from "react-native";
// Importamos los "Contenidos" (presentación pura) [3]
import { FondoOscuro } from "../contenidos/FondoOscuro";
import { TextoInicial } from "../contenidos/TextoInicial";
import { LuzDePuerta } from "../contenidos/LuzDePuerta";
import { ControladorLuzDePuerta } from "../controladores/ControladorLuzDePuerta";
import { ControladorMicrofono } from "../controladores/ControladorDeMicrofono"; /**
 * ContenedorDeEscenarioPrincipal: Estructura y composición [1].
 * Responsabilidad: Acomodar el fondo y el texto en el espacio visual.
 */
export function ContenedorDeEscenarioPrincipal() {
  return (
    <View style={{ flex: 1 }}>
      {/* Primero el fondo para que cubra toda la pantalla */}
      <FondoOscuro />
      <ControladorLuzDePuerta />
      <ControladorMicrofono />

      {/* 
        El contenedor posiciona el TextoInicial encima del fondo.
        Usamos absoluteFillObject o un contenedor centrado para que 
        el texto flote en el escenario [4].
      */}
      <View
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TextoInicial />
      </View>
    </View>
  );
}
