import BaseAPI from '../base-api.js';
import Post from '../models/post-model.js';

class PostsAPI extends BaseAPI {
  constructor() {
    super();
    this.endpoint = '/posts';
  }

  async getAllPosts() {
    return await this.get(this.endpoint);
  }

  async getPostById(postId) {
    return await this.get(`${this.endpoint}/${postId}`);
  }

  async getPostsByUserId(userId) {
    return await this.get(`${this.endpoint}?userId=${userId}`);
  }

  async createPost(postData) {
    const post = new Post(postData);
    post.validate();
    return await this.post(this.endpoint, post.toJSON());
  }

  async updatePost(postId, postData) {
    const post = new Post(postData);
    return await this.put(`${this.endpoint}/${postId}`, post.toJSON());
  }

  async deletePost(postId) {
    return await this.delete(`${this.endpoint}/${postId}`);
  }
}

export default PostsAPI;