# W3-02 · Repository and project structure

Repo https://github.com/MapAI-Your-AI-Map/MapAI_FE có nhánh mặc định feature/map-api tại lúc kiểm tra. Chạy git ls-files, ghi đường dẫn entry, router, bản đồ, lớp API và thư mục test theo SHA thực tế.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Snapshot đối chiếu 25/12
`src/main.jsx` khởi động React, `src/App.jsx` định tuyến; `src/pages` có Home, MapPage, Explore, Profile, auth và Admin; `src/components` chứa MapLibre, SearchBar, DirectionsPanel, PlaceDetailPanel; `src/services` gọi backend; `src/context` quản lý auth/toast. `src/utils/validators.js` chứa kiểm tra form. `package-lock.json` khóa dependencies.
