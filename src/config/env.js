const path = require("path");
const dotenv = require("dotenv");

// TODO: đọc PORT và OCR_API_KEY từ file .env

module.exports = {
  PORT: process.env.PORT || 3000,
  OCR_API_KEY: process.env.OCR_API_KEY || "",
};
