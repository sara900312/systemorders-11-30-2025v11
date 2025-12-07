import { useState, useCallback } from 'react';
import { getOrderSecond, type Product } from '@/services/secondProjectEdgeFunctions';

interface UseSecondProjectProductsResult {
  products: Product | null;
  loading: boolean;
  error: Error | null;
  fetchProducts: (orderId: string, adminMode?: boolean, storeId?: string) => Promise<void>;
}

/**
 * Hook to fetch order from the second Supabase project
 * Calls the get-order edge function
 * (renamed from useSecondProjectProducts for backward compatibility)
 */
export function useSecondProjectProducts(): UseSecondProjectProductsResult {
  const [products, setProducts] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchProducts = useCallback(async (orderId: string, adminMode = true, storeId?: string) => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await getOrderSecond(orderId, adminMode, storeId);

    if (fetchError) {
      setError(fetchError);
      setProducts(null);
    } else {
      setProducts(data);
    }

    setLoading(false);
  }, []);

  return { products, loading, error, fetchProducts };
}
