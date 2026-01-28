"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2 } from "lucide-react"

export type product = {
  _id: string
  name: string
  brand: string
  price: number
  category: string
  stock: number
  rating: number
  description: string
}

export const columns: ColumnDef<product>[] = [
  {
    accessorKey: "name",
    header: "Product",
  },
  {
    accessorKey: "brand",
    header: "Brand",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
      }).format(price)
      return <div className="text-blue-600 font-medium">{formatted}</div>
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => {
      const category = row.getValue("category") as string
      return <div className="text-blue-600">{category}</div>
    },
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => {
      const stock = row.getValue("stock") as number
      return <div className="text-green-600 font-medium">{stock} units</div>
    },
  },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => {
      const rating = parseFloat(row.getValue("rating"))
      const stars = "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating))
      return (
        <div className="flex items-center space-x-1">
          <span className="text-yellow-400">{stars}</span>
          <span className="text-sm text-gray-600">{rating.toFixed(1)}</span>
        </div>
      )
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => window.handleView?.(product)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye className="h-4 w-4 text-gray-500" />
          </button>
          <button 
            onClick={() => window.handleEdit?.(product)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Edit className="h-4 w-4 text-gray-500" />
          </button>
          <button 
            onClick={() => window.handleDelete?.(product._id)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </button>
        </div>
      )
    },
  },
]