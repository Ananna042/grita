import React, {
  useEffect,
  useState,
} from "react";

import { Microfono } from "../contenidos/Microfono";

type Props = {
  nivelDeVolumen: number;
};

export function ControladorMicrofono({
  nivelDeVolumen,
}: Props) {
  const [amplitud, setAmplitud] =
    useState(0);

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