import { useListReviews } from "@workspace/api-client-react";

export function useReviews() {
  const { data, isLoading, error } = useListReviews();
  
  return { 
    data: Array.isArray(data) ? data : [], 
    isLoading, 
    error 
  };
}
