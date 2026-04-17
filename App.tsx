import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{
        fontWeight: 500,
        fontSize:  32,
        textAlign: 'center',
        color: '#fff'
      }}>Bem vindo ao App Pomodoro!</Text>

  
      <Text style={{
        color: '#fff',
        
      }} >Regule sua produtividade e tenha resultados incríveis!</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0083f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
