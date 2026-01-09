import axios from 'axios'

/**
 * Cliente HTTP genérico
 * Single Responsibility Principle (SRP): Solo se encarga de hacer peticiones HTTP
 */
export class HttpClient {
  constructor(baseURL = '') {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  async get(url, params = {}) {
    const response = await this.client.get(url, { params })
    return response.data
  }

  async post(url, data = {}) {
    const response = await this.client.post(url, data)
    return response.data
  }

  async put(url, data = {}) {
    const response = await this.client.put(url, data)
    return response.data
  }

  async delete(url) {
    const response = await this.client.delete(url)
    return response.data
  }
}
