import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Swiper from "react-native-swiper";
import { BIKE_DATA } from "../data/bikes";
import { styles } from "../styles/styles";

export default function HomeBikesScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    try {
      const data = await AsyncStorage.getItem("favBikes");
      if (data) setFavorites(JSON.parse(data));
    } catch (e) {
      console.log(e);
    }
  }

  async function toggleFavorite(id) {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(f => f !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    await AsyncStorage.setItem("favBikes", JSON.stringify(updated));
  }

  function filterBikes() {
    if (!query) return BIKE_DATA;
    const lower = query.toLowerCase();
    return BIKE_DATA.filter(b => b.model.toLowerCase().includes(lower));
  }

  return (
    <View style={[styles.container, { flex: 1 }]}>
      <Text style={styles.title}>Motos Esportivas</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar modelo"
        placeholderTextColor="#aaa"
        style={styles.input}
      />

      <FlatList
        data={filterBikes()}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardShadow}
            onPress={() => navigation.navigate("BikeDetails", { bike: item })}
          >
            {/* Carrossel de imagens */}
            <Swiper
              style={{ height: 200, marginBottom: 10 }}
              showsPagination={true}A
              autoplay={true}
              autoplayTimeout={3}
            >
              {item.images.map((img, index) => (
                <Image
                  key={index}
                  source={{ uri: img }}
                  style={{ width: "100%", height: 200, borderRadius: 8 }}
                  resizeMode="cover"
                />
              ))}
            </Swiper>

            {/* Conteúdo do card */}
            <View style={styles.cardContent}>
              <Text style={styles.model}>{item.model}</Text>
              <Text style={styles.specs}>
                {item.color} • {item.hp} hp • {item.topSpeed} km/h
              </Text>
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
