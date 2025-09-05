import { StatusBar } from 'expo-status-bar';
import { View, ScrollView } from 'react-native';
import styles from './Style';
import Form from '../../components/Formulario/Form';
import { BatLogoPequena } from '../../components/Imagens/Bat-Logo/BatLogoPequena';

export default function Formulario() {
  return (
    <ScrollView>
        <View style={styles.container}>
            <BatLogoPequena />
            <Form />
            <StatusBar style="auto" />
        </View>
    </ScrollView>
  );
}