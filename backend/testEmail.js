// testEmail.js
require('dotenv').config();
const sendEmail = require('./utils/userEmail.js');

sendEmail('dsmehta4123@gmail.com', [
  { name: "Test Product 1", price: "100" },
  { name: "Test Product 2", price: "200" }
]);
