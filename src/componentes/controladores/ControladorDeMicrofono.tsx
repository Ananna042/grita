import React, {
  useEffect,
  useState,
} from "react";

import { Microfono } from "../contenidos/Microfono";

import { useDeteccionVolumen } from "../../hooks/useDeteccionDeVolumen";

export function ControladorMicrofono() {
  const {
    nivelDeVolumen,
    iniciarDeteccion,
    detenerDeteccion,
  } = useDeteccionVolumen();

  const [
    amplitud,
    setAmplitud,
  ] = useState(0);

  useEffect(() => {
    iniciarDeteccion();

    return () => {
      detenerDeteccion();
    };
  }, []);

  useEffect(() => {
    setAmplitud((anterior) => {
      return (
        anterior * 0.8 +
        nivelDeVolumen * 0.2
      );
    });
  }, [nivelDeVolumen]);

  return (
    <Microfono
      amplitud={amplitud}
    />
  );
}