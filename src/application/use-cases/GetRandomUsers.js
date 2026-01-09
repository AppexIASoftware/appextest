/**
 * Caso de uso: Obtener múltiples usuarios aleatorios
 * Single Responsibility Principle: Solo se encarga de orquestar la obtención de múltiples usuarios
 */
export class GetRandomUsers {
  /**
   * @param {UserRepository} userRepository - Inyección de dependencia
   */
  constructor(userRepository) {
    this.userRepository = userRepository
  }

  /**
   * Ejecuta el caso de uso
   * @param {number} count - Cantidad de usuarios a obtener
   * @returns {Promise<User[]>}
   */
  async execute(count = 1) {
    try {
      return await this.userRepository.getRandomUsers(count)
    } catch (error) {
      throw new Error(`Failed to get random users: ${error.message}`)
    }
  }
}
