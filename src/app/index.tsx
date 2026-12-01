import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.label}>Spent this month</Text>
        <Text style={styles.amount}>$1,240.50</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    backgroundColor: "#F4F6FA",
  },
  card: { backgroundColor: "#1E3A8A", borderRadius: 18, padding: 16, gap: 4 },
  label: { color: "#FFFFFF", opacity: 0.85, fontSize: 13 },
  amount: { color: "#FFFFFF", fontSize: 32, fontWeight: "700" },
});
