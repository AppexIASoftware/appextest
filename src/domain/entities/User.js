/**
 * Entidad del dominio: User
 * Representa un usuario en el dominio de nuestra aplicación
 */
export class User {
  constructor({
    gender,
    name,
    location,
    email,
    login,
    dob,
    registered,
    phone,
    cell,
    id,
    picture,
    nat
  }) {
    this.gender = gender
    this.name = name
    this.location = location
    this.email = email
    this.login = login
    this.dob = dob
    this.registered = registered
    this.phone = phone
    this.cell = cell
    this.id = id
    this.picture = picture
    this.nat = nat
  }

  get fullName() {
    return `${this.name.title} ${this.name.first} ${this.name.last}`
  }

  get fullAddress() {
    const { street, city, state, country, postcode } = this.location
    return `${street.number} ${street.name}, ${city}, ${state} ${postcode}, ${country}`
  }

  get age() {
    return this.dob.age
  }

  get profilePicture() {
    return this.picture.large
  }

  get username() {
    return this.login.username
  }
}
