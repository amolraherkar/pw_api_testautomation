export class Logger {
    static info(message, data = null) {
      console.log(`[INFO] ${new Date().toISOString()}: ${message}`);
      if (data) {
        console.log('Data:', JSON.stringify(data, null, 2));
      }
    }
  
    static error(message, error = null) {
      console.error(`[ERROR] ${new Date().toISOString()}: ${message}`);
      if (error) {
        console.error('Error Details:', error);
      }
    }
  
    static warn(message) {
      console.warn(`[WARN] ${new Date().toISOString()}: ${message}`);
    }
  
    static debug(message, data = null) {
      if (process.env.DEBUG === 'true') {
        console.log(`[DEBUG] ${new Date().toISOString()}: ${message}`);
        if (data) {
          console.log('Debug Data:', JSON.stringify(data, null, 2));
        }
      }
    }
  }
  
  export default Logger;