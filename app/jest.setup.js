// Ambiente de testes: o armazenamento local (AsyncStorage) usa a versão de teste oficial.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
