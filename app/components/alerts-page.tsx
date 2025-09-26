"use client"

import { useState } from "react"
import { AlertsTable } from "./alerts-table"
import { Search, ChevronDown, ChevronRight } from "lucide-react"

export default function AlertsPage() {
  const [notificationFiltersExpanded, setNotificationFiltersExpanded] = useState(true)
  const [alertsExpanded, setAlertsExpanded] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [btcVolume, setBtcVolume] = useState("")
  const [usdtVolume, setUsdtVolume] = useState("")

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-white">Alerts</h1>
        <div className="flex items-center gap-2 text-gray-300">
          <span>Alerts</span>
          <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
            <span className="text-xs">📢</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Notification Filters Section */}
        <div className="bg-gray-800 border-b border-gray-700">
          <button
            onClick={() => setNotificationFiltersExpanded(!notificationFiltersExpanded)}
            className="w-full px-6 py-3 flex items-center gap-2 text-left hover:bg-gray-750 transition-colors"
          >
            {notificationFiltersExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
            <span className="text-gray-300 font-medium">Notification Filters</span>
          </button>
          {notificationFiltersExpanded && (
            <div className="px-6 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">24h BTC Volume (minimum)</label>
                  <input
                    type="number"
                    value={btcVolume}
                    onChange={(e) => setBtcVolume(e.target.value)}
                    placeholder="Enter BTC volume"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">24h USDT Volume (minimum)</label>
                  <input
                    type="number"
                    value={usdtVolume}
                    onChange={(e) => setUsdtVolume(e.target.value)}
                    placeholder="Enter USDT volume"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Alerts Section */}
        <div className="bg-gray-800">
          <button
            onClick={() => setAlertsExpanded(!alertsExpanded)}
            className="w-full px-6 py-3 flex items-center gap-2 text-left hover:bg-gray-750 transition-colors"
          >
            {alertsExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
            <span className="text-gray-300 font-medium">Alerts</span>
          </button>

          {alertsExpanded && (
            <div className="px-6 pb-4">
              {/* Search Bar */}
              <div className="mb-4 flex items-center gap-4">
                <div className="w-8 h-8 bg-yellow-600 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">⚡</span>
                </div>
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search alerts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  />
                </div>
              </div>

              {/* Alerts Table */}
              <AlertsTable searchTerm={searchTerm} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
