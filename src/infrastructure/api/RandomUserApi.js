import { UserRepository } from '../../domain/repositories/UserRepository.js'
import { User } from '../../domain/entities/User.js'
import { HttpClient } from './HttpClient.js'

/**
 * Implementación concreta del repositorio de usuarios usando RandomUser API
 * Dependency Inversion Principle: Implementa la abstracción UserRepository
 * Open/Closed Principle: Abierto para extensión, cerrado para modificación
 */
export class RandomUserApi extends UserRepository {
  constructor() {
    super()
    this.httpClient = new HttpClient('https://randomuser.me')
    this.endpoint = '/api/'
  }

  /**
   * Obtiene un usuario aleatorio
   * @returns {Promise<User>}
   */
  async getRandomUser() {
    const data = await this.httpClient.get(this.endpoint)
    return this._mapToUser(data.results[0])
  }

  /**
   * Obtiene múltiples usuarios aleatorios
   * @param {number} count - Cantidad de usuarios a obtener
   * @returns {Promise<User[]>}
   */
  async getRandomUsers(count = 1) {
    const data = await this.httpClient.get(this.endpoint, { results: count })
    return data.results.map(user => this._mapToUser(user))
  }

  /**
   * Mapea la respuesta de la API a la entidad del dominio
   * @private
   */
  _mapToUser(apiUser) {
    return new User(apiUser)
  }
}
