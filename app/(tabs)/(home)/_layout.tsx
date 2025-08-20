import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="PayBills" options={{ headerShown: false }} />
      <Stack.Screen name="PayBillConfirm" options={{ headerShown: false }} />
      <Stack.Screen name="congratsbill" options={{ headerShown: false }} />
      <Stack.Screen name="TransferMoney" options={{ headerShown: false }} />
      <Stack.Screen name="TransferConfirmationScreen" options={{ headerShown: false }} />
      <Stack.Screen name="TransferSure" options={{ headerShown: false }} />

    </Stack>
  );
}