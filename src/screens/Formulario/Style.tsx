import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    position: 'relative',
    top: 50,
    right: 110,
  },
  botao: {
    padding: 12,
    borderRadius: 13,
    backgroundColor: 'black',
    width: '90%',
    alignItems: 'center',
  },
  texto: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default styles;