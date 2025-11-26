import { useState, useEffect } from "react";
import { sleep } from "../utils/helpers";

function useApi(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function run() {
      setLoading(true);
      try {
        await sleep(300);
        const result = await fetchFn();
        if (active) setData(result);
      } finally {
        if (active) setLoading(false);
      }
    }
    run();
    return () => {
      active = false;
    };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading };
}

export default useApi;
