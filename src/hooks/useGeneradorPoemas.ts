import { useCallback, useEffect, useState } from "react";

const diccionarioDePoemas = {
  inicio: [
    "la puerta",
    "mi voz",
    "la noche",
    "algo",
    "nadie",
  ],

  medio: [
    "recuerda",
    "espera",
    "respira",
    "tiembla",
    "permanece",
  ],

  final: [
    "adentro",
    "todavía",
    "conmigo",
    "detrás",
    "sin voz",
  ],
};

type PoemasRandom = [string, string, string];

function elegirPalabraAleatoria(
  palabras: string[]
): string {
  const indiceAleatorio = Math.floor(
    Math.random() * palabras.length
  );

  return palabras[indiceAleatorio];
}

function generarPoema(): PoemasRandom {
  return [
    elegirPalabraAleatoria(
      diccionarioDePoemas.inicio
    ),

    elegirPalabraAleatoria(
      diccionarioDePoemas.medio
    ),

    elegirPalabraAleatoria(
      diccionarioDePoemas.final
    ),
  ];
}

export function useGeneradorDeSusurros() {
  const [palabras, setPalabras] =
    useState<PoemasRandom>(
      generarPoema()
    );

  const regenerarPoema = useCallback(() => {
    setPalabras(generarPoema());
  }, []);

  useEffect(() => {
    regenerarPoema();
  }, [regenerarPoema]);

  return {
    palabras,
    regenerarPoema,
  };
}