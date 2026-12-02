# W3-01 · Development environment

Đọc lockfile và phiên bản Node của nhóm. Nếu có package-lock.json chạy npm ci, sau đó npm run dev, npm run lint và npm run build. Ghi phiên bản, URL local và log từng lệnh. Không ghi giá trị biến bí mật.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Kết quả thực thi baseline 25/12/2026
- Node 24.24.0, npm 11.21.3; nguồn f082019.
- `npm ci` (cache cục bộ): PASS, 245 packages.
- `npm run build`: PASS, Vite 8.0.1, 2737 modules; cảnh báo bundle JS ~1.97 MB (gzip 548 KB).
- `npm run lint`: FAIL, 6 errors và 4 warnings trong mã nguồn có sẵn. Xem [defect log](../W5/bugs.md).
- Môi trường backend và cả flow có đăng nhập chưa kiểm chứng; không coi build là E2E.

## Chạy lại sau bản sửa frontend 25/12 (W3-01)
- npm ci PASS; npm run lint exit 0, không còn lỗi; còn 4 cảnh báo hook dependency.
- npm run build PASS, cảnh báo kích thước bundle vẫn tồn tại.
- npm test PASS 4/4 unit tests. Chưa chạy trình duyệt hoặc tích hợp backend.
