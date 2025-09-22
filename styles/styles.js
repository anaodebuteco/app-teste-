import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 10 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 15 },
  input: { backgroundColor: "#222", color: "#fff", padding: 12, borderRadius: 10, marginBottom: 15 },
  
  cardShadow: {
    backgroundColor: "#1c1c1c",
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8, // para Android
    overflow: "hidden"
  },
  cardImage: { width: "100%", height: 180, borderTopLeftRadius: 15, borderTopRightRadius: 15 },
  swiper: { height: 180 },
  cardContent: { padding: 12 },
  model: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  specs: { color: "#aaa", marginVertical: 5 },
  detailsContainer: { flex: 1, backgroundColor: "#111", padding: 20 },
  detailsImage: { width: "100%", height: 220, borderRadius: 15, marginBottom: 20 },
  detailsTitle: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  detailsText: { color: "#ddd", marginBottom: 5 },
  detailsSectionTitle: { color: "#fff", fontSize: 20, fontWeight: "bold", marginTop: 15, marginBottom: 5 }
});
