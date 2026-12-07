# Kiến trúc đề xuất và thiết kế dữ liệu
package.json của MapAI_FE có React 19, Vite 8 và MapLibre. Phần dịch vụ dưới đây dựa trên PAD, cần đối chiếu backend trước triển khai.

```mermaid
flowchart TD
 UI["React và MapLibre"] --> U["Tìm, chọn, lưu và chỉ đường"]
 UI --> T["Dịch vụ bản đồ nền"]
 U --> A["API MapAI"]
 A --> D["PostgreSQL"]
 A --> S["Tìm địa điểm và định tuyến"]
 A --> G["Trợ lý AI"]
```

```mermaid
erDiagram
 USERS ||--o{ FAVORITES : saves
 PLACES ||--o{ FAVORITES : references
 USERS {
 uuid id PK
 string email UK
 }
 PLACES {
 string canonical_id PK
 string name
 string source
 decimal latitude
 decimal longitude
 }
 FAVORITES {
 uuid user_id PK,FK
 string canonical_id PK,FK
 timestamp created_at
 }
```

|Bảng|Ràng buộc và ý nghĩa|
|---|---|
|users|id là định danh tài khoản. Email chuẩn hóa và duy nhất. Chốt phương thức xác thực trước khi mở rộng.|
|places|canonical_id gồm nguồn và ID ngoài. Tên không dùng làm khóa. Vĩ độ từ −90 đến 90, kinh độ từ −180 đến 180.|
|favorites|Khóa ghép ngăn lưu trùng. Hai khóa ngoại tham chiếu users.id và places.canonical_id. created_at ghi thời điểm lưu theo UTC.|

## Hợp đồng dự kiến
GET /places?q=... trả items và sourceStatus. PUT /me/favorites/{id} lưu lặp an toàn, DELETE cùng URL bỏ lưu. Máy chủ lấy chủ sở hữu từ phiên đã xác thực. Nếu chưa đăng nhập trả 401, giao diện giữ hành động chờ. Chỉ tạo tham chiếu OSM khi cần lưu. Đối chiếu với backend trước khi dùng endpoint.

## Lưu ý về baseline đã nhập
ERD trên là thiết kế đề xuất, không phải schema đã triển khai. [API client đối chiếu code](../W3/api.md) sử dụng /location, /map/search, /map/direction và /ai/ask; không khẳng định endpoint /places hay /me/favorites đã tồn tại.

## Kiến trúc đối chiếu trong code

| Phạm vi | Quan sát tĩnh |
|---|---|
| MapAIApp frontend | React Router và `ProtectedRoute` kiểm màn hình theo phiên. `MapPage` điều phối UI bản đồ, chat và chỉ đường. `src/services` chuyển yêu cầu tới `VITE_API_BASE_URL`. `MapLibreView` tải bản đồ nền riêng |
| Backend tham chiếu MapAi_test | [Kiến trúc tại 88f4b63](https://github.com/PhamCongPhu123/MapAi_test/blob/88f4b63/ARCHITECTURE.md) và .NET solution liệt kê lớp API, Application, Domain, Infrastructure. Đọc [MapAIContext](https://github.com/PhamCongPhu123/MapAi_test/blob/88f4b63/MapAI_BE-main/src/MapAI.Infrastructure/Persistence/MapAIContext.cs) và [migration Places & Reviews](https://github.com/PhamCongPhu123/MapAi_test/blob/88f4b63/MapAI_BE-main/src/MapAI.Infrastructure/Persistence/Migrations/20261108092824_AddCommunityPlacesAndReviews.cs) để kiểm schema phiên bản ấy |

```mermaid
erDiagram
 USERS ||--o{ ACCOUNT_TOKENS : has
 USERS o|--o{ LOCATIONS : submits
 USERS o|--o{ LOCATIONS : moderates
 USERS ||--o{ LOCATION_REVIEWS : writes
 LOCATIONS ||--o{ LOCATION_REVIEWS : receives
```

Email có chỉ mục duy nhất. Một người viết tối đa một review cho mỗi địa điểm theo khóa duy nhất `(LocationId, UserId)`, rating từ 1 đến 5. Hai khóa người gửi và người duyệt trên Location có thể rỗng. Đây là schema mã nguồn của repo tham chiếu. Trạng thái migration và DB ở môi trường dự thi cần xác minh qua môi trường chạy.
