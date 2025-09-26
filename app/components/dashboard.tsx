"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import AlertsPage from "./alerts-page"
import { ScannersPage } from "./scanners-page"

export type PageType = "alerts" | "scanners" | "dashboard" | "analytics" | "tutorials" | "articles" | "news"

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<PageType>("alerts")

  const renderPage = () => {
    switch (currentPage) {
      case "alerts":
        return <AlertsPage />
      case "scanners":
        return <ScannersPage />
      case "dashboard":
        return (
          <div className="flex-1 flex items-center justify-center text-gray-400">Dashboard page coming soon...</div>
        )
      case "analytics":
        return (
          <div className="flex-1 flex items-center justify-center text-gray-400">Analytics page coming soon...</div>
        )
      case "tutorials":
        return (
          <div className="flex-1 flex items-center justify-center text-gray-400">Tutorials page coming soon...</div>
        )
      case "articles":
        return <div className="flex-1 flex items-center justify-center text-gray-400">Articles page coming soon...</div>
      case "news":
        return <div className="flex-1 flex items-center justify-center text-gray-400">News page coming soon...</div>
      default:
        return <AlertsPage />
    }
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </div>
  )
}
