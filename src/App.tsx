import React, { useState } from "react";
import Product from "@/pages/product/page"
import User from "@/pages/user/page"
import Dashboard from "@/pages/dashboard/page"
import Layout from "@/components/layout"
import { Toaster } from 'sonner'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'users':
        return <User />
      case 'products':
        return <Product />
      default:
        return <Dashboard />
    }
  }

  return (
    <>
      <Toaster position="top-right" richColors />
      <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
        {renderPage()}
      </Layout>
    </>
  );
}

export default App;
