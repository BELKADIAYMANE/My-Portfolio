import React from "react";


const colorClasses = {
  blue: "bg-blue-600 text-white hover:bg-blue-700",
  green: "bg-green-600 text-white hover:bg-green-700",
  black: "bg-black text-white hover:bg-gray-800",
  purple: "bg-purple-600 text-white hover:bg-purple-700",
  red: "bg-red-600 text-white hover:bg-red-700",
  stone:"bg-stone-200",
};

const sizeClasses = {
  small: "px-3 py-1 text-sm",
  medium: "px-4 py-2 text-base",
  large: "px-6 py-3 text-lg",
};

function Button({ text, color, size, href, download }) {
  return (
    <a
      href={href}
      download={download}
      className={`${colorClasses[color]} ${sizeClasses[size]} rounded-lg font-semibold transition duration-200 inline-block`}
    >
      {text}
    </a>
  );
}

export default Button