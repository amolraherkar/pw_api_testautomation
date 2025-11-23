import DataProvider from '../../utils/data-provider.js';
import Helpers from '../../utils/helpers.js';

const postsData = DataProvider.loadJSON('posts.json');

const testPosts = postsData.validPosts;

export const postCreationData = [
  { testCase: 'Create post with valid data', postData: testPosts[0], expectedStatus: 201 }
];

export { testPosts };

export const getRandomPost = (userId) => Helpers.generateRandomPost(userId);    