/**
 * Caso de uso: Obtener un usuario aleatorio
 * Single Responsibility Principle: Solo se encarga de orquestar la obtención de un usuario
 */
export class GetRandomUser {
  /**
   * @param {UserRepository} userRepository - Inyección de dependencia
   */
  constructor(userRepository) {
    this.userRepository = userRepository
  }

  /**
   * Ejecuta el caso de uso
   * @returns {Promise<User>}
   */
  async execute() {
    try {
      return await this.userRepository.getRandomUser()
    } catch (error) {
      throw new Error(`Failed to get random user: ${error.message}`)
    }
  }
}
