import { AppProvider } from "@/context/AppProvider";
import { StripeProvider } from "@stripe/stripe-react-native";
import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <StripeProvider
      publishableKey="pk_test_51RoQTzKCEzpZmwdBn4jFnJTL1bIWRUwWQTb2B3MDj9yEvjADOwnuEDFfZahYPPRG79uIJ9Ke5MAfFil35klVt7zT00NIRnrm7D"
    >
      <AppProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="auth" />
          <Stack.Screen name="restaurant" />
          <Stack.Screen name="OrderSuccess" />
        </Stack>
      </AppProvider>
    </StripeProvider>
  );
}
