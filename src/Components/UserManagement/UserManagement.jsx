import React from 'react'

const UserManagement = () => {
      const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Customer', joined: '2025-10-15' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Customer', joined: '2025-09-20' },
      { id: 3, name: 'Admin User', email: 'admin@trendshop.com', role: 'Admin', joined: '2025-01-01' }
    ];
  return (
    <div data-name="user-management" data-file="components/UserManagement.js">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">User Management</h1>
          <button className="btn-primary">Add New User</button>
        </div>

        <div className="overflow-hidden bg-white shadow-md rounded-xl">
          <table className="w-full">
            <thead className="bg-[var(--bg-light)]">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-left">Name</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Email</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Role</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Joined</th>
                <th className="px-6 py-3 text-sm font-semibold text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="px-6 py-4">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      user.role === 'Admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">{user.joined}</td>
                  <td className="px-6 py-4">
                    <button className="mr-3 text-blue-600 hover:text-blue-800">Edit</button>
                    <button className="text-red-600 hover:text-red-800">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
  )
}

export default UserManagement;