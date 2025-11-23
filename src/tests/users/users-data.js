import DataProvider from '../../utils/data-provider.js';
import Helpers from '../../utils/helpers.js';

const usersData = DataProvider.loadJSON('users.json');

const testUsers = usersData.validUsers;
const invalidUsers = usersData.invalidUsers;

// Data provider for parameterized tests
export const userCreationData = [
  { testCase: 'Create user with valid data', userData: testUsers[0], expectedStatus: 201 },
  { testCase: 'Create user with another valid dataset', userData: testUsers[1], expectedStatus: 201 }
];

export const userUpdateData = [
  { testCase: 'Update user name', updateField: 'name', newValue: 'Updated Name' },
  { testCase: 'Update user email', updateField: 'email', newValue: 'updated@example.com' }
];

export { testUsers, invalidUsers };

export const getRandomUser = () => Helpers.generateRandomUser();