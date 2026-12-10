import { Directory, File, Paths } from 'expo-file-system';

function pastaDeFotos() {
  return new Directory(Paths.document, 'fotos');
}

export async function salvarFoto(uriTemporaria) {
  const pasta = pastaDeFotos();

  pasta.create({ idempotent: true });

  const origem = new File(uriTemporaria);
  const destino = new File(pasta, `foto-${Date.now()}.jpg`);

  await origem.copy(destino);

  return destino.uri;
}

export function listarFotos() {
  const pasta = pastaDeFotos();

  if (!pasta.exists) {
    return [];
  }

  return pasta
    .list()
    .filter((item) => item instanceof File)
    .map((arquivo) => arquivo.uri)
    .sort()
    .reverse();
}