import { useState } from 'react';

import {
    ActivityIndicator,
    Linking,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import * as Location from 'expo-location';
import Botao from '../components/Botao';

function Linha({ rotulo, valor }) {
  return (
    <View style={styles.linha}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  );
}

export default function Localizacao() {
  const [posicao, setPosicao] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function obterLocalizacao() {
    setCarregando(true);
    setErro('');

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErro(
          'Permissão de localização negada. Libere nas configurações do celular.'
        );
        return;
      }

      const resultado = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setPosicao({
        latitude: resultado.coords.latitude,
        longitude: resultado.coords.longitude,
        precisao: resultado.coords.accuracy,
        altitude: resultado.coords.altitude,
        horario: new Date(
          resultado.timestamp
        ).toLocaleTimeString('pt-BR'),
      });
    } catch (e) {
      setErro(
        'Não foi possível obter a localização. Verifique se o GPS está ligado.'
      );
    } finally {
      setCarregando(false);
    }
  }

  function abrirNoMapa() {
    Linking.openURL(
      `https://www.google.com/maps?q=${posicao.latitude},${posicao.longitude}`
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.explicacao}>
        Toque no botão para o celular descobrir onde você está usando o GPS.
      </Text>

      <Botao
        texto="📍 Obter minha localização"
        aoPressionar={obterLocalizacao}
        desabilitado={carregando}
      />

      {carregando && (
        <View style={styles.carregando}>
          <ActivityIndicator
            size="large"
            color="#1E6FD9"
          />

          <Text style={styles.explicacao}>
            Procurando sinal de GPS...
          </Text>
        </View>
      )}

      {erro !== '' && (
        <Text style={styles.erro}>
          {erro}
        </Text>
      )}

      {posicao && (
        <View style={styles.cartao}>
          <Linha
            rotulo="Latitude"
            valor={posicao.latitude.toFixed(6)}
          />

          <Linha
            rotulo="Longitude"
            valor={posicao.longitude.toFixed(6)}
          />

          <Linha
            rotulo="Precisão"
            valor={
              posicao.precisao !== null
                ? `± ${posicao.precisao.toFixed(0)} m`
                : 'indisponível'
            }
          />

          <Linha
            rotulo="Altitude"
            valor={
              posicao.altitude !== null
                ? `${posicao.altitude.toFixed(0)} m`
                : 'indisponível'
            }
          />

          <Linha
            rotulo="Horário"
            valor={posicao.horario}
          />

          <Botao
            texto="Abrir no Google Maps"
            cor="#2E9E5B"
            aoPressionar={abrirNoMapa}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F2F2F2',
  },

  explicacao: {
    fontSize: 15,
    textAlign: 'center',
    color: '#555555',
    marginBottom: 12,
  },

  carregando: {
    marginTop: 16,
    alignItems: 'center',
  },

  erro: {
    marginTop: 16,
    fontSize: 15,
    textAlign: 'center',
    color: '#C62828',
  },

  cartao: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 3,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  rotulo: {
    fontSize: 16,
    color: '#777777',
  },

  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
});