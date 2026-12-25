# W4-04 · Unit and Integration Test Results

Chạy `npm test` ở root bằng Node.js 24.19.0 và npm 11.17.0. Đối chiếu [báo cáo chạy](../W5/test-report.md) trước khi đóng AC.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Unit test bổ sung 25/12/2026
`node --test tests/validators.test.js`: 4/4 ca PASS (email, whitespace, name trim, ngưỡng mật khẩu hiện tại). Các ca này xác nhận hành vi frontend hiện có, không chứng nhận mức bảo mật. Không có integration/backend test đã chạy. Xem test report.

## Retest sau bản sửa frontend (25/12)
4/4 unit tests vẫn PASS. Build PASS và lint exit 0 (0 errors, 4 warnings). Không có integration hoặc E2E đã chạy.

## Retest MapAIApp tại 5111efa

| Lệnh | Kết quả quan sát |
|---|---|
| `npm ci` | Cài 242 package từ lockfile |
| `npm test` | 7/7 PASS. Bốn validator, ba bài kiểm tra service và HTTP client với fixture |
| `npm run lint` | Exit 0, 4 cảnh báo hook cũ |
| `npm run build` | Vite 8.0.1 build thành công. JS chính 1.972 kB trước gzip, cảnh báo chunk vượt 500 kB |

[Test fixtures](../../../tests/map-api.test.js) kiểm mã hóa từ khóa tiếng Việt, dữ liệu tọa độ/phương tiện của định tuyến và phản hồi 503 ở route/AI. Mức kiểm này kết thúc ở ranh giới `fetch` giả lập. Tích hợp với backend thật, hiển thị trên bản đồ và AC đầy đủ cần log từ môi trường chạy.
