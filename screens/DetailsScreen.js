import React from "react";
import { View, Text, Image } from "react-native";
import Swiper from "react-native-swiper";
import { styles } from "../styles/styles";

export default function DetailsScreen({ route }) {
  const { car } = route.params;

  return (
    <View style={styles.detailsContainer}>
      <Swiper style={styles.swiper} showsPagination={true} autoplay={true} autoplayTimeout={3}>
        {car.images.map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.detailsImage} />
        ))}
      </Swiper>

      <Text style={styles.detailsTitle}>{car.model}</Text>

      <Text style={styles.detailsSectionTitle}>Interior</Text>
      <Text style={styles.detailsText}>{car.description.interior}</Text>

      <Text style={styles.detailsSectionTitle}>Motor</Text>
      <Text style={styles.detailsText}>{car.description.motor}</Text>

      <Text style={styles.detailsSectionTitle}>Especificações</Text>
      <Text style={styles.detailsText}>{car.description.specs}</Text>
    </View>
  );
}
