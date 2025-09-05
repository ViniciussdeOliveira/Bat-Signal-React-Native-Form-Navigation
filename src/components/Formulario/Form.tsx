import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import styles from './Style';
import schema from '../../schema/Form-Schema';
import FormData from '../../schema/Form-Data-Schema';

const Form = () => {
  const [altura, setAltura] = useState(45);

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      nome: '',
      telefone: '',
      localizacao: '',
      observacao: '',
    }
  });

  const onSubmit = (data: FormData) => {
    const message = `
      Nome: ${data.nome}
      Telefone: ${data.telefone}
      Localização: ${data.localizacao}
      Observação: ${data.observacao}
    `;
    Alert.alert('Bat Sinal Enviado', message);
    reset()
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome:</Text>
      <Controller
        control={control}
        name="nome"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType="default"
            autoCapitalize="none"
          />
        )}
      />
      {errors.nome && <Text style={styles.errorText}>{errors.nome.message}</Text>}

      <Text style={styles.label}>Telefone:</Text>
      <Controller
        control={control}
        name="telefone"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType="phone-pad"
          />
        )}
      />
      {errors.telefone && <Text style={styles.errorText}>{errors.telefone.message}</Text>}

      <Text style={styles.label}>Localização:</Text>
      <Controller
        control={control}
        name="localizacao"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType="default"
            autoCapitalize="none"
          />
        )}
      />
      {errors.localizacao && <Text style={styles.errorText}>{errors.localizacao.message}</Text>}

      <Text style={styles.label}>Observação:</Text>
      <Controller
        control={control}
        name="observacao"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.inputObservation, { height: altura }]}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            keyboardType="default"
            autoCapitalize="none"
            multiline={true}
            onContentSizeChange={(event) => {
                const novaAltura = Math.max(40, event.nativeEvent.contentSize.height);
                setAltura(novaAltura);
            }}
          />
        )}
      />
      {errors.observacao && <Text style={styles.errorText}>{errors.observacao.message}</Text>}

      <Pressable onPress={handleSubmit(onSubmit)} style={styles.submitButton}>
        <Text style={styles.textButton}>Enviar</Text>
      </Pressable>
    </View>
  );
};

export default Form;