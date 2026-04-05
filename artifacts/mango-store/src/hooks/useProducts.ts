import { useListProducts } from "@workspace/api-client-react";

export function useProducts() {
  const { data, isLoading, error } = useListProducts();
  
  return { 
    data: Array.isArray(data) ? data : [], 
    isLoading, 
    error 
  };
}
