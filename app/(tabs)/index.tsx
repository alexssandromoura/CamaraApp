import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import api from "../../services/api";

interface Deputado {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
}

export default function HomeScreen() {
  const [deputados, setDeputados] = useState<Deputado[]>([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarDeputados();
  }, []);

  async function carregarDeputados() {
    try {
      const response = await api.get("/deputados");
      setDeputados(response.data.dados);
    } catch (error) {
      console.error("Erro ao carregar deputados:", error);
    }
  }

  const filtrados = deputados.filter((d) => {
    const termo = busca.trim().toLowerCase();

    if (!termo) return true;

    // Pesquisa por UF quando o usuário digita exatamente 2 letras
    if (termo.length === 2) {
      return d.siglaUf.toLowerCase() === termo;
    }

    // Pesquisa por nome
    return d.nome.toLowerCase().includes(termo);
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Consulta de Parlamentares
      </Text>

      <TextInput
        placeholder="Digite um nome ou UF (RN, SP, RJ...)"
        value={busca}
        onChangeText={setBusca}
        style={styles.input}
      />

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(`/detalhes?id=${item.id}`)
            }
          >
            <Image
              source={{ uri: item.urlFoto }}
              style={styles.foto}
            />

            <View style={styles.info}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text>
                Partido: {item.siglaPartido}
              </Text>

              <Text>
                Estado: {item.siglaUf}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  card: {
    flexDirection: "row",
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#f8f8f8",
  },

  foto: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  info: {
    marginLeft: 12,
    justifyContent: "center",
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
});