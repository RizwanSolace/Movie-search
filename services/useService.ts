import React from 'react'

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch: boolean = true) => {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);

  const fetchData = React.useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchFunction();
      setData(result);
      return result;
    } catch (err) {
      setError(err as Error);
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

 const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };
  React.useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [autoFetch, fetchData]);

  return { data, loading, error, fetchData };
};

export default useFetch;
