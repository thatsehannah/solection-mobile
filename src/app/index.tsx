import { SneakerCard } from "@/components/sneaker-card";
import { MOCK_SNEAKERS } from "@/data/mock-sneakers";
import { Stack } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const SCREEN_PADDING = 16;
const GRID_GAP = 12;
const COLUMNS = 2;

export default function ClosetScreen() {
  const { width } = useWindowDimensions();
  const cardWidth =
    (width - SCREEN_PADDING * 2 - GRID_GAP * (COLUMNS - 1)) / COLUMNS;

  const totalWears = MOCK_SNEAKERS.reduce(
    (sum, sneaker) => sum + sneaker.wearCount,
    0,
  );

  const handlePress = (id: string) => {
    console.log("Pressed sneaker", id);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Stack.Screen options={{ title: "Closet" }} />

      <View style={styles.summary}>
        <Text style={styles.count}>{MOCK_SNEAKERS.length} pairs</Text>
        <Text style={styles.subcount}>{totalWears} total wears</Text>
      </View>

      <View style={styles.grid}>
        {MOCK_SNEAKERS.map((sneaker) => (
          <SneakerCard
            key={sneaker.id}
            sneaker={sneaker}
            onPress={handlePress}
            style={{ width: cardWidth }}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0f0f10",
  },
  content: {
    padding: SCREEN_PADDING,
    paddingBottom: 48,
  },
  summary: {
    marginBottom: 16,
  },
  count: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: "#f5f5f5",
  },
  subcount: {
    marginTop: 2,
    fontSize: 14,
    color: "#a1a1aa",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GRID_GAP,
  },
});
