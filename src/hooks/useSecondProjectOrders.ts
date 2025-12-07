import { useState, useCallback } from 'react';
import { assignOrdersSecond, type AutoAssignResponse } from '@/services/secondProjectEdgeFunctions';

interface UseSecondProjectOrdersResult {
  assignmentResult: AutoAssignResponse | null;
  loading: boolean;
  error: Error | null;
  assignOrders: () => Promise<void>;
}

/**
 * Hook to auto-assign pending orders in the second Supabase project
 * Calls the auto-assign-orders edge function
 */
export function useSecondProjectOrders(): UseSecondProjectOrdersResult {
  const [assignmentResult, setAssignmentResult] = useState<AutoAssignResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const assignOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: assignError } = await assignOrdersSecond();
    
    if (assignError) {
      setError(assignError);
      setAssignmentResult(null);
    } else {
      setAssignmentResult(data);
    }
    
    setLoading(false);
  }, []);

  return { assignmentResult, loading, error, assignOrders };
}
