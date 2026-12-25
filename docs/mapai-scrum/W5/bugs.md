# W5-02 · Defect Log

Mỗi lỗi ghi ID, TC, môi trường, bước tái hiện, kỳ vọng, thực tế, mức ảnh hưởng, người xử lý, PR sửa và retest.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Phát hiện từ lint 25/12 (baseline f082019)
| ID | Mức | Phát hiện | Cách kiểm lại | Trạng thái |
|---|---|---|---|---|
| DEV-01 | Medium | SearchSuggestions xuất cả helper và component, vi phạm fast refresh | npm run lint | Open |
| DEV-02 | Medium | Explore đặt state trực tiếp trong effect | npm run lint | Open |
| DEV-03 | Low | Home, LocationManagement, mapServices có biến chưa dùng | npm run lint | Open |
| DEV-04 | Medium | 4 warning thiếu dependencies trong DirectionsPanel/Admin pages | npm run lint | Open |
| SEC-01 | Medium | validatePassword doc ghi 8 ký tự nhưng code chỉ 6; phía server chưa xác minh | unit test + review auth | Open |
| PERF-01 | Low | Bundle JS vượt cảnh báo 500 kB | npm run build | Open |
