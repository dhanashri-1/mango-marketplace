import { useListOrders } from "@workspace/api-client-react";

export function useOrders() {
  const { data, isLoading, error } = useListOrders();
  
  return { 
    data: Array.isArray(data) ? data : [], 
    isLoading, 
    error 
  };
}
