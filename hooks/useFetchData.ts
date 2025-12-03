import { ApiResponse } from '@/types/api';
import { useEffect, useState } from 'react';

interface UseFetchDataOptions {
  body?: any;
  headers?: Record<string, string>;
}

/**
 * Hook do pobierania danych z API za pomocą Axios
 * Obsługuje API które zwraca strukturę: { status: "ok", result: {...} }
 * @param url - Adres URL API, z którego mają być pobierane dane (null aby nie wykonywać zapytania)
 * @param options - Opcjonalne body i headers dla zapytania
 * @returns Obiekt zawierający data, loading i error
 */
export function useFetchData<T>(url: string | null, options?: UseFetchDataOptions) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Określ metodę w zależności od tego czy mamy body
        const method = options?.body ? 'POST' : 'GET';
        
        const fetchConfig: RequestInit = {
          method: method,
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
        };

        // Dla POST dodaj body
        if (options?.body) {
          fetchConfig.body = JSON.stringify(options.body);
        }

        console.log('Request:', method, url);
        const response = await fetch(url, fetchConfig);
        
        // Sprawdź status HTTP
        if (!response.ok) {
          setError(`HTTP Error: ${response.status} ${response.statusText}`);
          return;
        }

        // Pobierz tekst odpowiedzi
        const responseText = await response.text();
        console.log('Raw response:', responseText.substring(0, 200)); // Log pierwszych 200 znaków
        
        // Spróbuj sparsować JSON
        let responseData: ApiResponse<T>;
        try {
          responseData = JSON.parse(responseText);
        } catch (parseError) {
          setError(`JSON Parse Error. Response: ${responseText.substring(0, 100)}`);
          return;
        }
        
        // Sprawdź status odpowiedzi API
        if (responseData.status === 'ok' && responseData.result) {
          setData(responseData.result);
        } else if (responseData.status === 'error') {
          setError(responseData.error || 'Błąd API');
        } else {
          setError('Nieprawidłowa odpowiedź z API');
        }
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message || 'Wystąpił błąd podczas pobierania danych');
        } else {
          setError('Nieznany błąd');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, JSON.stringify(options)]);

  return { data, loading, error };
}
