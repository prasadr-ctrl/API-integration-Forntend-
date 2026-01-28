import React from 'react'

interface LayoutProps {
  children: React.ReactNode
  currentPage: string
  onPageChange: (page: string) => void
}

export default function Layout({ children, currentPage, onPageChange }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-white border-r border-border">
        <div className="p-6">
          <nav className="space-y-2">
            <button 
              onClick={() => onPageChange('dashboard')}
              className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${
                currentPage === 'dashboard' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onPageChange('products')}
              className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${
                currentPage === 'products' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Products
            </button>
            <button 
              onClick={() => onPageChange('users')}
              className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${
                currentPage === 'users' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Users
            </button>
          </nav>
        </div>
      </aside>
      
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}