import { Stack } from "expo-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import 'react-native-quick-crypto';

const queryClient=new QueryClient()

export default function RootLayout() {
  return (
      <QueryClientProvider client={queryClient}>
        <Stack />;
      </QueryClientProvider>
)
}
