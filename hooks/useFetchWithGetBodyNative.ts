import { useEffect, useState } from 'react';

/**
 * Hook testowy - GET request z body używając natywnego fetch
 * Testuje czy fetch pozwala na body w GET requestach
 */
export function useFetchWithGetBodyNative<T>(url: string, payload: any) {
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
        addLog(`🔍 [FETCH] Sending GET with body to: ${url}`);
        addLog(`📦 [FETCH] Payload: ${JSON.stringify(payload)}`);

        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept': '*/*',
          },
          body: JSON.stringify(payload), // <- wymuszamy body w GET
        });

        addLog(`✅ [FETCH] Status: ${res.status} ${res.statusText}`);
        addLog(`📋 [FETCH] Headers: ${JSON.stringify(Object.fromEntries(res.headers))}`);

        const text = await res.text();
        addLog(`📄 [FETCH] Response text (first 200 chars): ${text.substring(0, 200)}...`);

        // spróbuj parsować JSON jeśli to JSON
        let parsedData;
        try {
          parsedData = JSON.parse(text);
          addLog(`✅ [FETCH] JSON parsed successfully`);
        } catch (e) {
          parsedData = text;
          addLog(`⚠️ [FETCH] Not JSON, using raw text`);
        }

        // Sprawdź status odpowiedzi
        if (res.status >= 200 && res.status < 300) {
          if (typeof parsedData === 'object' && parsedData.status === 'ok' && parsedData.result) {
            setData(parsedData.result);
            addLog(`✅ [FETCH] Data extracted from result`);
          } else if (typeof parsedData === 'object' && parsedData.status === 'error') {
            const errorMsg = parsedData.error || 'Błąd API';
            setError(errorMsg);
            addLog(`❌ [FETCH] API Error: ${errorMsg}`);
          } else {
            // Zwróć całą odpowiedź jeśli nie ma wrappera
            setData(parsedData as T);
            addLog(`✅ [FETCH] Using full response as data`);
          }
        } else {
          const errorMsg = `HTTP ${res.status}: ${typeof parsedData === 'string' ? parsedData : JSON.stringify(parsedData)}`;
          setError(errorMsg);
          addLog(`❌ [FETCH] HTTP Error: ${errorMsg}`);
        }
      } catch (err: any) {
        const errorMsg = err.message || 'Nieznany błąd';
        addLog(`❌ [FETCH] Exception: ${errorMsg}`);
        addLog(`❌ [FETCH] Error type: ${err.name}`);
        if (err.stack) {
          addLog(`📚 [FETCH] Stack: ${err.stack.substring(0, 100)}...`);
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
