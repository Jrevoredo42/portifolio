"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      style={
        {
          "--normal-bg": "#FCFBF8",
          "--normal-text": "#0F291E",
          "--normal-border": "rgba(15, 41, 30, 0.14)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
