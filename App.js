import { View, StatusBar } from 'react-native';
import { ControladorDeEscenarioPrincipal } from './src/componentes/controladores/ControladorDeEscenarioPrincipal';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f2f6fc' }}>
      <StatusBar hidden />
      <ControladorDeEscenarioPrincipal />
    </View>
  );
}