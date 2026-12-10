import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const opcoes = [
  {
    rota: '/camera',
    icone: '📷',
    titulo: 'Câmera',
    descricao: 'Tirar fotos e guardar no celular',
  },

  {
    rota: '/localizacao',
    icone: '📍',
    titulo: 'Localização',
    descricao: 'Ver latitude e longitude pelo GPS',
  },

  {
    rota: '/lugares',
    icone: '🗺️',
    titulo: 'Mapa dos lugares',
    descricao: 'Fotos marcadas no mapa'
  },
];

export default function Inicio() {
  return (
    <View style={styles.container}>
      {opcoes.map((opcao) => (
        <Pressable
          key={opcao.rota}
          style={styles.cartao}
          onPress={() => router.push(opcao.rota)}
        >
          <Text style={styles.icone}>
            {opcao.icone}
          </Text>

          <View style={styles.textos}>
            <Text style={styles.titulo}>
              {opcao.titulo}
            </Text>

            <Text style={styles.descricao}>
              {opcao.descricao}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F2F2F2',
  },

  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 3,
  },

  icone: {
    fontSize: 36,
    marginRight: 16,
  },

  textos: {
    flex: 1,
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  descricao: {
    fontSize: 14,
    color: '#777777',
  },
});