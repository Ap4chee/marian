import { ApiResponse } from '@/types/api';
import axios from 'axios';
import { useEffect, useState } from 'react';

/**
 * Hook testowy - GET request z body (nietypowe podejście)
 * Niektóre API wymagają body nawet w GET requestach
 */
export function useFetchWithGetBody<T>(url: string, payload: any) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [debugLog, setDebugLog] = useState<string[]>([]);

  const addLog = (message: string) => {
    setDebugLog((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setDebugLog([]);

      try {
        addLog(`🔍 Sending GET with body to: ${url}`);
        addLog(`📦 Payload: ${JSON.stringify(payload)}`);

        const response = await axios.request<ApiResponse<T>>({
          url,
          method: 'GET',
          data: payload, // <- wymuszamy body w GET
          headers: {
            'Content-Type': 'application/json',
            'Accept': '*/*',
            'User-Agent': 'PostmanRuntime/7.49.0',
            'Accept-Encoding': 'gzip, deflate, br',
            'Connection': 'keep-alive',
          },
          timeout: 10000,
          // pozwól zobaczyć odpowiedź 4xx/5xx w body
          validateStatus: (status) => status >= 200 && status < 500,
        });

        addLog(`✅ Status: ${response.status}`);
        addLog(`📊 Response: ${JSON.stringify(response.data).substring(0, 200)}...`);

        // Sprawdź status odpowiedzi API
        if (response.status === 200 && response.data.status === 'ok' && response.data.result) {
          setData(response.data.result);
          addLog('✅ Data parsed successfully');
        } else if (response.data.status === 'error') {
          const errorMsg = response.data.error || 'Błąd API';
          setError(errorMsg);
          addLog(`❌ API Error: ${errorMsg}`);
        } else {
          const errorMsg = `HTTP ${response.status}: ${JSON.stringify(response.data)}`;
          setError(errorMsg);
          addLog(`❌ Unexpected response: ${errorMsg}`);
        }
      } catch (err: any) {
        const errorMsg = err.message || 'Nieznany błąd';
        addLog(`❌ Exception: ${errorMsg}`);
        if (err.response) {
          addLog(`Response status: ${err.response.status}`);
          addLog(`Response data: ${JSON.stringify(err.response.data)}`);
        }
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, JSON.stringify(payload)]);

  return { data, loading, error, debugLog };
}
