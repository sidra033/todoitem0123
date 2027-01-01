import { useState, useEffect } from "react";

// A CUSTOM HOOK: works just like useState, but also saves the value in localStorage,
// so it is still there after you refresh the page.
//
//   const [students, setStudents] = useLocalStorage("students", []);
export function useLocalStorage(key, initialValue) {
  // Read the saved value only once, when the component first appears.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue; // saved data was broken: fall back to the default
    }
  });

  // useEffect runs AFTER React renders. Here it runs whenever "value" changes,
  // and writes the new value to localStorage.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
