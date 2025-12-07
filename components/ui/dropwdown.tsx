"use client";

import { useState } from "react";
import Image from "next/image";

interface Option {
  label: string;
  value: string;
  imgSrc?: string; // optional image for each option
}

interface SelectDropdownProps {
  options: Option[];
  placeholder?: string;
  placeholderImg?: string; // optional default image
  onChange?: (value: string) => void;
}

export default function SelectDropdown({
  options,
  placeholder = "Select an option",
  placeholderImg = "/icons/arrow-down.svg",
  onChange,
}: SelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Option | null>(null);

  const handleSelect = (option: Option) => {
    setSelected(option);
    setIsOpen(false);
    onChange?.(option.value);
  };

  return (
    <div className="relative w-64">
      {/* Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full border border-gray-300 rounded-full max-w-32 pr-4 text-left bg-[#DCD5FF] flex justify-between items-center"
      >
        <div className="flex items-center gap-2">
          <Image
            src={selected ? selected.imgSrc || placeholderImg : placeholderImg}
            alt="Selected option icon"
            width={11}
            height={18}
            className="rounded-full py-1.5 px-2 w-auto h-auto bg-[#EAE7F5] m-1"
          />
          <span>{selected ? selected.label : placeholder}</span>
        </div>
        <svg
          className={`w-4 h-4 ml-2 transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <ul className="absolute z-10 max-w-32 w-full mt-1 bg-[#FFFFFF] border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className={`flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                selected?.value === option.value ? "bg-gray-100" : ""
              }`}
            >
              {option.imgSrc && (
                <Image
                  src={option.imgSrc}
                  alt={option.label}
                  width={20}
                  height={20}
                  className="rounded-full"
                />
              )}
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
