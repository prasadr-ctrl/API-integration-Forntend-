import { columns, product } from "./column"
import { DataTable } from "../../components/customUi/data-table"
import { Pagination } from "../../components/customUi/pagination"
import { AddProductDialog } from "../../components/product/AddProductForm"
import { EditProductDialog } from "../../components/product/EditProductForm"
import { ViewProductDialog } from "../../components/product/ViewProductForm"
import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { toast } from 'sonner'

async function getData(showToast: boolean = false): Promise<{products: product[], total: number}> {
  try {
    const response = await fetch(`http://localhost:3000/api/product`)
    const data = await response.json()
    console.log('Raw API response:', data)
    
    const products = Array.isArray(data) ? data : (data.products || data.data || [])
    console.log('Parsed products:', products)
    
    if (showToast && data.message) toast.success(data.message)
    return { products, total: products.length }
  } catch (error) {
    console.error('API Error:', error)
    if (showToast) toast.error('Failed to load products')
    return { products: [], total: 0 }
  }
}

export default function DemoPage() {
  const [data, setData] = useState<product[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalRows, setTotalRows] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [showEditForm, setShowEditForm] = useState(false)
  const [showViewForm, setShowViewForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<product | null>(null)
  const [viewingProduct, setViewingProduct] = useState<product | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    category: '',
    stock: '',
    rating: '',
    description: ''
  })

  const handleRowsPerPageChange = (newRowsPerPage: number) => {
    setItemsPerPage(newRowsPerPage)
    setCurrentPage(1)
  }

  useEffect(() => {
    // Make functions available globally for column actions
    window.handleView = handleView
    window.handleEdit = handleEdit
    window.handleDelete = handleDelete
    
    console.log('Starting API call...')
    getData(true)
      .then(result => {
        console.log('API returned:', result)
        console.log('Products:', result.products)
        setData(result.products)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
      })
      .catch(error => {
        console.error('Error:', error)
        setData([])
      })
      .finally(() => setLoading(false))
  }, [])

  const handleView = (product: product) => {
    setViewingProduct(product)
    setShowViewForm(true)
  }

  const handleEdit = (product: product) => {
    setEditingProduct(product)
    setShowEditForm(true)
  }

  const handleDelete = async (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/product/${productId}`, {
          method: 'DELETE'
        })
        
        const data = await response.json()
        
        if (response.ok) {
          const result = await getData()
          setData(result.products)
          setTotalRows(result.total)
          setTotalPages(Math.ceil(result.total / itemsPerPage))
          if (data.message) toast.success(data.message)
        } else {
          if (data.message) toast.error(data.message)
        }
      } catch (error) {
        console.error('Error deleting product:', error)
        toast.error('Error deleting product')
      }
    }
  }

  const handleUpdate = async (productData: any) => {
    try {
      const response = await fetch(`http://localhost:3000/api/product/${productData._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: productData.name,
          brand: productData.brand,
          price: Number(productData.price),
          category: productData.category,
          stock: Number(productData.stock),
          rating: Number(productData.rating),
          description: productData.description
        })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        const result = await getData()
        setData(result.products)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
        if (data.message) toast.success(data.message)
      } else {
        if (data.message) toast.error(data.message)
      }
    } catch (error) {
      console.error('Error updating product:', error)
      toast.error('Error updating product')
    }
  }

  const handleSubmit = async (productData: any) => {
    try {
      console.log('Submitting product:', productData)
      const response = await fetch('http://localhost:3000/api/product', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: productData.name,
          brand: productData.brand,
          price: Number(productData.price),
          category: productData.category,
          stock: Number(productData.stock),
          rating: Number(productData.rating),
          description: productData.description,
          user: '507f1f77bcf86cd799439011'
        })
      })
      
      const data = await response.json()
      console.log('Response:', data)
      
      if (response.ok) {
        if (data.message) toast.success(data.message)
        const result = await getData()
        setData(result.products)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
      } else {
        console.error('Failed to add product:', data)
        if (data.message) toast.error(data.message)
      }
    } catch (error) {
      console.error('Error adding product:', error)
      toast.error('Error adding product')
    }
  }

  if (loading) {
    return <div className="container mx-auto py-10">Loading...</div>
  }

  return (
    <div className="container mx-auto py-10 px-10 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search products..."
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <AddProductDialog onSubmit={handleSubmit} />
        </div>
      </div>
      <DataTable columns={columns} data={data} />
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalRows={totalRows}
        rowsPerPage={itemsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
      <ViewProductDialog 
        product={viewingProduct}
        isOpen={showViewForm}
        onClose={() => {
          setShowViewForm(false)
          setViewingProduct(null)
        }}
      />
      <EditProductDialog 
        product={editingProduct}
        isOpen={showEditForm}
        onClose={() => {
          setShowEditForm(false)
          setEditingProduct(null)
        }}
        onSubmit={handleUpdate}
      />
    </div>
  )
}