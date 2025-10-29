import { ApiResponse } from '@/types/api';
import axios, { AxiosError } from 'axios';
import { useEffect, useState } from 'react';

/**
 * Hook do pobierania danych z API za pomocą Axios
 * Obsługuje API które zwraca strukturę: { status: "ok", result: {...} }
 * @param url - Adres URL API, z którego mają być pobierane dane
 * @returns Obiekt zawierający data, loading i error
 */
export function useFetchData<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get<ApiResponse<T>>(url);
        
        // Sprawdź status odpowiedzi API
        if (response.data.status === 'ok' && response.data.result) {
          setData(response.data.result);
        } else if (response.data.status === 'error') {
          setError(response.data.error || 'Błąd API');
        } else {
          setError('Nieprawidłowa odpowiedź z API');
        }
      } catch (err) {
        if (axios.isAxiosError(err)) {
          const axiosError = err as AxiosError;
          const errorMessage = 
            (axiosError.response?.data as any)?.error ||
            (axiosError.response?.data as any)?.message ||
            axiosError.message ||
            'Wystąpił błąd podczas pobierania danych';
          setError(errorMessage);
        } else {
          setError('Nieznany błąd');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}
