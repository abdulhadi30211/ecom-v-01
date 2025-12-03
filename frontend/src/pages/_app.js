import "../styles/globals.css";
import { QueryClient, QueryClientProvider } from "react-query";
import { AuthProvider } from "../components/AuthProvider";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
      </QueryClientProvider>
    </AuthProvider>
  );
}
