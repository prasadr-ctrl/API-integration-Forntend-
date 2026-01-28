"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2 } from "lucide-react"

export type User = {
  _id: string
  id: number
  firstName: string
  lastName: string
  age: number
  gender: string
  email: string
  phone: string
  birthDate: string
}

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "firstName",
    header: "First Name",
  },
  {
    accessorKey: "lastName", 
    header: "Last Name",
  },
  {
    accessorKey: "age",
    header: "Age",
  },
  {
    accessorKey: "gender",
    header: "Gender",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "birthDate",
    header: "Date of Birth",
  },
  {
    id: "role",
    header: "Role",
    cell: ({ row }) => {
      const roles = ["Admin", "Manager", "User"]
      const role = roles[row.index % 3]
      const roleColors = {
        Admin: "text-red-600 bg-red-50",
        Manager: "text-yellow-600 bg-yellow-50", 
        User: "text-gray-600 bg-gray-50"
      }
      return (
        <span className={`px-2 py-1 rounded text-sm ${roleColors[role as keyof typeof roleColors]}`}>
          {role}
        </span>
      )
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const user = row.original
      return (
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => window.handleUserView?.(user)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye className="h-4 w-4 text-gray-500" />
          </button>
          <button 
            onClick={() => window.handleUserEdit?.(user)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Edit className="h-4 w-4 text-gray-500" />
          </button>
          <button 
            onClick={() => window.handleUserDelete?.(user._id || user.id)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </button>
        </div>
      )
    },
  },
]