import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    alignItems: 'baseline',
    justifyContent: 'center',
    padding: 20,
    width: '90%',
    top: 50,
  },
  label: {
    fontSize: 25,
    marginBottom: 10,
  },
  input: {
    height: 45,
    borderColor: 'black',
    borderWidth: 2,
    marginBottom: 25,
    borderRadius: 7,
    width: '100%',
    paddingLeft: 10,
  },
  inputObservation: {
    borderColor: 'black',
    borderWidth: 2,
    marginBottom: 25,
    borderRadius: 7,
    width: '100%',
    paddingLeft: 10,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 7,
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  textButton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default styles;