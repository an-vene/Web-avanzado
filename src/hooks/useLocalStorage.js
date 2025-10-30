import { useState, useEffect } from 'react';

const useLocalStorage = (key, initialValue = []) => {
  // Obtener el valor inicial desde localStorage o usar `initialValue` si no existe
  const [items, setItems] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  // Sincronizar con localStorage cada vez que `items` cambie
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(items));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }, [items, key]);

  return [items, setItems];
};

export default useLocalStorage;