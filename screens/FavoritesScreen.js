import React, { useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from '@react-navigation/native';
import Swiper from "react-native-swiper";
import { CAR_DATA } from "../data/cars";
import { styles } from "../styles/styles";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem("favCars");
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

  const favCars = CAR_DATA.filter(c => favorites.includes(c.id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Favoritos</Text>

      <FlatList
        data={favCars}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
         <TouchableOpacity
  style={styles.cardShadow}
  onPress={() => navigation.navigate("Home", {
    screen: "Details",
    params: { car: item }
  })}
>

            <Swiper style={styles.swiper} showsPagination={true} autoplay={true} autoplayTimeout={3}>
              {item.images.map((img, index) => (
                <Image key={index} source={{ uri: img }} style={styles.cardImage} />
              ))}
            </Swiper>

            <View style={styles.cardContent}>
              <Text style={styles.model}>{item.model}</Text>
              <Text style={styles.specs}>{item.color} • {item.hp} hp • {item.topSpeed} km/h</Text>
              <Text style={{ color: "gold", marginTop: 5 }}>★ Favorito</Text>

              <Text style={[styles.detailsText, { marginTop: 5 }]}>
                <Text style={{ fontWeight: "bold" }}>Interior: </Text>{item.description.interior}
              </Text>
              <Text style={styles.detailsText}>
                <Text style={{ fontWeight: "bold" }}>Motor: </Text>{item.description.motor}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
