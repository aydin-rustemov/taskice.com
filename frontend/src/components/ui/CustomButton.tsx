import Link from "next/link";
import React from "react";

interface customButton {
    text:string,
    href?:string
}
const CustomButton = (prop:customButton) => {
  return (
    <div>
      <Link
        href={`/${prop.href}`}
        className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
      >
        {prop.text}
      </Link>
    </div>
  );
};

export default CustomButton;
