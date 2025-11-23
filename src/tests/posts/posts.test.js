import { test, expect } from '@playwright/test';
import PostsAPI from '../../api/endpoints/posts-api.js';
import UsersAPI from '../../api/endpoints/users-api.js';
import Helpers from '../../utils/helpers.js';
import { 
  testPosts, 
  postCreationData, 
  getRandomPost 
} from './posts-data.js';

let postsAPI;
let usersAPI;
let testUserId;
let createdPostId;

test.describe('Posts API Tests', () => {
  test.beforeEach(async () => {
    postsAPI = new PostsAPI();
    usersAPI = new UsersAPI();

    // Get a valid user ID for post creation
    const usersResponse = await usersAPI.getAllUsers();
    const users = await usersResponse.json();
    testUserId = users[0].id;
  });

  test.afterEach(async () => {
    await postsAPI.dispose();
    await usersAPI.dispose();
  });

  test.describe('CRUD Operations', () => {
    test('should create, read, update, and delete a post', async () => {
      // CREATE
      const newPost = getRandomPost(testUserId);
      const createResponse = await postsAPI.createPost(newPost);
      await Helpers.validateResponse(createResponse, 201);
      
      const createdPost = await createResponse.json();
      createdPostId = createdPost.id;
      
      expect(createdPost.title).toBe(newPost.title);
      expect(createdPost.body).toBe(newPost.body);
      expect(createdPost.userId).toBe(testUserId);

      // READ
      const getResponse = await postsAPI.getPostById(createdPostId);
      await Helpers.validateResponse(getResponse, 200);
      
      const retrievedPost = await getResponse.json();
      expect(retrievedPost.id).toBe(createdPostId);

      // UPDATE
      const updatedData = {
        title: 'Updated Post Title',
        body: 'Updated post body content',
        userId: testUserId
      };
      
      const updateResponse = await postsAPI.updatePost(createdPostId, updatedData);
      await Helpers.validateResponse(updateResponse, 200);
      
      const updatedPost = await updateResponse.json();
      expect(updatedPost.title).toBe(updatedData.title);

      // DELETE
      const deleteResponse = await postsAPI.deletePost(createdPostId);
      await Helpers.validateResponse(deleteResponse, 200);
    });

    test('should get posts by user ID', async () => {
      const response = await postsAPI.getPostsByUserId(testUserId);
      
      await Helpers.validateResponse(response, 200);
      
      const posts = await response.json();
      expect(Array.isArray(posts)).toBeTruthy();
      
      // Verify all posts belong to the specified user
      if (posts.length > 0) {
        posts.forEach(post => {
          expect(post.userId).toBe(testUserId);
        });
      }
    });
  });

  test.describe('Data Validation', () => {
    test('should not create post without required fields', async () => {
      const invalidPost = { title: 'Missing required fields' };
      
      await expect(postsAPI.createPost(invalidPost))
        .rejects
        .toThrow();
    });

    test('should validate post data types', async () => {
      const response = await postsAPI.getAllPosts();
      const posts = await response.json();
      
      const post = posts[0];
      expect(typeof post.id).toBe('number');
      expect(typeof post.userId).toBe('number');
      expect(typeof post.title).toBe('string');
      expect(typeof post.body).toBe('string');
    });
  });
});