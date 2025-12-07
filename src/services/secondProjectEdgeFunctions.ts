// Edge functions service for the second Supabase project
const SECOND_PROJECT_URL = import.meta.env.VITE_SUPABASE_URL_SECOND || "https://ykyzviqwscrjjkucorlp.supabase.co";
const SECOND_PROJECT_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY_SECOND || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlreXp2aXF3c2NyamprdWNvcmxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NzA1NjcsImV4cCI6MjA3OTI0NjU2N30.sXpyumNFfZ_bqqZt28LOQQjDM040y7R-9-jIXy_KIps";

export interface Product {
  id: string;
  name: string;
  price?: number;
  description?: string;
  [key: string]: unknown;
}

export interface AutoAssignResponse {
  success: boolean;
  message: string;
  assignedOrders?: number;
  [key: string]: unknown;
}

/**
 * Fetch order details from the second Supabase project
 * POST request to: /functions/v1/get-order
 */
export async function getOrderSecond(orderId: string, adminMode = true, storeId?: string): Promise<{ data: Product | null; error: Error | null }> {
  try {
    const url = `${SECOND_PROJECT_URL}/functions/v1/get-order`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SECOND_PROJECT_KEY}`,
        ...(storeId && { 'x-store-id': storeId }),
      },
      body: JSON.stringify({ orderId, adminMode }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to fetch products: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('✅ Second project order fetched:', data);
    return { data: data as Product, error: null };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('❌ Error fetching order from second project:', err);
    return { data: null, error: err };
  }
}

/**
 * Backward compatibility: getProductsSecond now calls getOrderSecond
 */
export async function getProductsSecond(): Promise<{ data: Product | null; error: Error | null }> {
  return getOrderSecond('');
}

/**
 * Auto-assign pending orders in the second Supabase project
 * POST request to: /functions/v1/auto-assign-orders
 * No parameters required
 */
export async function assignOrdersSecond(): Promise<{ data: AutoAssignResponse | null; error: Error | null }> {
  try {
    const url = `${SECOND_PROJECT_URL}/functions/v1/auto-assign-orders`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SECOND_PROJECT_KEY}`,
      },
      body: JSON.stringify({ ok: true }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to assign orders: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('✅ Orders auto-assigned in second project:', data);
    return { data: data as AutoAssignResponse, error: null };
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('❌ Error assigning orders in second project:', err);
    return { data: null, error: err };
  }
}
