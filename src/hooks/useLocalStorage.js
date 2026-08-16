import { useEffect, useState } from "react";


// =====================================================
// USE LOCAL STORAGE
// =====================================================

export function useLocalStorage(key, initialValue) {

  const [value, setValue] = useState(() => {

    try {

      const storedValue =
        localStorage.getItem(key);

      if (storedValue !== null) {

        return JSON.parse(
          storedValue
        );

      }

      return initialValue;

    } catch (error) {

      console.error(
        `Error reading localStorage key "${key}":`,
        error
      );

      return initialValue;

    }

  });


  // ===================================================
  // SAVE
  // ===================================================

  useEffect(() => {

    try {

      localStorage.setItem(
        key,
        JSON.stringify(value)
      );

    } catch (error) {

      console.error(
        `Error saving localStorage key "${key}":`,
        error
      );

    }

  }, [key, value]);


  // ===================================================
  // FUNCTIONAL UPDATE SUPPORT
  // ===================================================

  const updateValue = (newValue) => {

    setValue((currentValue) => {

      if (
        typeof newValue === "function"
      ) {

        return newValue(
          currentValue
        );

      }

      return newValue;

    });

  };


  return [
    value,
    updateValue,
  ];

}