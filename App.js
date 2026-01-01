import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from './src/screens/Home';
import Login from './src/screens/Login';
import Register from './src/screens/Register';
import Paper from './src/screens/Paper';
import AxiosPage from './src/screens/AxiosPage';


function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Login/>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:10,
    margin:20
  },
});

export default App;
