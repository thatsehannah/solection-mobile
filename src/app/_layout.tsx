import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style='light' />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0f0f10" },
          headerTintColor: "#f5f5f5",
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#0f0f10" },
        }}
      />
    </>
  );
}

// <StatusBar style='light' /> - makes the clock, signal, and battery icons white
// headerTintColor: color of the title text and back button
// contentStyle: {} - the background behind each screen, prevents white flashes during transitions
