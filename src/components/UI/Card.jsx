import React from "react";

export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-xl border bg-white shadow-sm p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Header section (title, description, etc.)
export function CardHeader({ className = "", children, ...props }) {
  return (
    <div className={`mb-3 flex flex-col gap-1 ${className}`} {...props}>
      {children}
    </div>
  );
}

// Title text
export function CardTitle({ className = "", children, ...props }) {
  return (
    <h2
      className={`text-lg font-semibold tracking-tight ${className}`}
      {...props}
    >
      {children}
    </h2>
  );
}

// Small description text
export function CardDescription({ className = "", children, ...props }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`} {...props}>
      {children}
    </p>
  );
}

// Main content section
export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={`mt-2 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = "", children, ...props }) {
  return (
    <div
      className={`mt-4 flex items-center justify-end gap-2 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
