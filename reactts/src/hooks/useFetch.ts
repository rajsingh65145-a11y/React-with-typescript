import { useState, useEffect } from "react";

// 1. Define the structure of our fetch state
interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// 2. Create a generic custom hook
function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  // 3. Fetch data whenever the URL changes
  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setState({
        data: null,
        loading: true,
        error: null,
      });

      try {
        // Fetch data from the API
        const response = await fetch(url, {
          signal: controller.signal,
        });

        // Check if the response is successful
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        // Convert response into JSON
        const result: T = await response.json();

        // Update state with fetched data
        setState({
          data: result,
          loading: false,
          error: null,
        });
      } catch (err: unknown) {
        // Ignore errors caused by request cancellation
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        // Handle other errors
        setState({
          data: null,
          loading: false,
          error: err instanceof Error ? err.message : "Something went wrong",
        });
      }
    }

    fetchData();

    // Cancel the request if the component unmounts
    // or the URL changes
    return () => {
      controller.abort();
    };
  }, [url]);

  // 4. Return the current state
  return state;
}

export default useFetch;