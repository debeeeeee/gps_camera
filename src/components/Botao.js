import { Pressable, StyleSheet, Text } from 'react-native';

export default function Botao({
  texto,
  aoPressionar,
  cor = '#1E6FD9',
  desabilitado = false,
}) {
  return (
    <Pressable
      style={[
        styles.botao,
        { backgroundColor: cor },
        desabilitado && styles.desabilitado,
      ]}
      onPress={aoPressionar}
      disabled={desabilitado}
    >
      <Text style={styles.texto}>
        {texto}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    alignItems: 'center',
    margin: 4,
  },

  desabilitado: {
    opacity: 0.4,
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});