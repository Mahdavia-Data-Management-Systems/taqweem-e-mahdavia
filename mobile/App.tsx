import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <HomeScreen isDarkMode={isDarkMode} />
    </SafeAreaProvider>
  );
}

function HomeScreen({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <SafeAreaView style={[styles.screen, isDarkMode && styles.screenDark]}>
      <View style={styles.centre}>
        <Text style={[styles.greeting, isDarkMode && styles.greetingDark]}>
          Hello World
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fbfaf5',
  },
  screenDark: {
    backgroundColor: '#0f1a30',
  },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 28,
    color: '#17313a',
  },
  greetingDark: {
    color: '#e9e4d4',
  },
});

export default App;
