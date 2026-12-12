const express = require("express");
const { uploadSingleFile } = require("../middlewares/upload");
const { validate } = require("../middlewares/validate");
const { OcrSchema } = require("../schemas/ocrSchema");
const { callOcrApi } = require("../services/ocrService");

const router = express.Router();

async function ocrController(req, res, next) {
  try {
    const { title, email, language } = req.body;
    const { buffer, originalname, size } = req.file;

    const extractedText = await callOcrApi(buffer, originalname, language);

    return res.status(200).json({
      title,
      email,
      language,
      file: {
        originalName: originalname,
        sizeBytes: size,
      },
      ocr: {
        provider: "ocr.space",
        extractedText,
      },
    });
  } catch (error) {
    return next(error);
  }
}

router.post("/ocr", uploadSingleFile, validate(OcrSchema), ocrController);

module.exports = { ocrRoute: router };
