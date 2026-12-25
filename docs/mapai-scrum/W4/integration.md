# W4-02 · Integrated frontend and backend

Tìm địa điểm, lưu, tải lại rồi bỏ lưu. Ghi URL môi trường, phiên bản FE/BE, phản hồi và ảnh trạng thái khi mất mạng.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Phạm vi đã kiểm tra

[Bộ test fixture](../../../tests/map-api.test.js) gọi service và HTTP client thật trong MapAIApp với `fetch` giả lập. Đã kiểm request tìm kiếm, request định tuyến và nhánh lỗi của định tuyến/AI. [Hợp đồng mã nguồn backend](../W3/api.md) cho thấy path tương ứng trong MapAi_test. Để nghiệm thu tích hợp thật, ghi SHA hai phía và chạy lại trên môi trường được nhóm xác nhận. Luồng yêu thích của FR07 tiếp tục chờ triển khai.
