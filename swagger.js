const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Restaurant API',
      version: '1.0.0',
      description: 'A comprehensive API for restaurant management system including user management, food ordering, delivery, and admin functionalities.',
      contact: {
        name: 'API Support',
        email: 'support@restaurant.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            user_firstname: {
              type: 'string',
              description: 'User first name (Persian characters only)',
              minLength: 3,
              maxLength: 20
            },
            user_lastname: {
              type: 'string',
              description: 'User last name (Persian characters only)',
              minLength: 3,
              maxLength: 20
            },
            phone: {
              type: 'string',
              description: 'Phone number (11 digits starting with 09)',
              pattern: '^09\\d{9}$'
            },
            password: {
              type: 'string',
              description: 'Password (8-32 characters, English letters and numbers only)',
              minLength: 8,
              maxLength: 32
            }
          }
        },
        Address: {
          type: 'object',
          properties: {
            link2: {
              type: 'string',
              description: 'Location coordinates'
            },
            address_title: {
              type: 'string',
              description: 'Address title'
            },
            address_detail: {
              type: 'string',
              description: 'Detailed address'
            }
          }
        },
        Comment: {
          type: 'object',
          properties: {
            comment: {
              type: 'string',
              description: 'Comment text'
            },
            rating: {
              type: 'number',
              description: 'Rating (1-5)',
              minimum: 1,
              maximum: 5
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './app.js'] // Path to the API routes
};

const specs = swaggerJsdoc(options);

module.exports = specs; 