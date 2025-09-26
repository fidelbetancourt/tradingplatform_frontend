"use client"

import { useState } from "react"
import { ScannersTable } from "./scanners-table"
import { Search, Settings } from "lucide-react"
import { SingleSelectDropdown } from "./single-select-dropdown"
import { MultiSelectDropdown } from "./multi-select-dropdown"

const exchanges = ["Binance", "Binance Futures", "FTX", "Bybit"]
const timeFrames = ["All", "15min", "1h", "4h", "1d"]

// All available pairs for selection
const availablePairs = [
  "BTC-USDT",
  "ETH-USDT",
  "BNB-USDT",
  "XRP-USDT",
  "ADA-USDT",
  "DOGE-USDT",
  "SOL-USDT",
  "DOT-USDT",
  "MATIC-USDT",
  "LTC-USDT",
  "AVAX-USDT",
  "UNI-USDT",
  "LINK-USDT",
  "ATOM-USDT",
  "XLM-USDT",
  "BCH-USDT",
  "ALGO-USDT",
  "VET-USDT",
  "ICP-USDT",
  "FIL-USDT",
]

export const ScannersPage = () => {
  const [selectedExchange, setSelectedExchange] = useState("Binance")
  const [selectedTimeframe, setSelectedTimeframe] = useState("15min")
  const [selectedPairs, setSelectedPairs] = useState<string[]>([]) // Changed to array for multi-select
  const [searchTerm, setSearchTerm] = useState("")
  const [showRealtime, setShowRealtime] = useState(false)
  const [showAll, setShowAll] = useState(true)
  const [showFavorites, setShowFavorites] = useState(false)

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-white">Scanners</h1>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
          {/* Exchange Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Exchange</label>
            <SingleSelectDropdown
              options={exchanges}
              selected={selectedExchange}
              onChange={setSelectedExchange}
              placeholder="Select Exchange"
            />
          </div>

          {/* Timeframe Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Timeframe</label>
            <SingleSelectDropdown
              options={timeFrames}
              selected={selectedTimeframe}
              onChange={setSelectedTimeframe}
              placeholder="Select Timeframe"
            />
          </div>

          {/* Pairs Multi-Select Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Pairs</label>
            <MultiSelectDropdown
              options={availablePairs}
              selected={selectedPairs}
              onChange={setSelectedPairs}
              placeholder="Select Pairs"
            />
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={showRealtime}
                onChange={(e) => setShowRealtime(e.target.checked)}
                className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
              />
              Show Realtime Updates
            </label>
            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={showAll}
                onChange={(e) => setShowAll(e.target.checked)}
                className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
              />
              Show All
            </label>
            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={showFavorites}
                onChange={(e) => setShowFavorites(e.target.checked)}
                className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
              />
              Show Favorites
            </label>
          </div>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <ScannersTable
          searchTerm={searchTerm}
          showRealtime={showRealtime}
          showAll={showAll}
          showFavorites={showFavorites}
          selectedExchange={selectedExchange}
          selectedTimeframe={selectedTimeframe}
          selectedPairs={selectedPairs}
        />
      </div>
    </div>
  )
}

export default ScannersPage
