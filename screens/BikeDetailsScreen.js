import React from "react";
import { View, Text, Image } from "react-native";
import Swiper from "react-native-swiper";
import { styles } from "../styles/styles";

export default function BikeDetailsScreen({ route }) {
  const { bike } = route.params;

  return (
    <View style={styles.detailsContainer}>
      <Swiper
        style={styles.swiper}
        showsPagination={true}
        autoplay={true}
        autoplayTimeout={3}
      >
        {bike.images.map((img, index) => (
          <Image
            key={index}
            source={{ uri: img }}
            style={styles.detailsImage}
          />
        ))}
      </Swiper>

      <Text style={styles.detailsTitle}>{bike.model}</Text>

      <Text style={styles.detailsSectionTitle}>Motor</Text>
      <Text style={styles.detailsText}>{bike.description.motor}</Text>

      <Text style={styles.detailsSectionTitle}>Suspensão</Text>
      <Text style={styles.detailsText}>{bike.description.suspensao}</Text>

      <Text style={styles.detailsSectionTitle}>Especificações</Text>
      <Text style={styles.detailsText}>
        {bike.color} • {bike.hp} hp • {bike.topSpeed} km/h
      </Text>
    </View>
  );
}
