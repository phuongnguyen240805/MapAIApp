# W4-01 · Core MVP features

Đối chiếu US-02 đến US-08. Mỗi story cần link màn hình, PR, SHA và kết quả TC tương ứng.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Trace phần triển khai hiện có
| FR | Mã nguồn FE | Kết luận |
|---|---|---|
| FR01 | src/pages/MapPage.jsx, src/components/MapLibreView.jsx | Có code; map cần cấu hình thực |
| FR02 | src/components/SearchBar.jsx, SearchSuggestions.jsx, src/services/mapServices.js | Có code; tích hợp chưa chạy |
| FR03 | src/components/PlaceDetailPanel.jsx, src/services/locationService.js | Có code; dữ liệu backend chưa chạy |
| FR04 | src/pages/MapPage.jsx, src/services/aiService.js | Có client gọi /ai/ask; chưa xác minh Gemini/backend |
| FR05 | src/components/DirectionsPanel.jsx, src/services/mapServices.js | Có code gọi route; chưa chạy |
| FR06 | src/pages/Login.jsx, Register.jsx, src/context/AuthContext.jsx | Có code; bảo mật server chưa xác minh |
| FR07 | src/App.jsx không có /saved | Chưa chứng minh luồng yêu thích trong repo này |
| Mở rộng | Admin pages, source docs | Có code FE; không tự tính vào MVP nếu PO chưa duyệt |
