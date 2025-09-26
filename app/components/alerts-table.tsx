"use client"

import { useState } from "react"
import { Play, Pause, Trash2, Check, X } from "lucide-react"
import { MultiSelectDropdown } from "./multi-select-dropdown"
import { SingleSelectDropdown } from "./single-select-dropdown"

interface Alert {
  id: string
  exchange: string
  pair: string
  timeFrame: string
  indicator: string
  selected: boolean
  isActive: boolean
}

const exchanges = ["Binance", "Binance Futures", "FTX", "Bybit"]

export const topPairs = [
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

const timeFrames = ["All", "15min", "1h", "4h", "1d"]

const indicators = [
  "EMA 10/20 Bullish Cross",
  "EMA 10/30 Bullish Cross",
  "EMA 20/30 Bullish Cross",
  "EMA 10/20 Bearish Cross",
  "EMA 10/30 Bearish Cross",
  "EMA 20/30 Bearish Cross",
]

const alertsData: Alert[] = [
  {
    id: "1",
    exchange: "FTX",
    pair: "XRP-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "2",
    exchange: "FTX",
    pair: "TOMO-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "3",
    exchange: "FTX",
    pair: "XTZ-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: false,
  },
  {
    id: "4",
    exchange: "FTX",
    pair: "TRYB-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "5",
    exchange: "FTX",
    pair: "MTA-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "6",
    exchange: "FTX",
    pair: "LTC-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: false,
  },
  {
    id: "7",
    exchange: "FTX",
    pair: "NEO-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "8",
    exchange: "FTX",
    pair: "MID-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
  {
    id: "9",
    exchange: "FTX",
    pair: "SUSHI-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: false,
  },
  {
    id: "10",
    exchange: "FTX",
    pair: "EOS-PERP",
    timeFrame: "All",
    indicator: "EMA 10/20 Bullish Cross",
    selected: false,
    isActive: true,
  },
]

interface AlertsTableProps {
  searchTerm: string
}

export function AlertsTable({ searchTerm }: AlertsTableProps) {
  const [alerts, setAlerts] = useState<Alert[]>(alertsData)
  const [selectAll, setSelectAll] = useState(false)
  const [newAlert, setNewAlert] = useState({
    exchange: "",
    pairs: [] as string[],
    timeFrame: "",
    indicators: [] as string[],
  })

  // Filter alerts based on search term
  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.exchange.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.timeFrame.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.indicator.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const selectedCount = alerts.filter((alert) => alert.selected).length

  const handleSelectAll = () => {
    const newSelectAll = !selectAll
    setSelectAll(newSelectAll)
    setAlerts(alerts.map((alert) => ({ ...alert, selected: newSelectAll })))
  }

  const handleSelectAlert = (id: string) => {
    setAlerts(alerts.map((alert) => (alert.id === id ? { ...alert, selected: !alert.selected } : alert)))
  }

  const handleToggleAlert = (id: string) => {
    setAlerts(alerts.map((alert) => (alert.id === id ? { ...alert, isActive: !alert.isActive } : alert)))
  }

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  const handleBulkStart = () => {
    setAlerts(alerts.map((alert) => (alert.selected ? { ...alert, isActive: true } : alert)))
  }

  const handleBulkStop = () => {
    setAlerts(alerts.map((alert) => (alert.selected ? { ...alert, isActive: false } : alert)))
  }

  const handleBulkDelete = () => {
    setAlerts(alerts.filter((alert) => !alert.selected))
    setSelectAll(false)
  }

  const handleConfirmAlerts = () => {
    if (newAlert.exchange && newAlert.pairs.length > 0 && newAlert.timeFrame && newAlert.indicators.length > 0) {
      const newAlerts: Alert[] = []

      // Create individual alerts for each pair-indicator combination
      newAlert.pairs.forEach((pair) => {
        newAlert.indicators.forEach((indicator) => {
          const alert: Alert = {
            id: `${Date.now()}-${pair}-${indicator}`,
            exchange: newAlert.exchange,
            pair: pair,
            timeFrame: newAlert.timeFrame,
            indicator: indicator,
            selected: false,
            isActive: true,
          }
          newAlerts.push(alert)
        })
      })

      setAlerts([...alerts, ...newAlerts])
      setNewAlert({ exchange: "", pairs: [], timeFrame: "", indicators: [] })
    }
  }

  const handleCancelAlert = () => {
    setNewAlert({ exchange: "", pairs: [], timeFrame: "", indicators: [] })
  }

  const isFormValid =
    newAlert.exchange && newAlert.pairs.length > 0 && newAlert.timeFrame && newAlert.indicators.length > 0

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-800 border-b border-gray-700">
              <th className="px-4 py-3 text-left">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={handleBulkStart}
                      disabled={selectedCount === 0}
                      className="w-6 h-6 bg-green-600 rounded flex items-center justify-center text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700 transition-colors"
                      title="Start selected alerts"
                    >
                      <Play className="w-3 h-3" />
                    </button>
                    <button
                      onClick={handleBulkStop}
                      disabled={selectedCount === 0}
                      className="w-6 h-6 bg-yellow-600 rounded flex items-center justify-center text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-yellow-700 transition-colors"
                      title="Stop selected alerts"
                    >
                      <Pause className="w-3 h-3" />
                    </button>
                    <button
                      onClick={handleBulkDelete}
                      disabled={selectedCount === 0}
                      className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
                      title="Delete selected alerts"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Exchange</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Pair</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">TimeFrame</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Indicator</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Always Visible Add New Alert Row */}
            <tr className="border-b border-gray-800 bg-gray-800">
              <td className="px-4 py-3">
                <div className="text-xs text-gray-400">
                  {newAlert.pairs.length * newAlert.indicators.length > 0
                    ? `${newAlert.pairs.length * newAlert.indicators.length} alert${newAlert.pairs.length * newAlert.indicators.length !== 1 ? "s" : ""}`
                    : "New alerts"}
                </div>
              </td>
              <td className="px-4 py-3">
                <SingleSelectDropdown
                  options={exchanges}
                  selected={newAlert.exchange}
                  onChange={(value) => setNewAlert({ ...newAlert, exchange: value })}
                  placeholder="Select Exchange"
                />
              </td>
              <td className="px-4 py-3">
                <MultiSelectDropdown
                  options={topPairs}
                  selected={newAlert.pairs}
                  onChange={(pairs) => setNewAlert({ ...newAlert, pairs })}
                  placeholder="Select Pairs"
                />
              </td>
              <td className="px-4 py-3">
                <SingleSelectDropdown
                  options={timeFrames}
                  selected={newAlert.timeFrame}
                  onChange={(value) => setNewAlert({ ...newAlert, timeFrame: value })}
                  placeholder="Select TimeFrame"
                />
              </td>
              <td className="px-4 py-3">
                <MultiSelectDropdown
                  options={indicators}
                  selected={newAlert.indicators}
                  onChange={(indicators) => setNewAlert({ ...newAlert, indicators })}
                  placeholder="Select Indicators"
                />
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={handleConfirmAlerts}
                    disabled={!isFormValid}
                    className="w-8 h-8 bg-green-600 rounded flex items-center justify-center hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Confirm alerts"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancelAlert}
                    className="w-8 h-8 bg-red-600 rounded flex items-center justify-center hover:bg-red-700 transition-colors"
                    title="Cancel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>

            {/* Existing Alerts */}
            {filteredAlerts.map((alert, index) => (
              <tr key={alert.id} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={alert.selected}
                    onChange={() => handleSelectAlert(alert.id)}
                    className="w-4 h-4 text-green-600 bg-gray-700 border-gray-600 rounded focus:ring-green-500 focus:ring-2"
                  />
                </td>
                <td className="px-4 py-3">
                  <span className="text-green-400 font-medium">{alert.exchange}</span>
                </td>
                <td className="px-4 py-3 text-gray-300">{alert.pair}</td>
                <td className="px-4 py-3 text-gray-300">{alert.timeFrame}</td>
                <td className="px-4 py-3 text-gray-300">{alert.indicator}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleAlert(alert.id)}
                      className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                        alert.isActive ? "bg-green-600 hover:bg-green-700" : "bg-yellow-600 hover:bg-yellow-700"
                      }`}
                      title={alert.isActive ? "Stop alert" : "Start alert"}
                    >
                      {alert.isActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    </button>
                    <button
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="w-6 h-6 bg-red-600 rounded flex items-center justify-center hover:bg-red-700 transition-colors"
                      title="Delete alert"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
