import { useQuery, useMutation, useQueryClient } from "react-query";
import api from "../utils/api";

export function useCart() {
  const queryClient = useQueryClient();

  const cartQuery = useQuery("cart", async () => {
    const { data } = await api.get("/cart");
    return data;
  });

  const addItemMutation = useMutation(
    (item) => api.post("/cart/add", item),
    {
      onSuccess: () => queryClient.invalidateQueries("cart"),
    }
  );

  const updateItemMutation = useMutation(
    (item) => api.put("/cart/update", item),
    {
      onSuccess: () => queryClient.invalidateQueries("cart"),
    }
  );

  const removeItemMutation = useMutation(
    (productId) => api.delete(`/cart/remove/${productId}`),
    {
      onSuccess: () => queryClient.invalidateQueries("cart"),
    }
  );

  const clearCartMutation = useMutation(() => api.delete("/cart/clear"), {
    onSuccess: () => queryClient.invalidateQueries("cart"),
  });

  return {
    cart: cartQuery.data,
    isLoading: cartQuery.isLoading,
    addItem: addItemMutation.mutate,
    updateItem: updateItemMutation.mutate,
    removeItem: removeItemMutation.mutate,
    clearCart: clearCartMutation.mutate,
  };
}
