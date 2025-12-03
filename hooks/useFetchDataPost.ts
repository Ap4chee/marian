import { ApiResponse } from "@/types/api";
import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

type ExtraHeaders = Record<string, string> | undefined;

/**
 * Hook GET który potrafi:
 * - wysłać zwykły GET z query params (params)
 * - lub wysłać GET z JSON body (body) używając axios.request({ method: 'GET', data: body })
 *
 * @param url - endpoint
 * @param params - query params (np. { page: 1 })
 * @param body - jeśli podane, zostanie wysłane jako JSON body (użyteczne jeśli serwer wymaga body w GET)
 * @param extraHeaders - dodatkowe/overriding nagłówki
 */
export function useFetchDataGet<T = any>(
  url: string,
  params?: Record<string, any>,
  body?: Record<string, any> | null,
  extraHeaders?: ExtraHeaders,
  timeout = 10000
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [rawResponse, setRawResponse] = useState<any>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    // anuluj poprzedni request
    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    const signal = controllerRef.current.signal;

    const defaultHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "*/*",
      "User-Agent": "PostmanRuntime/7.49.0",
      "Accept-Encoding": "gzip, deflate, br",
      Connection: "keep-alive",
    };

    const headers = { ...defaultHeaders, ...(extraHeaders || {}) };

    try {
      console.log("Fetching:", url, { params, body, headers });

      // jeśli podano body -> wymuś axios.request z method GET i data
      let response;
      if (body != null) {
        response = await axios.request<ApiResponse<T>>({
          url,
          method: "GET",
          data: body,
          headers,
          timeout,
          signal,
          validateStatus: (status) => status >= 200 && status < 500,
        });
      } else {
        // zwykły GET z query params
        response = await axios.get<ApiResponse<T>>(url, {
          params,
          headers,
          timeout,
          signal,
          validateStatus: (status) => status >= 200 && status < 500,
        });
      }

      setRawResponse({
        status: response.status,
        headers: response.headers,
        data: response.data,
      });

      console.log("Response:", response.status, response.data);

      // obsługa standardowego shape { status: 'ok'|'error', result?, error? }
      if (response.data && (response.data as any).status) {
        if ((response.data as any).status === "ok" && (response.data as any).result !== undefined) {
          setData((response.data as any).result as T);
        } else if ((response.data as any).status === "error") {
          setError((response.data as any).error || (response.data as any).message || `Błąd API (status=${response.status})`);
        } else {
          setError("Nieprawidłowa odpowiedź z API");
        }
      } else {
        // fallback: ustaw całe body jako dane jeśli status 2xx
        if (response.status >= 200 && response.status < 300) {
          setData(response.data as unknown as T);
        } else {
          setError((response.data as any)?.message || "Błąd serwera");
        }
      }
    } catch (err) {
      if ((err as any)?.name === "CanceledError" || (err as any)?.message === "canceled") {
        console.log("Request cancelled");
      } else if (axios.isAxiosError(err)) {
        const axiosErr = err as AxiosError;
        console.error("Axios error:", {
          status: axiosErr.response?.status,
          data: axiosErr.response?.data,
          message: axiosErr.message,
        });

        const serverMessage =
          (axiosErr.response?.data as any)?.error ||
          (axiosErr.response?.data as any)?.message ||
          axiosErr.message;

        setError(serverMessage || "Błąd sieciowy");
        setRawResponse({
          status: axiosErr.response?.status,
          headers: axiosErr.response?.headers,
          data: axiosErr.response?.data,
        });
      } else {
        console.error("Unknown error:", err);
        setError("Nieznany błąd");
      }
    } finally {
      setLoading(false);
    }
  }, [url, JSON.stringify(params), JSON.stringify(body), JSON.stringify(extraHeaders), timeout]);

  useEffect(() => {
    fetchData();
    return () => controllerRef.current?.abort();
  }, [fetchData]);

  const refetch = useCallback(() => fetchData(), [fetchData]);

  return { data, loading, error, refetch, rawResponse };
}
