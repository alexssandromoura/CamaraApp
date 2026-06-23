import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text } from "react-native";
import api from "../../services/api";

export default function Detalhes() {
  const { id } = useLocalSearchParams();

  const [deputado, setDeputado] = useState<any>(null);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    const response = await api.get(`/deputados/${id}`);
    setDeputado(response.data.dados);
  }

  if (!deputado) {
    return <Text>Carregando...</Text>;
  }

  return (
    <ScrollView style={{ padding: 20 }}>
      <Image
        source={{ uri: deputado.ultimoStatus.urlFoto }}
        style={{ width: 150, height: 150 }}
      />

      <Text>Nome Civil: {deputado.nomeCivil}</Text>
      <Text>Email: {deputado.ultimoStatus.email}</Text>
      <Text>Partido: {deputado.ultimoStatus.siglaPartido}</Text>
      <Text>UF: {deputado.ultimoStatus.siglaUf}</Text>
      <Text>Nascimento: {deputado.dataNascimento}</Text>
      <Text>Escolaridade: {deputado.escolaridade}</Text>
    </ScrollView>
  );
}