import { useState, useEffect } from 'react'
import { GetRandomUsers } from '../../application/use-cases/GetRandomUsers.js'
import { RandomUserApi } from '../../infrastructure/api/RandomUserApi.js'

/**
 * Hook personalizado para obtener múltiples usuarios aleatorios
 * Single Responsibility Principle: Solo maneja el estado de la petición de múltiples usuarios
 *
 * @returns {{
 *   users: User[],
 *   loading: boolean,
 *   error: string|null,
 *   fetchUsers: function
 * }}
 */
export function useRandomUsers(initialCount = 1) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [count, setCount] = useState(initialCount)

  // Inyección de dependencias
  const userRepository = new RandomUserApi()
  const getRandomUsers = new GetRandomUsers(userRepository)

  const fetchUsers = async (userCount = count) => {
    setLoading(true)
    setError(null)
    try {
      const usersData = await getRandomUsers.execute(userCount)
      setUsers(usersData)
      setCount(userCount)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return {
    users,
    loading,
    error,
    fetchUsers
  }
}
