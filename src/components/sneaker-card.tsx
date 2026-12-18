import { type Condition, type Sneaker } from "@/types/sneaker";
import { Image } from "expo-image";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type SneakerCardProps = {
  sneaker: Sneaker;
  onPress?: (id: string) => void;
  style?: StyleProp<ViewStyle>; // lets the parent set the card's with. The card owns its look; the grid owns its layout
};

const CONDITION_LABELS: Record<Condition, string> = {
  deadstock: "DS",
  vnds: "VNDS",
  used: "Worn",
};

export const SneakerCard = ({ sneaker, onPress, style }: SneakerCardProps) => {
  const wearLabel = `${sneaker.wearCount} ${sneaker.wearCount === 1 ? "wear" : "wears"}`;

  return (
    <Pressable
      onPress={() => onPress?.(sneaker.id)}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
        style,
      ]}
      accessibilityRole='button'
      accessibilityLabel={`${sneaker.brand} ${sneaker.model}, ${sneaker.colorway}, ${wearLabel}`}
    >
      <Image
        source={{ uri: sneaker.imageUrl }}
        style={styles.image}
        contentFit='cover'
        transition={200}
      />

      <View style={styles.body}>
        <Text
          style={styles.brand}
          numberOfLines={1}
        >
          {sneaker.brand}
        </Text>
        <Text
          style={styles.model}
          numberOfLines={1}
        >
          {sneaker.model}
        </Text>
        <Text
          style={styles.colorway}
          numberOfLines={1}
        >
          {sneaker.colorway}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.meta}>US {sneaker.size}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {CONDITION_LABELS[sneaker.condition]}
            </Text>
          </View>
        </View>

        <Text style={styles.wears}>{wearLabel}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#18181b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#27272a",
    overflow: "hidden",
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#27272a",
  },
  body: {
    padding: 12,
    gap: 2,
  },
  brand: {
    fontSize: 12,
    fontWeight: "600",
    color: "#a1a1aa",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  model: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f5f5f5",
  },
  colorway: {
    fontSize: 13,
    color: "#a1a1aa",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  meta: {
    fontSize: 12,
    color: "#d4d4d8",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "#27272a",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#f5f5f5",
  },
  wears: {
    marginTop: 4,
    fontSize: 12,
    color: "#71717a",
  },
});
