/**
 * Repositorio abstracto de usuarios (Interface/Abstracción)
 * Dependency Inversion Principle (DIP): Depender de abstracciones, no de implementaciones concretas
 */
export class UserRepository {
  /**
   * @throws {Error} Si no se implementa
   * @returns {Promise<User>}
   */
  async getRandomUser() {
    throw new Error('Method not implemented')
  }

  /**
   * @throws {Error} Si no se implementa
   * @param {number} count
   * @returns {Promise<User[]>}
   */
  async getRandomUsers(count) {
    throw new Error('Method not implemented')
  }
}
