import { test, expect } from '@playwright/test';
import UsersAPI from '../../api/endpoints/users-api.js';
import Helpers from '../../utils/helpers.js';
import { 
  testUsers, 
  invalidUsers, 
  userCreationData, 
  userUpdateData, 
  getRandomUser 
} from './users-data.js';

let usersAPI;
let createdUserId;

test.describe('Users API Tests', () => {
  test.beforeEach(async () => {
    usersAPI = new UsersAPI();
  });

  test.afterEach(async () => {
    await usersAPI.dispose();
  });

  test.describe('GET Operations', () => {
    test('should get all users', async () => {
      const response = await usersAPI.getAllUsers();
      
      await Helpers.validateResponse(response, 200);
      
      const users = await response.json();
      expect(Array.isArray(users)).toBeTruthy();
      expect(users.length).toBeGreaterThan(0);
    });

    test('should get user by valid ID', async () => {
      // First get all users to have a valid ID
      const allUsersResponse = await usersAPI.getAllUsers();
      const users = await allUsersResponse.json();
      const testUserId = users[0].id;

      const response = await usersAPI.getUserById(testUserId);
      
      await Helpers.validateResponse(response, 200);
      
      const user = await response.json();
      expect(user.id).toBe(testUserId);
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
    });

    test('should return 404 for non-existent user ID', async () => {
      const response = await usersAPI.getUserById(99999);
      expect(response.status()).toBe(404);
    });
  });

  test.describe('POST Operations', () => {
    for (const data of userCreationData) {
      test(`should create a new user - ${data.testCase}`, async () => {
        const response = await usersAPI.createUser(data.userData);
        
        // Note: jsonplaceholder returns 201 for created but doesn't actually create
        await Helpers.validateResponse(response, 201);
        
        const createdUser = await response.json();
        expect(createdUser).toHaveProperty('id');
        expect(createdUser.name).toBe(data.userData.name);
        expect(createdUser.email).toBe(data.userData.email);

        // Store created user ID for cleanup
        createdUserId = createdUser.id;
      });
    }

    test('should not create user with invalid data', async () => {
      const invalidUser = invalidUsers[0];
      
      // This should throw an error due to validation
      await expect(usersAPI.createUser(invalidUser))
        .rejects
        .toThrow();
    });
  });

  test.describe('PUT Operations', () => {
    test.beforeEach(async () => {
      // Create a user to update (mock since jsonplaceholder doesn't persist)
      const newUser = getRandomUser();
      const createResponse = await usersAPI.createUser(newUser);
      const createdUser = await createResponse.json();
      createdUserId = createdUser.id;
    });

    test.afterEach(async () => {
      // Cleanup created user
      if (createdUserId) {
        await usersAPI.deleteUser(createdUserId);
      }
    });

    for (const data of userUpdateData) {
      test(`should update user - ${data.testCase}`, async () => {
        const updateData = { ...getRandomUser(), [data.updateField]: data.newValue };
        
        const response = await usersAPI.updateUser(createdUserId, updateData);
        
        await Helpers.validateResponse(response, 200);
        
        const updatedUser = await response.json();
        expect(updatedUser[data.updateField]).toBe(data.newValue);
      });
    }
  });

  test.describe('DELETE Operations', () => {
    test('should delete an existing user', async () => {
      const response = await usersAPI.deleteUser(1);
      
      await Helpers.validateResponse(response, 200);
    });
  });

  test.describe('Data Validation Tests', () => {
    test('should find user by email', async () => {
      const allUsersResponse = await usersAPI.getAllUsers();
      const users = await allUsersResponse.json();
      const testUser = users[0];

      const foundUser = await usersAPI.getUserByEmail(testUser.email);
      expect(foundUser).toBeDefined();
      expect(foundUser.email).toBe(testUser.email);
    });

    test('should validate user data structure', async () => {
      const response = await usersAPI.getAllUsers();
      const users = await response.json();
      
      const user = users[0];
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('username');
      expect(typeof user.id).toBe('number');
      expect(typeof user.name).toBe('string');
    });
  });
});