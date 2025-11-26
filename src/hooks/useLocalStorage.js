import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const readValue = () => {
    try {
      if (typeof window === "undefined") return initialValue;
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  };

  const [value, setValue] = useState(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === key) {
        setValue(event.newValue != null ? JSON.parse(event.newValue) : initialValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key, initialValue]);

  return [value, setValue];
}

export default useLocalStorage;
