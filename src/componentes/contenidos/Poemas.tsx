import React from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {
  palabras: [string, string, string];
};

export function Poemas({
  palabras,
}: Props) {
  return (
    <View
      pointerEvents="none"
      style={styles.contenedor}
    >
      <Text style={styles.palabra}>
        {palabras[0]}
      </Text>

      <Text style={styles.palabra}>
        {palabras[1]}
      </Text>

      <Text style={styles.palabra}>
        {palabras[2]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    position: "absolute",

    top: "30%",

    left: 0,
    right: 0,

    alignItems: "center",
  },

  palabra: {
    color: "#fff5e6",

    fontSize: 24,

    marginVertical: 10,

    fontWeight: "300",

    letterSpacing: 1.2,
  },
});