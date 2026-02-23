'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { memo } from 'react'

const TopNavigation = memo(function TopNavigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="flex items-center justify-between px-8 h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-blue-600 flex items-center justify-center">
            <span className="text-background font-bold text-sm">AV</span>
          </div>
          <span className="text-lg font-semibold text-text-primary">AI Validator</span>
        </Link>

        {/* Center Navigation Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={isActive('/') ? 'text-sm font-medium text-accent transition-colors duration-200' : 'text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200'}
          >
            Validate
          </Link>
          <Link
            href="/history"
            className={isActive('/history') ? 'text-sm font-medium text-accent transition-colors duration-200' : 'text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200'}
          >
            History
          </Link>
          <Link
            href="/about"
            className={isActive('/about') ? 'text-sm font-medium text-accent transition-colors duration-200' : 'text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200'}
          >
            About
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-light rounded-lg transition-colors duration-200" aria-label="Search">
            <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="p-2 hover:bg-surface-light rounded-lg transition-colors duration-200" aria-label="Settings">
            <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button className="p-2 hover:bg-surface-light rounded-lg transition-colors duration-200" aria-label="User menu">
            <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
})

export default TopNavigation
