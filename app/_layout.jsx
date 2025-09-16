import { Stack, Link} from "expo-router"
import { StatusBar } from "expo-status-bar"
import { GoalsProvider } from "../contexts/GoalsContext"

export default function RootLayout() {
  return (
    <GoalsProvider>
   <Stack>
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="signup" options={{ headerShown: false }} />
   </Stack>
   </GoalsProvider>
  )
}