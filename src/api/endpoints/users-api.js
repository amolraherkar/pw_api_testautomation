import BaseAPI from '../base-api.js';
import User from '../models/user-model.js';

class UsersAPI extends BaseAPI {
  constructor() {
    super();
    this.endpoint = '/users';
  }

  async getAllUsers() {
    return await this.get(this.endpoint);
  }

  async getUserById(userId) {
    return await this.get(`${this.endpoint}/${userId}`);
  }

  async createUser(userData) {
    const user = new User(userData);
    user.validate();
    return await this.post(this.endpoint, user.toJSON());
  }

  async updateUser(userId, userData) {
    const user = new User(userData);
    return await this.put(`${this.endpoint}/${userId}`, user.toJSON());
  }

  async deleteUser(userId) {
    return await this.delete(`${this.endpoint}/${userId}`);
  }

  async getUserByEmail(email) {
    const response = await this.getAllUsers();
    const users = await response.json();
    return users.find(user => user.email === email);
  }
}

export default UsersAPI;