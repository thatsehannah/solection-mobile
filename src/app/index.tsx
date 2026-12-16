import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Solection" }} />
      <Text style={styles.title}>Solection</Text>
      <Text style={styles.subtitle}>Your style, curated.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0f0f10",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: "#f5f5f5",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#a1a1aa",
  },
});
