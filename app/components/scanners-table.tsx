"use client"

import { useState, useMemo } from "react"
import { Star, ExternalLink, ChevronUp, ChevronDown, Minus } from "lucide-react"

interface ScannerData {
  id: string
  pair: string
  ema7: number
  ema21: number
  ma100: number
  ema200: number
  support: number
  resistance: number
  trend: string
  price: number
  change24h: number
  volume24h: number
  rsi: number
  isFavorite: boolean
  selected: boolean
}

type SortDirection = "asc" | "desc" | "none"
type SortField = keyof ScannerData

// All available pairs for the table
const allPairs = [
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

// Generate mock data for all pairs
const generateMockData = (): ScannerData[] => {
  return allPairs.map((pair, index) => ({
    id: (index + 1).toString(),
    pair: pair,
    ema7: Math.random() * 5,
    ema21: Math.random() * 6,
    ma100: Math.random() * 20,
    ema200: Math.random() * 30,
    support: Math.random() * 35,
    resistance: (Math.random() - 0.5) * 10,
    trend: Math.random() > 0.8 ? "Low Pullback" : "Strong Uptrend",
    price: Math.random() * 100,
    change24h: (Math.random() - 0.5) * 20,
    volume24h: Math.random() * 10000000,
    rsi: 40 + Math.random() * 40,
    isFavorite: false,
    selected: false,
  }))
}

const mockData: ScannerData[] = generateMockData()

interface ScannersTableProps {
  searchTerm: string
  showRealtime: boolean
  showAll: boolean
  showFavorites: boolean
  selectedExchange: string
  selectedTimeframe: string
  selectedPairs: string[]
}

export function ScannersTable({
  searchTerm,
  showRealtime,
  showAll,
  showFavorites,
  selectedExchange,
  selectedTimeframe,
  selectedPairs,
}: ScannersTableProps) {
  const [data, setData] = useState<ScannerData[]>(mockData)
  const [sortField, setSortField] = useState<SortField>("pair")
  const [sortDirection, setSortDirection] = useState<SortDirection>("none")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectAll, setSelectAll] = useState(false)
  const itemsPerPage = 25

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Cycle through: none -> asc -> desc -> none
      if (sortDirection === "none") {
        setSortDirection("asc")
      } else if (sortDirection === "asc") {
        setSortDirection("desc")
      } else {
        setSortDirection("none")
      }
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const toggleFavorite = (id: string) => {
    setData(data.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)))
  }

  const handleSelectAll = () => {
    const newSelectAll = !selectAll
    setSelectAll(newSelectAll)
    setData(data.map((item) => ({ ...item, selected: newSelectAll })))
  }

  const handleSelectItem = (id: string) => {
    setData(data.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)))
  }

  const filteredAndSortedData = useMemo(() => {
    const filtered = data.filter((item) => {
      // Search filter
      const matchesSearch =
        item.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.trend.toLowerCase().includes(searchTerm.toLowerCase())

      // Favorites filter
      if (showFavorites && !showAll && !item.isFavorite) return false

      // Pair selection filter - if pairs are selected, only show those pairs
      if (selectedPairs.length > 0) {
        if (!selectedPairs.includes(item.pair)) return false
      }

      return matchesSearch
    })

    // Sort data
    if (sortDirection !== "none") {
      filtered.sort((a, b) => {
        const aVal = a[sortField]
        const bVal = b[sortField]

        if (typeof aVal === "string" && typeof bVal === "string") {
          return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
        }

        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortDirection === "asc" ? aVal - bVal : bVal - aVal
        }

        return 0
      })
    }

    return filtered
  }, [data, searchTerm, showFavorites, showAll, selectedPairs, sortField, sortDirection])

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredAndSortedData, currentPage])

  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage)
  const selectedCount = data.filter((item) => item.selected).length

  const getSortIcon = (field: SortField) => {
    if (sortField !== field || sortDirection === "none") {
      return <Minus className="w-3 h-3 text-gray-500" />
    }
    return sortDirection === "asc" ? (
      <ChevronUp className="w-3 h-3 text-green-400" />
    ) : (
      <ChevronDown className="w-3 h-3 text-green-400" />
    )
  }

  const getValueColor = (value: number) => {
    if (value > 0) return "text-green-400"
    if (value < 0) return "text-red-400"
    return "text-gray-300"
  }

  const formatNumber = (num: number, decimals = 2) => {
    return num.toFixed(decimals)
  }

  const formatVolume = (volume: number) => {
    if (volume >= 1000000000) {
      return (volume / 1000000000).toFixed(3) + "B"
    }
    if (volume >= 1000000) {
      return (volume / 1000000).toFixed(3) + "M"
    }
    if (volume >= 1000) {
      return (volume / 1000).toFixed(3) + "K"
    }
    return volume.toFixed(3)
  }

  return (
    <div className="space-y-4">
      {/* Results Counter */}
      <div className="flex items-center justify-between">
        <div className="text-gray-300">
          <span className="font-medium">{filteredAndSortedData.length} Results</span>
          {selectedCount > 0 && <span className="ml-4 text-green-400">({selectedCount} selected)</span>}
        </div>
        {selectedPairs.length > 0 && (
          <div className="text-sm text-gray-400">Showing {selectedPairs.length} selected pairs</div>
        )}
      </div>

      {/* Table */}
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-800 border-b border-gray-700">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
                  />
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("pair")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Pair
                    {getSortIcon("pair")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("ema7")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    EMA 7%
                    {getSortIcon("ema7")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("ema21")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    EMA 21%
                    {getSortIcon("ema21")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("ma100")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    MA 100%
                    {getSortIcon("ma100")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("ema200")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    EMA 200%
                    {getSortIcon("ema200")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("support")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Support%
                    {getSortIcon("support")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("resistance")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Resistance%
                    {getSortIcon("resistance")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("trend")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Trend
                    {getSortIcon("trend")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("price")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Price
                    {getSortIcon("price")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("change24h")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    24hr Chg%
                    {getSortIcon("change24h")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("volume24h")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    24hr Volume
                    {getSortIcon("volume24h")}
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort("rsi")}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    RSI
                    {getSortIcon("rsi")}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className={`transition-colors ${
                          item.isFavorite ? "text-yellow-400" : "text-gray-500 hover:text-yellow-400"
                        }`}
                      >
                        <Star className={`w-4 h-4 ${item.isFavorite ? "fill-current" : ""}`} />
                      </button>
                      <span className="text-white font-medium">{item.pair}</span>
                      <button className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className={`px-4 py-3 ${getValueColor(item.ema7)}`}>{formatNumber(item.ema7)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.ema21)}`}>{formatNumber(item.ema21)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.ma100)}`}>{formatNumber(item.ma100)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.ema200)}`}>{formatNumber(item.ema200)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.support)}`}>{formatNumber(item.support)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.resistance)}`}>{formatNumber(item.resistance)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`${
                        item.trend === "Strong Uptrend"
                          ? "text-green-400"
                          : item.trend === "Low Pullback"
                            ? "text-yellow-400"
                            : "text-gray-300"
                      }`}
                    >
                      {item.trend}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300">{formatNumber(item.price, 8)}</td>
                  <td className={`px-4 py-3 ${getValueColor(item.change24h)}`}>{formatNumber(item.change24h)}</td>
                  <td className="px-4 py-3 text-gray-300">{formatVolume(item.volume24h)}</td>
                  <td className="px-4 py-3 text-gray-300">{formatNumber(item.rsi, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-gray-400 text-sm">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredAndSortedData.length)} of {filteredAndSortedData.length}{" "}
            results
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
            >
              Previous
            </button>
            <span className="text-gray-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
