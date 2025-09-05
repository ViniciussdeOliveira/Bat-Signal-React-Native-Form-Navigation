import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import styles from './Style';
import BatLogo from '../../components/Imagens/Bat-Logo/BatLogo';
import { BotaoAtivar } from '../../components/BotaoAtivar/BotaoAtivar';
import type { StackScreenProps } from '@react-navigation/stack';
import { AppStackParamList } from '../../schema/ListaParametros';

type HomeProps = StackScreenProps<AppStackParamList, 'Home'>;

export default function Home({ navigation }: HomeProps) {
  return (
    <View style={styles.container}>
        <BatLogo />
        <BotaoAtivar onPress={() => navigation.navigate('Formulario')}/>
        <StatusBar style="auto" />
    </View>
  );
}