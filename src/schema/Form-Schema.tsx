import * as yup from 'yup';

const schema = yup.object().shape({
  nome: yup.string().min(3, 'O nome deve ter no mínimo 3 caracteres').required('O nome é obrigatório'),
  telefone: yup.string().test(
    'is-valid-phone',
    'Telefone inválido. Deve conter apenas números e ter entre 10 e 11 dígitos.',
    value => {
      const phoneRegex = /^\d{10,11}$/;
      return phoneRegex.test(value || '');
    }
  ).required('O telefone é obrigatório'),
  localizacao: yup.string().min(5, 'A localização deve ter no mínimo 5 caracteres').required('A localização é obrigatória'),
  observacao: yup.string().max(200, 'A observação deve ter no máximo 200 caracteres'),
});

export default schema;