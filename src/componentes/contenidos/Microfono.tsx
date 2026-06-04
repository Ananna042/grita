import React from "react";

import {
  Dimensions,
} from "react-native";

import Svg, {
  Path,
} from "react-native-svg";

const { width } =
  Dimensions.get("window");

type Props = {
  amplitud: number;
};

export function Microfono({
  amplitud,
}: Props) {
  const centroY = 25;

  const altura =
    2 + amplitud * 30;

  let path = "";

  const pasos = 80;

  for (
    let i = 0;
    i <= pasos;
    i++
  ) {
    const x =
      (i / pasos) * width;

    const y =
      centroY +
      Math.sin(i * 0.4) *
        altura;

    if (i === 0) {
      path += `M ${x} ${y}`;
    } else {
      path += ` L ${x} ${y}`;
    }
  }

  return (
    <Svg
      width={width}
      height={60}
      style={{
        position: "absolute",
        bottom: 40,
        left: 0,
      }}
    >
      <Path
        d={path}
        stroke="#1c223a"
        strokeWidth={2}
        fill="none"
      />
    </Svg>
  );
}