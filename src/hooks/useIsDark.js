import { useEffect, useState } from "react";

const readIsDark = () => document.documentElement.classList.contains("dark");

const useIsDark = () => {
  const [isDark, setIsDark] = useState(readIsDark);

  useEffect(() => {
    const onThemeChange = () => setIsDark(readIsDark());
    window.addEventListener("themechange", onThemeChange);
    return () => window.removeEventListener("themechange", onThemeChange);
  }, []);

  return isDark;
};

export default useIsDark;
