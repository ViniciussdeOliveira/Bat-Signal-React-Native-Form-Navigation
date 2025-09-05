import React from 'react';
import { Pressable, Text } from 'react-native';
import styles from './Style';

type BotaoAtivarProps = {
  onPress: () => void;
};

export function BotaoAtivar({ onPress }: BotaoAtivarProps) {
  return (
    <>
        <Pressable style={styles.botao} onPress={onPress}>
            <Text style={styles.texto}>
                Ativar Bat Sinal
            </Text>
        </Pressable>
    </>
  );
}