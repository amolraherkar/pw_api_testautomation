export class User {
    constructor(data = {}) {
      this.id = data.id || null;
      this.name = data.name || '';
      this.email = data.email || '';
      this.username = data.username || '';
      this.phone = data.phone || '';
      this.website = data.website || '';
      this.address = data.address || {};
      this.company = data.company || {};
    }
  
    validate() {
      const errors = [];
      
      if (!this.name) errors.push('Name is required');
      if (!this.email) errors.push('Email is required');
      if (!this.username) errors.push('Username is required');
      
      if (errors.length > 0) {
        throw new Error(`User validation failed: ${errors.join(', ')}`);
      }
      
      return true;
    }
  
    toJSON() {
      return {
        name: this.name,
        email: this.email,
        username: this.username,
        phone: this.phone,
        website: this.website,
        address: this.address,
        company: this.company
      };
    }
  }
  
  export default User;