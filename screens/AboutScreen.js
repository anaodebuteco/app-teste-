import React from "react";
import { View, Text, ScrollView } from "react-native";
import { styles } from "../styles/styles";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.title}>Sobre o App</Text>

      <Text style={styles.detailsText}>
        Este aplicativo foi desenvolvido em <Text style={{ fontWeight: "bold" }}>React Native</Text> com <Text style={{ fontWeight: "bold" }}>Expo</Text>.
      </Text>

      <Text style={styles.detailsText}>
        Ele apresenta alguns dos <Text style={{ fontWeight: "bold" }}>carros esportivos e motos mais icônicos do mundo</Text>, permitindo que você:
      </Text>

      <Text style={styles.detailsText}>• Explore um <Text style={{ fontStyle: "italic" }}>carrossel de imagens</Text> de cada veículo.</Text>
      <Text style={styles.detailsText}>• Veja detalhes completos do <Text style={{ fontStyle: "italic" }}>interior</Text>.</Text>
      <Text style={styles.detailsText}>• Conheça as especificações do <Text style={{ fontStyle: "italic" }}>motor</Text> e desempenho.</Text>
      <Text style={styles.detailsText}>• Salve seus <Text style={{ fontStyle: "italic" }}>carros favoritos</Text> para acessar rapidamente.</Text>

      <Text style={styles.detailsText}>
        Uma experiência interativa para amantes de carros, com design moderno e intuitivo.
      </Text>
    </ScrollView>
  );
}
