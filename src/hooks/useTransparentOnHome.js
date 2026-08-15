import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function useTransparentOnHome(threshold = 24) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return isHome && !scrolled;
}
