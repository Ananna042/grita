import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function FondoOscuro() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#1c223a',
      }}
    >

      {/* Piso */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '25%',
          backgroundColor: '#010e25',
          overflow: 'hidden',
        }}
      >

        {/* Degradado/sombra */}
        <LinearGradient
          colors={[
            '#eeca87',
            '#e9d2ab',
          ]}
          start={{ x: 0.2, y: 0 }}
          end={{ x: 0.2, y: 1 }}
          style={{
            position: 'absolute',
            top: 0,
            width: '100%',
            height: 220,
          }}
        />

      </View>

      {/* Filtro oscuro */}
      <View
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
        }}
      />

    </View>
  );
}