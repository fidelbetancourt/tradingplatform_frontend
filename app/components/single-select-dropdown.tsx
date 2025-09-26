"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown } from "lucide-react"

interface SingleSelectDropdownProps {
  options: string[]
  selected: string
  onChange: (selected: string) => void
  placeholder: string
  className?: string
}

export function SingleSelectDropdown({
  options,
  selected,
  onChange,
  placeholder,
  className = "",
}: SingleSelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSelectOption = (option: string) => {
    onChange(option)
    setIsOpen(false)
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Selected Item Display */}
      <div
        className="min-h-[38px] bg-gray-700 border border-gray-600 rounded-lg p-2 cursor-pointer flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected ? (
          <span className="inline-flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm">{selected}</span>
        ) : (
          <span className="text-gray-500 text-sm">{placeholder}</span>
        )}
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => handleSelectOption(option)}
              className={`px-3 py-2 hover:bg-gray-600 cursor-pointer text-sm ${
                selected === option ? "bg-green-600 text-white" : "text-white"
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
