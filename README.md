# Playwright API Test Automation Framework

A modular and robust API test automation framework using Playwright with OAuth 2.0 support.

api-test-framework/
├── config/
│   ├── test-config.js          # Playwright configuration
│   └── environments.js         # Environment-specific settings
├── src/
│   ├── auth/
│   │   └── oauth-handler.js    # OAuth 2.0 authentication handler
│   ├── api/
│   │   ├── base-api.js         # Base API class with common methods
│   │   ├── endpoints/          # API endpoint classes
│   │   │   ├── users-api.js
│   │   │   └── posts-api.js
│   │   └── models/             # Data models
│   │       ├── user-model.js
│   │       └── post-model.js
│   ├── utils/                  # Utility classes
│   │   ├── data-provider.js    # Test data management
│   │   ├── helpers.js          # Common helper functions
│   │   └── logger.js           # Logging utility
│   └── tests/
│       ├── setup/
│       │   └── global-setup.js # Global test setup
│       ├── users/              # User-related tests
│       │   ├── users.test.js
│       │   └── users-data.js
│       └── posts/              # Post-related tests
│           ├── posts.test.js
│           └── posts-data.js
├── test-data/                  # JSON test data files
│   ├── users.json
│   └── posts.json
├── package.json
├── playwright.config.js
├── .env                       # Environment variables
└── README.md

## Features

    ✅ OAuth 2.0 Authentication - Complete OAuth 2.0 client credentials flow support

    ✅ CRUD Operations - Full implementation of GET, POST, PUT, DELETE operations

    ✅ ES Module Support - Modern JavaScript ES modules throughout

    ✅ Data-Driven Testing - Parameterized tests with JSON data providers

    ✅ Hooks & Lifecycle - Comprehensive setup/teardown and test hooks

    ✅ Modular Architecture - Clean separation of concerns with reusable components

    ✅ Multi-Environment Support - Development, staging, production configurations

    ✅ Comprehensive Logging - Structured logging with different levels

    ✅ Model Validation - Data models with built-in validation

    ✅ Error Handling - Robust error handling and reporting

## Setup

## Quick Start

1. **Extract the framework** to your desired directory

2. **Install dependencies:**
   ```bash
   cd api-test-framework
   npm install
   npx playwright instal

## 3. Setup Instructions File

**SETUP_INSTRUCTIONS.md**
```markdown

## 4. Test Execution

# Run all tests
npm test

# Run tests with UI
npm run test:headed

# Debug tests
npm run test:debug

# Generate and view reports
npm run report

## Key Notes:

    The framework uses jsonplaceholder.typicode.com as a demo API (no auth required)

    OAuth 2.0 is implemented but uses mock tokens for demo purposes

    To use with real OAuth, update the oauth-handler.js with actual implementation

    All tests are runnable out of the box with the demo API

    The framework is completely modular and extensible
   
## Support

This framework uses:

    Playwright for API testing

    ES Modules for modern JavaScript

    OAuth 2.0 for authentication

    JSON for test data management 

## Prerequisites

    Node.js 16+

    npm or yarn  