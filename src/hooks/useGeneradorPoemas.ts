import {
  useCallback,
  useMemo,
  useState,
} from "react";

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

export type Poema = [
  string,
  string,
  string
];

function elegirPalabraAleatoria(
  palabras: string[]
) {
  const indiceAleatorio = Math.floor(
    Math.random() * palabras.length
  );

  return palabras[indiceAleatorio];
}

function generarPoema(): Poema {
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

export function useGeneradorDePoemas() {
  const [palabras, setPalabras] =
    useState<Poema>(() =>
      generarPoema()
    );

  const regenerarPoema =
    useCallback(() => {
      setPalabras(generarPoema());
    }, []);

  return useMemo(
    () => ({
      palabras,
      regenerarPoema,
    }),
    [
      palabras,
      regenerarPoema,
    ]
  );
}