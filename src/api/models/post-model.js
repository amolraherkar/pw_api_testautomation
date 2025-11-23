export class Post {
    constructor(data = {}) {
      this.id = data.id || null;
      this.userId = data.userId || null;
      this.title = data.title || '';
      this.body = data.body || '';
    }
  
    validate() {
      const errors = [];
      
      if (!this.userId) errors.push('UserId is required');
      if (!this.title) errors.push('Title is required');
      if (!this.body) errors.push('Body is required');
      
      if (errors.length > 0) {
        throw new Error(`Post validation failed: ${errors.join(', ')}`);
      }
      
      return true;
    }
  
    toJSON() {
      return {
        userId: this.userId,
        title: this.title,
        body: this.body
      };
    }
  }
  
  export default Post;