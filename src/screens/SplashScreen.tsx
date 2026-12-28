import { Image, SafeAreaView, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styles from '../theme/styles';

export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.splash}>
      <StatusBar style="dark" />
      <Image source={require('../../assets/forge-quantum-logo.jpeg')} style={styles.splashLogo} resizeMode="contain" />
      <Text style={styles.splashTitle}>Pharma Evolve</Text>
      <Text style={styles.splashBy}>BY</Text>
      <Text style={styles.splashCompany}>FORGE QUANTUM SOLUTION</Text>
      <Text style={styles.splashTagline}>Bring Ideas to Reality</Text>
    </SafeAreaView>
  );
}
