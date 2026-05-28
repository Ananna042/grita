module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Agregamos esta sección de plugins:
    plugins: [
      'react-native-reanimated/plugin',
    ],
  };
};