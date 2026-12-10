import { useEffect, useRef, useState } from 'react';

import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    CameraView,
    useCameraPermissions,
} from 'expo-camera';

import Botao from '../components/Botao';
import { listarFotos, salvarFoto } from '../utils/fotos';

export default function Camera() {
  const [permissao, pedirPermissao] = useCameraPermissions();

  const cameraRef = useRef(null);

  const [cameraPronta, setCameraPronta] = useState(false);
  const [lado, setLado] = useState('back');
  const [fotoTirada, setFotoTirada] = useState(null);
  const [fotosSalvas, setFotosSalvas] = useState([]);

  useEffect(() => {
    setFotosSalvas(listarFotos());
  }, []);

  async function tirarFoto() {
    const foto = await cameraRef.current.takePictureAsync({
      quality: 0.5,
    });

    setFotoTirada(foto.uri);
  }

  async function guardarFoto() {
    await salvarFoto(fotoTirada);

    setFotosSalvas(listarFotos());
    setFotoTirada(null);
  }

  function virarCamera() {
    setLado(lado === 'back' ? 'front' : 'back');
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
          facing={lado}
          onCameraReady={() => setCameraPronta(true)}
        />
      )}

      <View style={styles.linhaBotoes}>
        {fotoTirada ? (
          <>
            <Botao
              texto="Descartar"
              cor="#888888"
              aoPressionar={() => setFotoTirada(null)}
            />

            <Botao
              texto="Salvar no celular"
              cor="#2E9E5B"
              aoPressionar={guardarFoto}
            />
          </>
        ) : (
          <>
            <Botao
              texto="🔄 Virar"
              cor="#888888"
              aoPressionar={virarCamera}
            />

            <Botao
              texto="📷 Tirar foto"
              aoPressionar={tirarFoto}
              desabilitado={!cameraPronta}
            />
          </>
        )}
      </View>

      <Text style={styles.titulo}>
        Fotos salvas no celular: {fotosSalvas.length}
      </Text>

      <FlatList
        horizontal
        data={fotosSalvas}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={styles.miniatura}
          />
        )}
        style={styles.galeria}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma foto salva ainda.
          </Text>
        }
      />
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

  linhaBotoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 8,
  },

  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    marginHorizontal: 12,
    color: '#333333',
  },

  galeria: {
    flexGrow: 0,
    height: 96,
    marginVertical: 8,
    paddingHorizontal: 8,
  },

  miniatura: {
    width: 80,
    height: 80,
    marginHorizontal: 4,
    borderRadius: 8,
  },

  vazio: {
    marginLeft: 4,
    marginTop: 8,
    color: '#888888',
  },
});