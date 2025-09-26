"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, X } from "lucide-react"

interface MultiSelectDropdownProps {
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  placeholder: string
  className?: string
}

export function MultiSelectDropdown({
  options,
  selected,
  onChange,
  placeholder,
  className = "",
}: MultiSelectDropdownProps) {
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

  const handleToggleOption = (option: string) => {
    const newSelected = selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option]
    onChange(newSelected)
  }

  const handleRemoveItem = (item: string) => {
    onChange(selected.filter((selectedItem) => selectedItem !== item))
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Selected Items Display */}
      <div
        className="min-h-[38px] bg-gray-700 border border-gray-600 rounded-lg p-2 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected.length === 0 ? (
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">{placeholder}</span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1 flex-1">
              {selected.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded text-xs"
                >
                  {item}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleRemoveItem(item)
                    }}
                    className="hover:bg-green-700 rounded"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ml-2 ${isOpen ? "rotate-180" : ""}`} />
          </div>
        )}
      </div>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {options.map((option) => (
            <label key={option} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => handleToggleOption(option)}
                className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500"
              />
              <span className="text-white text-sm">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
