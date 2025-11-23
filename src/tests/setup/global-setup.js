import oauthHandler from '../../auth/oauth-handler.js';

export default async () => {
  console.log('Global setup: Initializing OAuth authentication...');
  
  try {
    await oauthHandler.authenticate();
    console.log('Global setup: OAuth authentication completed successfully');
  } catch (error) {
    console.error('Global setup: OAuth authentication failed', error);
    throw error;
  }
};