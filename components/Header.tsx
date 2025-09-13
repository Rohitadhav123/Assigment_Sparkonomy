"use client"

import { useState } from "react"
import { Bell, Menu, Search, User, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b glass-card-strong">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2 cursor-pointer group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
                Sparkonomy
              </span>
            </div>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-700 transition-all duration-300 hover:scale-105 hover:bg-purple-50 px-3 py-2 rounded-lg">
              Dashboard
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 hover:bg-purple-50 px-3 py-2 rounded-lg">
              Invoices
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 hover:bg-purple-50 px-3 py-2 rounded-lg">
              Clients
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 hover:bg-purple-50 px-3 py-2 rounded-lg">
              Reports
            </a>
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            {/* Search - Hidden on small screens */}
            <div className="hidden sm:flex relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 group-hover:text-purple-500 transition-colors" />
              <Input
                placeholder="Search invoices..."
                className="pl-10 w-64 bg-gray-50 border-gray-200 focus:bg-white hover:bg-white hover:border-purple-300 hover:shadow-md transition-all duration-300"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative hover:bg-purple-50 hover:scale-110 transition-all duration-300 hover:shadow-lg">
              <Bell className="h-5 w-5 hover:text-purple-600 transition-colors" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white animate-pulse">
                3
              </span>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full hover:scale-110 transition-all duration-300 hover:shadow-lg">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
                    <User className="h-4 w-4 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      john@sparkonomy.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors">
                Dashboard
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Invoices
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Clients
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Reports
              </a>
              <div className="pt-2">
                <Input
                  placeholder="Search invoices..."
                  className="w-full bg-gray-50 border-gray-200"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
