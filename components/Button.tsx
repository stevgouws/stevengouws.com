import React from "react";
import { HasClassName } from "../types";
import styles from "./Button.module.css";

interface ButtonProps extends HasClassName {
  children: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Button({
  children,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`${styles.button} bg-teal-highlight hover:opacity-75 text-blue-dark uppercase font-sansAlt font-semibold py-3 px-8 rounded-full ${className}`}
    >
      {children}
    </button>
  );
}
