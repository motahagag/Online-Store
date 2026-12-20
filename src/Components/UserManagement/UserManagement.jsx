import React from 'react'
import { api } from '../../api/client'
import { useI18n } from '../../i18n/useI18n';

const UserManagement = () => {
  const { t } = useI18n();
  const [users, setUsers] = React.useState([])
  const [error, setError] = React.useState('')

  React.useEffect(() => {
    api.users().then(setUsers).catch((err) => setError(err.message))
  }, [])

  const handleDelete = async (id) => {
    if (!confirm(t('Delete this user?'))) return
    try {
      await api.deleteUser(id)
      setUsers((list) => list.filter((u) => u.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div data-name="user-management" data-file="components/UserManagement.js">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t("User Management")}</h1>
        </div>

        {error && <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
        <div className="overflow-hidden bg-white shadow-md rounded-xl">
          <table className="w-full">
            <thead className="bg-[var(--bg-light)]">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-start">{t("Name")}</th>
                <th className="px-6 py-3 text-sm font-semibold text-start">{t("Email")}</th>
                <th className="px-6 py-3 text-sm font-semibold text-start">{t("Role")}</th>
                <th className="px-6 py-3 text-sm font-semibold text-start">{t("Joined")}</th>
                <th className="px-6 py-3 text-sm font-semibold text-start">{t("Actions")}</th>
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
                  <td className="px-6 py-4">{new Date(user.joined).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-800">{t("Delete")}</button>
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