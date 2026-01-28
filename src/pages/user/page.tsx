import { userColumns, User } from "./column"
import { DataTable } from "../../components/customUi/data-table"
import { Pagination } from "../../components/customUi/pagination"
import { AddUserDialog } from "../../components/user/AddUserDialog"
import { EditUserDialog } from "../../components/user/EditUserForm"
import { ViewUserDialog } from "../../components/user/ViewUserForm"
import { useEffect, useState } from "react"
import { toast } from 'sonner'

async function getUserData(page: number = 1, limit: number = 10): Promise<{users: User[], total: number}> {
  try {
    const response = await fetch(`http://localhost:3000/api/users`)
    const data = await response.json()
    if (data.message) toast.success(data.message)
    return { users: data, total: data.length }
  } catch (error) {
    console.error('API Error:', error)
    toast.error('Failed to load users')
    return { users: [], total: 0 }
  }
}

export default function UsersPage() {
  const [data, setData] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalRows, setTotalRows] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [showViewForm, setShowViewForm] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [viewingUser, setViewingUser] = useState<User | null>(null)

  useEffect(() => {
    // Make functions available globally for column actions
    window.handleUserView = handleUserView
    window.handleUserEdit = handleUserEdit
    window.handleUserDelete = handleUserDelete
    
    getUserData(currentPage, itemsPerPage)
      .then(result => {
        setData(result.users)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
      })
      .finally(() => setLoading(false))
  }, [currentPage, itemsPerPage])

  const handleRowsPerPageChange = (newRowsPerPage: number) => {
    setItemsPerPage(newRowsPerPage)
    setCurrentPage(1)
  }

  const handleAddUser = async (userData: any) => {
    try {
      console.log('Adding user:', userData)
      const response = await fetch('http://localhost:3000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: userData.firstName,
          lastName: userData.lastName,
          age: Number(userData.age),
          gender: userData.gender,
          email: userData.email,
          phone: userData.phone,
          dateOfBirth: userData.birthDate
        })
      })
      
      const data = await response.json()
      console.log('Response status:', response.status)
      
      if (response.ok) {
        const result = await getUserData(currentPage, itemsPerPage)
        setData(result.users)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
        if (data.message) toast.success(data.message)
      } else {
        console.error('Failed to add user:', data)
        if (data.message) toast.error(data.message)
      }
    } catch (error) {
      console.error('Error adding user:', error)
      toast.error('Error adding user')
    }
  }

  const handleUserView = (user: User) => {
    setViewingUser(user)
    setShowViewForm(true)
  }

  const handleUserEdit = (user: User) => {
    setEditingUser(user)
    setShowEditForm(true)
  }

  const handleUserUpdate = async (userData: any) => {
    try {
      console.log('Updating user:', userData)
      const userId = userData._id || userData.id
      const response = await fetch(`http://localhost:3000/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: userData.firstName,
          lastName: userData.lastName,
          age: Number(userData.age),
          gender: userData.gender,
          email: userData.email,
          phone: userData.phone,
          dateOfBirth: userData.birthDate
        })
      })
      
      const data = await response.json()
      console.log('Response status:', response.status)
      
      if (response.ok) {
        const result = await getUserData(currentPage, itemsPerPage)
        setData(result.users)
        setTotalRows(result.total)
        setTotalPages(Math.ceil(result.total / itemsPerPage))
        if (data.message) toast.success(data.message)
      } else {
        console.error('Failed to update user:', data)
        if (data.message) toast.error(data.message)
      }
    } catch (error) {
      console.error('Error updating user:', error)
      toast.error('Error updating user')
    }
  }

  const handleUserDelete = async (userId: number | string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        console.log('Deleting user:', userId)
        const response = await fetch(`http://localhost:3000/api/users/${userId}`, {
          method: 'DELETE'
        })
        
        const data = await response.json()
        console.log('Response status:', response.status)
        
        if (response.ok) {
          const result = await getUserData(currentPage, itemsPerPage)
          setData(result.users)
          setTotalRows(result.total)
          setTotalPages(Math.ceil(result.total / itemsPerPage))
          if (data.message) toast.success(data.message)
        } else {
          console.error('Failed to delete user:', data)
          if (data.message) toast.error(data.message)
        }
      } catch (error) {
        console.error('Error deleting user:', error)
        toast.error('Error deleting user')
      }
    }
  }

  if (loading) {
    return <div className="container mx-auto py-10">Loading...</div>
  }

  return (
    <div className="container mx-auto py-10 px-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search by first name..."
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <AddUserDialog onSubmit={handleAddUser} />
        </div>
      </div>
      <DataTable columns={userColumns} data={data} />
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalRows={totalRows}
        rowsPerPage={itemsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
      <EditUserDialog 
        user={editingUser}
        isOpen={showEditForm}
        onClose={() => {
          setShowEditForm(false)
          setEditingUser(null)
        }}
        onSubmit={handleUserUpdate}
      />
      <ViewUserDialog 
        user={viewingUser}
        isOpen={showViewForm}
        onClose={() => {
          setShowViewForm(false)
          setViewingUser(null)
        }}
      />
    </div>
  )
}