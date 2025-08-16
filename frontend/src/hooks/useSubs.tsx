import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { useSubsOpen } from "@/store/subsOpen";

const useSubs = () => {
  const {open, setOpen} = useSubsOpen();
  const [email, setEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    } else {
      console.error("EmailJS public key not found in environment variables");
    }
  }, []);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email address.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (!serviceId || !templateId) {
      console.error("EmailJS configuration not found in environment variables");
      alert("Email service is not configured properly.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_email: email, 
          current_date: new Date().toLocaleDateString(),
          website_name: "Taskice", 
          email: "taskeloapp@gmail.com", 
        }
      );
      alert("Thank you for subscribing!");
      setEmail("");
      setOpen(false);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error sending email:", error);
        alert(`Failed: ${error.message}`);
      } else {
        console.error("Unknown error", error);
        alert("Something went wrong.");
      }
    }
  };

  return {
    open,
    setOpen,
    email,
    setEmail,
    isHovered,
    setIsHovered,
    sendEmail,
  };
};

export default useSubs;