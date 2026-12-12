const multer = require("multer");

// TODO: cấu hình multer giới hạn 2MB (413) và chỉ nhận image/jpeg, image/png (415)
const upload = multer({
  storage: multer.memoryStorage(),
});

function uploadSingleFile(req, res, next) {
  // TODO: gọi upload.single("file") và xử lý lỗi
  next();
}

module.exports = {
  upload,
  uploadSingleFile,
};
