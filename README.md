# Lab: Mini OCR Image Reader API

## Mục tiêu

Xây dựng API `POST /ocr` cho phép client gửi lên một file ảnh có chữ kèm thông tin mô tả (`title`, `language`, `email`). Backend sẽ:
1. **File Upload:** Nhận file qua `multipart/form-data`, kiểm tra định dạng (`.jpg`, `.jpeg`, `.png`) và dung lượng (`<= 2MB`).
2. **Validation:** Kiểm tra các trường dữ liệu gửi kèm bằng schema validator (`Zod` / `Pydantic` / `Bean Validation`), trả lỗi thống nhất nếu sai.
3. **Secrets:** Lưu `OCR_API_KEY` trong `.env` (không hardcode, không commit `.env`).
4. **External API:** Gọi `POST https://api.ocr.space/parse/image` kèm header `apikey`, có `timeout`, `retry` khi lỗi tạm thời và xử lý mã `429`.

> **Hướng dẫn làm bài trên khung Starter:** Các chỗ cần hoàn thiện đã được đánh dấu `// TODO` trong `.gitignore`, `src/config/env.js`, `src/services/ocrService.js`, `src/schemas/ocrSchema.js`, `src/middlewares/validate.js` và `src/middlewares/upload.js`.

---

## API Contract

### `POST /ocr`

- **Content-Type:** `multipart/form-data`

#### Input fields

| Trường | Kiểu | Bắt buộc | Quy tắc kiểm tra |
| --- | --- | --- | --- |
| `file` | File | Có | Chỉ nhận `image/jpeg`, `image/png` (`.jpg`, `.jpeg`, `.png`), tối đa `2MB` |
| `title` | Text | Có | Chuỗi từ `3` đến `100` ký tự (sau khi `trim`) |
| `language` | Text | Không | Chỉ nhận `eng`, `vie`, hoặc `auto` (mặc định: `eng`) |
| `email` | Text | Có | Đúng định dạng email |

#### Status Codes

| Status Code | Ý nghĩa |
| --- | --- |
| `200 OK` | Upload, validate và trích xuất chữ từ OCR.space thành công |
| `400 Bad Request` | Thiếu file hoặc dữ liệu metadata không thỏa schema validation |
| `413 Payload Too Large` | Dung lượng file vượt quá `2MB` |
| `415 Unsupported Media Type` | Định dạng file không được hỗ trợ (không phải `.jpg`/`.png`) |
| `429 Too Many Requests` | Vượt giới hạn gọi của OCR.space API |
| `502` / `504` | OCR.space API gặp lỗi hoặc quá thời gian chờ (`timeout`) |
| `500 Internal Server Error` | Lỗi ngoài ý muốn phía server (không lộ stack trace) |

#### Ví dụ Response thành công (`200 OK`)

```json
{
  "title": "Hoa don mua hang",
  "email": "student@gm.uit.edu.vn",
  "language": "vie",
  "file": {
    "originalName": "bill.png",
    "sizeBytes": 245120
  },
  "ocr": {
    "provider": "ocr.space",
    "extractedText": "TONG CONG: 150.000 VND"
  }
}
```

#### Ví dụ Response lỗi Validation (`400 Bad Request`)

```json
{
  "error": "Validation failed",
  "details": [
    { "field": "title", "message": "Title must be at least 3 characters" },
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

---

## Hướng dẫn chạy

1. Cài thư viện:
   ```bash
   cd ocr-lab-api
   npm install
   ```
2. Tạo file `.env` từ `.env.example` và điền `OCR_API_KEY` (đăng ký miễn phí tại [ocr.space/ocrapi](https://ocr.space/ocrapi)):
   ```bash
   cp .env.example .env
   ```
3. Chạy server:
   ```bash
   npm start
   ```

---

## Yêu cầu

- Tạo branch cá nhân từ `starter`, hoàn thiện các phần `// TODO` (hoặc tự dựng theo stack bạn chọn) và mở **Pull Request**.
- **Không commit `.env`**, `node_modules/`, `uploads/`. Bắt buộc có `.env.example` và `.gitignore`.
- Kèm ảnh chụp test cho các case:
  1. Gửi ảnh hợp lệ (`200 OK`)
  2. Gửi thiếu trường / sai email (`400`)
  3. Gửi file sai định dạng hoặc quá `2MB` (`413` / `415`)
