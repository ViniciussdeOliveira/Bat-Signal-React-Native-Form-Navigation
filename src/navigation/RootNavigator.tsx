import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/Home/Home';
import FormScreen from '../screens/Formulario/Formulario';
import { AppStackParamList } from '../schema/ListaParametros';

const Stack = createStackNavigator<AppStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Bat-Sinal' }} 
        />
        <Stack.Screen 
          name="Formulario" 
          component={FormScreen} 
          options={{ title: 'Chame o Batman!' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}