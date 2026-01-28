import { Button } from "@/components/ui/button"

interface ViewProductDialogProps {
  product: any
  isOpen: boolean
  onClose: () => void
}

export function ViewProductDialog({ product, isOpen, onClose }: ViewProductDialogProps) {
  if (!isOpen || !product) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Product Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <p className="mt-1 text-sm text-gray-900">{product.name}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <p className="mt-1 text-sm text-gray-900">{product.brand}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Price</label>
              <p className="mt-1 text-sm text-gray-900">LKR {product.price?.toLocaleString()}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <p className="mt-1 text-sm text-gray-900">{product.category}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Stock</label>
              <p className="mt-1 text-sm text-gray-900">{product.stock} units</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Rating</label>
              <p className="mt-1 text-sm text-gray-900">{product.rating}/5</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <p className="mt-1 text-sm text-gray-900">{product.description}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Product ID</label>
            <p className="mt-1 text-sm text-gray-500 font-mono">{product._id}</p>
          </div>
        </div>
        
        <div className="flex justify-end pt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}