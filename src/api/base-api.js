import { request } from '@playwright/test';
import oauthHandler from '../auth/oauth-handler.js';
import logger from '../utils/logger.js';
import environment from '../../config/environments.js';

class BaseAPI {
  constructor() {
    this.context = null;
    this.baseURL = environment.baseURL;
  }

  async initialize() {
    if (!this.context) {
      this.context = await request.newContext({
        baseURL: this.baseURL,
      });
    }
  }

  async get(url, params = {}) {
    await this.initialize();
    const headers = await oauthHandler.getAuthHeaders();
    
    logger.info(`GET Request: ${url}`);
    const response = await this.context.get(url, {
      headers,
      params
    });

    await this.logResponse(response);
    return response;
  }

  async post(url, data = {}) {
    await this.initialize();
    const headers = await oauthHandler.getAuthHeaders();

    logger.info(`POST Request: ${url}`, data);
    const response = await this.context.post(url, {
      headers,
      data
    });

    await this.logResponse(response);
    return response;
  }

  async put(url, data = {}) {
    await this.initialize();
    const headers = await oauthHandler.getAuthHeaders();

    logger.info(`PUT Request: ${url}`, data);
    const response = await this.context.put(url, {
      headers,
      data
    });

    await this.logResponse(response);
    return response;
  }

  async patch(url, data = {}) {
    await this.initialize();
    const headers = await oauthHandler.getAuthHeaders();

    logger.info(`PATCH Request: ${url}`, data);
    const response = await this.context.patch(url, {
      headers,
      data
    });

    await this.logResponse(response);
    return response;
  }

  async delete(url) {
    await this.initialize();
    const headers = await oauthHandler.getAuthHeaders();

    logger.info(`DELETE Request: ${url}`);
    const response = await this.context.delete(url, {
      headers
    });

    await this.logResponse(response);
    return response;
  }

  async logResponse(response) {
    const status = response.status();
    const url = response.url();
    
    logger.info(`Response: ${url} - Status: ${status}`);
    
    if (status >= 400) {
      const responseBody = await response.text();
      logger.error(`Error Response Body: ${responseBody}`);
    }
  }

  async dispose() {
    if (this.context) {
      await this.context.dispose();
      this.context = null;
    }
  }
}

export default BaseAPI;