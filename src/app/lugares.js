import { useCallback, useRef, useState } from 'react';

import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { router, useFocusEffect } from 'expo-router';
import MapView, { Marker } from 'react-native-maps';

import Botao from '../components/Botao';
import { carregarLugares } from '../storage/lugares';

const REGIAO_BRASIL = {
  latitude: -14.235,
  longitude: -51.925,
  latitudeDelta: 35,
  longitudeDelta: 35,
};

function regiaoDoLugar(lugar) {
  return {
    latitude: lugar.latitude,
    longitude: lugar.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };
}

export default function Lugares() {
  const [lugares, setLugares] = useState([]);
  const [carregado, setCarregado] = useState(false);
  const [selecionado, setSelecionado] = useState(null);

  const mapaRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const lista = await carregarLugares();

        setLugares(lista);
        setCarregado(true);

        if (lista.length > 0 && mapaRef.current) {
          mapaRef.current.animateToRegion(
            regiaoDoLugar(lista[lista.length - 1]),
            800
          );
        }
      }

      carregar();
    }, [])
  );

  if (!carregado) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator
          size="large"
          color="#1E6FD9"
        />
      </View>
    );
  }

  const regiaoInicial =
    lugares.length > 0
      ? regiaoDoLugar(lugares[lugares.length - 1])
      : REGIAO_BRASIL;

  return (
    <View style={styles.container}>
      <MapView
        ref={mapaRef}
        style={styles.mapa}
        initialRegion={regiaoInicial}
        showsUserLocation
      >
        {lugares.map((lugar) => (
          <Marker
            key={lugar.id}
            coordinate={{
              latitude: lugar.latitude,
              longitude: lugar.longitude,
            }}
            title={lugar.nome}
            onPress={() => setSelecionado(lugar)}
          />
        ))}
      </MapView>

      {lugares.length === 0 && (
        <View style={styles.aviso}>
          <Text style={styles.textoAviso}>
            Nenhum lugar registrado ainda. Toque no botão abaixo e tire sua
            primeira foto!
          </Text>
        </View>
      )}

      {selecionado && (
        <View style={styles.cartao}>
          <Image
            source={{ uri: selecionado.foto }}
            style={styles.foto}
          />

          <View style={styles.textos}>
            <Text style={styles.nome}>
              {selecionado.nome}
            </Text>

            <Text style={styles.detalhe}>
              {new Date(selecionado.data).toLocaleString('pt-BR')}
            </Text>

            <Text style={styles.detalhe}>
              {selecionado.latitude.toFixed(5)},{' '}
              {selecionado.longitude.toFixed(5)}
            </Text>
          </View>

          <Pressable onPress={() => setSelecionado(null)}>
            <Text style={styles.fechar}>✕</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.rodape}>
        <Botao
          texto="📷 Registrar novo lugar"
          aoPressionar={() => router.push('/novo')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mapa: {
    flex: 1,
  },

  aviso: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 4,
  },

  textoAviso: {
    fontSize: 15,
    textAlign: 'center',
    color: '#555555',
  },

  cartao: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 84,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 6,
  },

  foto: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },

  textos: {
    flex: 1,
    marginLeft: 12,
  },

  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },

  detalhe: {
    fontSize: 13,
    color: '#777777',
  },

  fechar: {
    fontSize: 20,
    padding: 8,
    color: '#888888',
  },

  rodape: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
});