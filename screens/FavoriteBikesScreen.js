import React, { useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import Swiper from "react-native-swiper";
import { BIKE_DATA } from "../data/bikes"; // 🔹 Base de dados das motos
import { styles } from "../styles/styles";

export default function FavoriteBikesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem("favBikes"); // 🔹 chave diferente para motos
      if (data) setFavorites(JSON.parse(data));
    } catch (e) {
      console.log(e);
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      loadFavorites();
    }, [])
  );

  const favBikes = BIKE_DATA.filter(b => favorites.includes(b.id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Motos Favoritas</Text>

      <FlatList
        data={favBikes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardShadow}
            onPress={() =>
              navigation.navigate("Home", {
                screen: "BikeDetails", // 🔹 Criar a tela de detalhes da moto
                params: { bike: item },
              })
            }
          >
            <Swiper
              style={styles.swiper}
              showsPagination={true}
              autoplay={true}
              autoplayTimeout={3}
            >
              {item.images.map((img, index) => (
                <Image
                  key={index}
                  source={{ uri: img }}
                  style={styles.cardImage}
                />
              ))}
            </Swiper>

            <View style={styles.cardContent}>
              <Text style={styles.model}>{item.model}</Text>
              <Text style={styles.specs}>
                {item.color} • {item.hp} hp • {item.topSpeed} km/h
              </Text>
              <Text style={{ color: "gold", marginTop: 5 }}>★ Favorito</Text>

              <Text style={[styles.detailsText, { marginTop: 5 }]}>
                <Text style={{ fontWeight: "bold" }}>Motor: </Text>
                {item.description.motor}
              </Text>
              <Text style={styles.detailsText}>
                <Text style={{ fontWeight: "bold" }}>Suspensão: </Text>
                {item.description.suspensao}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
