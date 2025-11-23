export class Helpers {
    static async validateResponse(response, expectedStatus = 200) {
      const status = response.status();
      if (status !== expectedStatus) {
        const body = await response.text();
        throw new Error(`Expected status ${expectedStatus} but got ${status}. Response: ${body}`);
      }
      return response;
    }
  
    static async parseResponseJSON(response) {
      await this.validateResponse(response);
      return await response.json();
    }
  
    static generateRandomUser() {
      const timestamp = Date.now();
      return {
        name: `Test User ${timestamp}`,
        email: `testuser${timestamp}@example.com`,
        username: `testuser${timestamp}`,
        phone: '1-555-123-4567',
        website: 'example.com'
      };
    }
  
    static generateRandomPost(userId) {
      const timestamp = Date.now();
      return {
        userId: userId,
        title: `Test Post Title ${timestamp}`,
        body: `This is the body of test post ${timestamp}. It contains more detailed content.`
      };
    }
  
    static sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }
  }
  
  export default Helpers;