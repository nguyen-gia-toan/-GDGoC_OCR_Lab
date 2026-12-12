const axios = require("axios");
const { OCR_API_KEY } = require("../config/env");

// TODO: gọi POST https://api.ocr.space/parse/image (header apikey, timeout, retry, xử lý 429)
async function callOcrApi(fileBuffer, originalName, language = "eng") {
  const err = new Error("callOcrApi is not implemented yet");
  err.statusCode = 501;
  throw err;
}

module.exports = { callOcrApi };
