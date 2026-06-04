import React from "react";

import {
  Animated,
  StyleSheet,
  View,
} from "react-native";

type Props = {
  palabras: [string, string, string];
  animacionesDeCaida: Animated.Value[];
};

export function Poemas({
  palabras,
  animacionesDeCaida,
}: Props) {
  return (
    <View
      pointerEvents="none"
      style={styles.contenedor}
    >
      {palabras.map(
        (palabra, indice) => (
          <Animated.Text
            key={`${palabra}-${indice}`}
            style={[
              styles.palabra,
              {
                transform: [
                  {
                    translateY:
                      animacionesDeCaida[indice],
                  },
                ],
              },
            ]}
          >
            {palabra}
          </Animated.Text>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    position: "absolute",

    top: "18%",

    left: 0,
    right: 0,

    alignItems: "center",

    zIndex: 20,
  },

  palabra: {
    color: "#1c223a",


    marginVertical: 10,
    fontFamily: 'sans-serif-light' , 
    fontSize: 15,
    letterSpacing: 8,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontWeight: 'bold',

  },
});