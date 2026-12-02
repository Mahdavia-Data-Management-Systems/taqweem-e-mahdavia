/* eslint-env jest */
// The real SafeAreaProvider renders nothing until the native side reports the
// insets, which never happens under Jest. The library ships a mock for tests.
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);
