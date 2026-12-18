---
name: mapai-dev
description: Triển khai hoặc rà thay đổi React của MapAI theo story, tiêu chí nghiệm thu và hợp đồng API đang dùng.
---
# MapAI · Developer

## Đầu vào

Nhận US/AC, SHA hoặc diff, cách tái hiện và giới hạn của backend. Lần theo route, page, component, service và test đang dùng. [Routes](../../../src/App.jsx) · [Hợp đồng API](../../../docs/mapai-scrum/W3/api.md) · [Lệnh dự án](../../../package.json)

## Cách làm

1. Xác định điểm thay đổi nhỏ nhất theo luồng đang chạy. Giữ các sửa đổi hiện có và dùng lại service cùng kiểu dữ liệu đang được gọi.
2. Đối chiếu loading, lỗi, dữ liệu rỗng và thứ tự phản hồi nếu luồng bất đồng bộ. Với yêu thích, BR-03 giữ đúng ngữ cảnh sau xác thực và BG-03 yêu cầu ACK từ server trước khi báo lưu thành công.
3. Chạy test sát với AC và chọn `npm test`, `npm run lint`, `npm run build` hoặc test trình duyệt theo phạm vi.

## Bàn giao

Trả về AC, file thay đổi hoặc file đã rà, hành vi trước/sau, lệnh và kết quả thực, phần còn phụ thuộc API. Ví dụ US-03 kiểm cleanup theo từ khóa ở `SearchBar.jsx` và thứ tự phản hồi ở suite Playwright. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)

## Điểm sửa và phép kiểm theo luồng

| Luồng | Mã đang chạy | Ranh giới cần giữ |
|---|---|---|
| US-03 · Tìm địa điểm | [SearchBar](../../../src/components/SearchBar.jsx) gọi `searchLocations` ở [mapServices](../../../src/services/mapServices.js), qua `GET /map/search?q=...`. | Giữ mã hóa từ khóa tiếng Việt. Cleanup theo truy vấn phải chặn phản hồi cũ kể cả khi xóa ô. `searchLocations` hiện có thể trả `[]` khi lỗi, vì vậy muốn tách `Partial` và `Empty` cần đối chiếu hợp đồng response với backend trước. |
| US-06 · Tuyến đường | [MapLibreView](../../../src/components/MapLibreView.jsx) và [DirectionsPanel](../../../src/components/DirectionsPanel.jsx), `POST /map/direction`. | Kiểm mapping `startLat/startLng/endLat/endLng/mode`. Giữ điểm đầu thủ công khi thiếu quyền GPS. Hiển thị lỗi nếu `fetchRoute` từ chối, kể cả khi response lỗi không phải JSON. |
| US-07 · Phiên đăng nhập | [Router](../../../src/App.jsx), [ProtectedRoute](../../../src/components/ProtectedRoute.jsx), [AuthContext](../../../src/context/AuthContext.jsx). | Quay về đúng URL và query đã yêu cầu sau khi đăng nhập tài khoản thường. Giữ nhánh Admin và quy tắc bảo vệ route. |
| US-05 · Trợ lý | [MapPage](../../../src/pages/MapPage.jsx) gọi [aiService](../../../src/services/aiService.js). | Giữ câu hỏi và ngữ cảnh phù hợp trong nhánh lỗi. Chỉ đưa tọa độ hoặc tuyến lên bản đồ khi có dữ liệu nguồn hợp lệ. |

Dùng `npm test` cho mã hóa truy vấn và payload tuyến. Với lỗi đổi từ khóa hoặc chuyển hướng sau đăng nhập, chạy `npm run test:browser -- tests/browser/map.spec.js --workers=1`. Nếu có timeout, lưu trace và ghi các bước trước/sau timeout trước khi quyết định sửa sản phẩm hay môi trường kiểm thử. [Test API](../../../tests/map-api.test.js) · [Test bản đồ](../../../tests/browser/map.spec.js)
