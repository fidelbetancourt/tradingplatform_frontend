"use client"
import {
  BarChart3,
  Bell,
  Radar,
  TrendingUp,
  BookOpen,
  FileText,
  Newspaper,
  User,
  CreditCard,
  Users,
  LogOut,
  MessageCircle,
  Twitter,
  Send,
  Link,
  Shield,
} from "lucide-react"
import type { PageType } from "./dashboard"

const navigationItems = [
  { icon: BarChart3, label: "Dashboard", page: "dashboard" as PageType },
  { icon: Bell, label: "Alerts", page: "alerts" as PageType },
  { icon: Radar, label: "Scanners", page: "scanners" as PageType },
  { icon: TrendingUp, label: "Analytics", page: "analytics" as PageType },
  { icon: BookOpen, label: "Tutorials", page: "tutorials" as PageType },
  { icon: FileText, label: "Articles", page: "articles" as PageType },
  { icon: Newspaper, label: "News", page: "news" as PageType },
]

// const accountItems = [
//   { icon: User, label: "Profile", page: null },
//   { icon: CreditCard, label: "Subscription", page: null },
//   { icon: Users, label: "Referrals", page: null },
//   { icon: LogOut, label: "Logout", page: null },
// ]

// const socialItems = [
//   { icon: MessageCircle, color: "text-green-400" },
//   { icon: Twitter, color: "text-blue-400" },
//   { icon: Send, color: "text-blue-500" },
//   { icon: Link, color: "text-gray-400" },
//   { icon: Shield, color: "text-green-500" },
// ]

interface SidebarProps {
  currentPage: PageType
  onPageChange: (page: PageType) => void
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  return (
    <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-green-400 rounded-full relative">
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
          <span className="text-xl font-bold text-white">
            CHART<span className="text-green-400">ALERTS</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              onClick={() => onPageChange(item.page)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === item.page
                  ? "bg-green-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* <div className="mt-8 px-3">
          <div className="border-t border-gray-700 pt-4">
            <nav className="space-y-1">
              {accountItems.map((item, index) => (
                <button
                  key={index}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div> */}
      </div>

      {/* Social Links */}
      {/* <div className="p-4 border-t border-gray-700">
        <div className="flex justify-center gap-3">
          {socialItems.map((item, index) => (
            <button key={index} className={`p-2 rounded-lg hover:bg-gray-700 transition-colors ${item.color}`}>
              <item.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div> */}
    </div>
  )
}
