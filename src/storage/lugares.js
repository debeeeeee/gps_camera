import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'meus-lugares';

export async function carregarLugares() {
  const texto = await AsyncStorage.getItem(CHAVE);

  if (texto === null) {
    return [];
  }

  return JSON.parse(texto);
}

export async function adicionarLugar(lugar) {
  const lista = await carregarLugares();

  const novaLista = [...lista, lugar];

  await AsyncStorage.setItem(
    CHAVE,
    JSON.stringify(novaLista)
  );
}