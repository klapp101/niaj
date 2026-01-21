"use client";

import React, { useState, useRef, useEffect } from "react";

type EditableTextProps = {
  value: string;
  onSave: (value: string) => void;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  as?: "span" | "div" | "h1" | "h2" | "p";
};

export function EditableText({
  value,
  onSave,
  className = "",
  inputClassName = "",
  placeholder = "Click to edit",
  as: Component = "span",
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  const handleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editValue.trim() !== value) {
      onSave(editValue.trim() || value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === "Escape") {
      setEditValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`bg-transparent border-none outline-none ${inputClassName} ${className}`}
        style={{ width: `${Math.max(editValue.length, 1)}ch` }}
      />
    );
  }

  return (
    <Component
      onClick={handleClick}
      className={`editable cursor-pointer ${className}`}
      title="Click to edit"
    >
      {value || placeholder}
    </Component>
  );
}

