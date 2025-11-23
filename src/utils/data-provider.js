import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class DataProvider {
  static loadJSON(fileName) {
    const filePath = path.join(__dirname, '../../test-data', fileName);
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`Failed to load test data from ${filePath}: ${error.message}`);
    }
  }

  static getTestData(dataSet) {
    return this.loadJSON('test-data.json')[dataSet];
  }

  static *generateTestData(dataArray) {
    for (const data of dataArray) {
      yield data;
    }
  }

  static getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  static generateRandomEmail() {
    return `test${Date.now()}@example.com`;
  }

  static generateRandomString(length = 10) {
    return Math.random().toString(36).substring(2, length + 2);
  }
}

export default DataProvider;