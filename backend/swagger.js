const swaggerAutogen = require('swagger-autogen')();
const endpointsFiles = ['./app.js']; // The file where your Express app is defined

const doc = {
    info: {
        title: 'Express API with Swagger',
        description: 'This is a simple express API with Swagger',
    },
    host: 'localhost:3000',
    schemes: ['http'],
};

const outputFile = './swagger-output.json';

const generateSwaggerDoc = async () => {
    await swaggerAutogen(outputFile, endpointsFiles, doc);
    console.log('Swagger documentation generated successfully.');
};

module.exports = generateSwaggerDoc;