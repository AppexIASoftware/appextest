import { useState} from 'react'
import { GetRandomUser } from '../../application/use-cases/GetRandomUser.js'
import { RandomUserApi } from '../../infrastructure/api/RandomUserApi.js'

/**
 * Hook personalizado para obtener usuarios aleatorios
 * Single Responsibility Principle: Solo maneja el estado de la petición de usuarios
 *
 * @returns {{
 *   user: User|null,
 *   loading: boolean,
 *   error: string|null,
 *   fetchUser: function
 * }}
 */
export function useRandomUser() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Inyección de dependencias
  const userRepository = new RandomUserApi()
  const getRandomUser = new GetRandomUser(userRepository)

  const fetchUser = async () => {
    setLoading(true)
    setError(null)
    try {
      const userData = await getRandomUser.execute()
      setUser(userData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return {
    user,
    loading,
    error,
    fetchUser
  }
}
