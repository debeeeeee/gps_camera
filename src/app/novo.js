import { useRef, useState } from 'react';

import {
    ActivityIndicator,
    Image,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import {
    CameraView,
    useCameraPermissions,
} from 'expo-camera';

import * as Location from 'expo-location';
import { router } from 'expo-router';

import Botao from '../components/Botao';
import { adicionarLugar } from '../storage/lugares';
import { salvarFoto } from '../utils/fotos';

export default function NovoLugar() {
  const [permissao, pedirPermissao] = useCameraPermissions();

  const cameraRef = useRef(null);

  const [cameraPronta, setCameraPronta] = useState(false);
  const [fotoTirada, setFotoTirada] = useState(null);
  const [posicao, setPosicao] = useState(null);
  const [buscandoGps, setBuscandoGps] = useState(false);
  const [nome, setNome] = useState('');
  const [erro, setErro] = useState('');

  async function tirarFoto() {
    setErro('');

    const foto = await cameraRef.current.takePictureAsync({
      quality: 0.5,
    });

    setFotoTirada(foto.uri);
    setBuscandoGps(true);

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErro(
          'Sem permissão de localização não dá para marcar o lugar no mapa.'
        );
        return;
      }

      const resultado = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setPosicao(resultado.coords);
    } catch (e) {
      setErro(
        'Não foi possível obter a localização. Verifique se o GPS está ligado.'
      );
    } finally {
      setBuscandoGps(false);
    }
  }

  function descartar() {
    setFotoTirada(null);
    setPosicao(null);
    setErro('');
  }

  async function salvarLugar() {
    const uriFoto = await salvarFoto(fotoTirada);

    await adicionarLugar({
      id: String(Date.now()),
      nome: nome.trim() === '' ? 'Lugar sem nome' : nome.trim(),
      foto: uriFoto,
      latitude: posicao.latitude,
      longitude: posicao.longitude,
      data: new Date().toISOString(),
    });

    router.back();
  }

  if (!permissao) {
    return <View style={styles.centro} />;
  }

  if (!permissao.granted) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagem}>
          Precisamos da sua permissão para usar a câmera.
        </Text>

        <Botao
          texto="Permitir câmera"
          aoPressionar={pedirPermissao}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {fotoTirada ? (
        <Image
          source={{ uri: fotoTirada }}
          style={styles.visor}
        />
      ) : (
        <CameraView
          ref={cameraRef}
          style={styles.visor}
          facing="back"
          onCameraReady={() => setCameraPronta(true)}
        />
      )}

      <View style={styles.painel}>
        {fotoTirada === null ? (
          <Botao
            texto="📷 Tirar foto"
            aoPressionar={tirarFoto}
            desabilitado={!cameraPronta}
          />
        ) : (
          <>
            {buscandoGps && (
              <View style={styles.linha}>
                <ActivityIndicator color="#1E6FD9" />

                <Text style={styles.info}>
                  Buscando localização...
                </Text>
              </View>
            )}

            {posicao && (
              <Text style={styles.info}>
                📍 {posicao.latitude.toFixed(5)},{' '}
                {posicao.longitude.toFixed(5)}
              </Text>
            )}

            {erro !== '' && (
              <Text style={styles.erro}>
                {erro}
              </Text>
            )}

            <TextInput
              style={styles.campo}
              placeholder="Nome do lugar (ex.: Praça da escola)"
              value={nome}
              onChangeText={setNome}
            />

            <View style={styles.linha}>
              <Botao
                texto="Descartar"
                cor="#888888"
                aoPressionar={descartar}
              />

              <Botao
                texto="Salvar lugar"
                cor="#2E9E5B"
                aoPressionar={salvarLugar}
                desabilitado={posicao === null}
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F2F2F2',
  },

  mensagem: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
    color: '#333333',
  },

  visor: {
    flex: 1,
  },

  painel: {
    padding: 12,
    backgroundColor: '#FFFFFF',
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  info: {
    fontSize: 15,
    textAlign: 'center',
    color: '#333333',
    marginBottom: 8,
  },

  erro: {
    fontSize: 15,
    textAlign: 'center',
    color: '#C62828',
    marginBottom: 8,
  },

  campo: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 8,
  },
});