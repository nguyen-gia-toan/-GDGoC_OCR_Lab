function validate(schema) {
  return (req, res, next) => {
    // TODO: kiểm tra req.file và validate req.body bằng schema, trả 400 nếu lỗi
    next();
  };
}

module.exports = { validate };
