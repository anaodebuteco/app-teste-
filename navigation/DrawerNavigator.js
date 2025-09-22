import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailsScreen from "../screens/DetailsScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeBikesScreen from "../screens/HomeBikesScreen";
import FavoriteBikesScreen from "../screens/FavoriteBikesScreen";
import BikeDetailsScreen from "../screens/BikeDetailsScreen";
import AboutScreen from "../screens/AboutScreen";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// Stack Carros
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: "Carros" }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Detalhes do Carro" }} />
    </Stack.Navigator>
  );
}

// Stack Motos
function BikeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeBikes" component={HomeBikesScreen} options={{ title: "Motos" }} />
      <Stack.Screen name="BikeDetails" component={BikeDetailsScreen} options={{ title: "Detalhes da Moto" }} />
      <Stack.Screen name="FavoriteBikes" component={FavoriteBikesScreen} options={{ title: "Motos Favoritas" }} />
    </Stack.Navigator>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen
        name="Home"
        component={HomeStack}
        options={{
          title: "Carros",
          drawerIcon: ({ color, size }) => <MaterialIcons name="directions-car" color={color} size={size} />
        }}
      />
      <Drawer.Screen
        name="Favoritos"
        component={FavoritesScreen}
        options={{
          title: "Favoritos Carros",
          drawerIcon: ({ color, size }) => <FontAwesome5 name="star" color={color} size={size} />
        }}
      />
      <Drawer.Screen
        name="Motos"
        component={BikeStack}
        options={{
          title: "Motos",
          drawerIcon: ({ color, size }) => <MaterialIcons name="two-wheeler" color={color} size={size} />
        }}
      />
      <Drawer.Screen
        name="Sobre"
        component={AboutScreen}
        options={{
          drawerIcon: ({ color, size }) => <MaterialIcons name="info" color={color} size={size} />
        }}
      />
    </Drawer.Navigator>
  );
}
