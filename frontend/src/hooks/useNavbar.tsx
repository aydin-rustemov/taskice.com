"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const useNavbar = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLogoExpanded, setIsLogoExpanded] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  const setCookie = (name: string, value: string, days: number = 365) => {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/`;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsLogoExpanded(false);
      setDropdownOpen(false);
    };
    const clickHandler = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.relative')) {
        setDropdownOpen(false);
      }
    }
    window.addEventListener("click", clickHandler);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const href = e.target.value;
    router.push(`/${href}`);
    setCookie("lang", e.target.value);
    localStorage.setItem("lang", e.target.value);
  };

  return {
    changeLanguage,
    isMobileMenuOpen, setIsMobileMenuOpen,
    isLogoExpanded, setIsLogoExpanded,
    isScrolled,
    dropdownOpen, setDropdownOpen
  };
};

export default useNavbar;
