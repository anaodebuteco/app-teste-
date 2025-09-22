import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Swiper from "react-native-swiper";
import { CAR_DATA } from "../data/cars";
import { styles } from "../styles/styles";

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => { loadFavorites(); }, []);

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem("favCars");
      if (data) setFavorites(JSON.parse(data));
    } catch (e) {}
  }

  async function toggleFavorite(id) {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(f => f !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    await AsyncStorage.setItem("favCars", JSON.stringify(updated));
  }

  function filterCars() {
    const lower = query.toLowerCase();
    return CAR_DATA.filter(
      c => c.model.toLowerCase().includes(lower) || c.brand.toLowerCase().includes(lower)
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carros Esportivos</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar modelo ou marca"
        placeholderTextColor="#aaa"
        style={styles.input}
      />

      <FlatList
        data={filterCars()}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.cardShadow} 
            onPress={() => navigation.navigate("Details", { car: item })}
          >
            {/* Carrossel de imagens */}
            <Swiper style={styles.swiper} showsPagination={true} autoplay={true} autoplayTimeout={3}>
              {item.images.map((img, index) => (
                <Image key={index} source={{ uri: img }} style={styles.cardImage} />
              ))}
            </Swiper>

            {/* Conteúdo do card */}
            <View style={styles.cardContent}>
              <Text style={styles.model}>{item.model}</Text>
              <Text style={styles.specs}>{item.color} • {item.hp} hp • {item.topSpeed} km/h</Text>
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                <Text style={{ color: favorites.includes(item.id) ? "gold" : "#fff" }}>
                  {favorites.includes(item.id) ? "★ Favorito" : "☆ Favorito"}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
