import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function App() {
  const epis = [
    {
      id: 1,
      nome: "Capacete",
      descricao:
        "Capacete de proteção para trabalhos industriais e construção civil.",
      imagem:
        "https://img.freepik.com/fotos-gratis/amarela-de-plastico-rigido-capacete-da-construcao-no-fundo-branco_1232-3121.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      id: 2,
      nome: "Luvas de Proteção",
      descricao:
        "Luvas resistentes para proteção das mãos contra cortes e materiais abrasivos.",
      imagem:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcDkOJ0d6TP0YZtmMGH2-yBvOdit0VlZe62g&s",
    },
    {
      id: 3,
      nome: "Protetor Auricular",
      descricao:
        "Equipamento utilizado para reduzir ruídos em ambientes industriais.",
      imagem:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQpvj4KOoYvq5wlSUe5l9lMWlGSnbSt28z0g&s",
    },
    {
      id: 4,
      nome: "Botas de Segurança",
      descricao:
        "Botas com biqueira reforçada para proteção dos pés em áreas de risco.",
      imagem:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF2Ak7gXaDBmc70H5QsXCvjDRiAKbL02IjGA&s",
    },
    {
      id: 5,
      nome: "Óculos de Proteção",
      descricao:
        "Óculos de segurança para proteção contra partículas e respingos.",
      imagem:
        "https://img.freepik.com/vetores-gratis/oculos-de-laboratorio-de-plastico-transparente-com-auriculares-azuis-isolados-no-branco_1284-43407.jpg?semt=ais_hybrid&w=740&q=80",
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="dark" />

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://logodownload.org/wp-content/uploads/2019/08/senai-logo-1.png",
          }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Título */}
      <Text style={styles.titulo}>Catálogo de EPIs Disponíveis</Text>

      {/* Lista */}
      <View style={styles.lista}>
        {epis.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
              resizeMode="contain"
            />

            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>

              <Text style={styles.descricao}>
                {item.descricao}
              </Text>
            </View>

            <Text style={styles.seta}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f3f3f3",
    paddingBottom: 20,
  },

  header: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginBottom: 15,
  },

  logo: {
    width: 120,
    height: 40,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111",
    marginBottom: 15,
  },

  lista: {
    alignItems: "center",
  },

  card: {
    width: "88%",
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,

    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },

  imagem: {
    width: 70,
    height: 70,
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 4,
  },

  descricao: {
    fontSize: 14,
    color: "#333",
  },

  seta: {
    fontSize: 35,
    color: "#999",
    marginLeft: 8,
  },
});