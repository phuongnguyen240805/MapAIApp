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

## Lần theo lỗi US-06 từ giao diện đến API

1. Tái hiện trên `/map` bằng tài khoản thử thường. Ghi thao tác trước đó là bấm ghim, mở từ AI hay mở panel chỉ đường, điểm đầu được gõ hay đã chọn, quyền GPS và `sessionStorage.user_location` có dữ liệu thử hay không. Ghi SHA và bộ môi trường trước khi sửa. [MapPage](../../../src/pages/MapPage.jsx) · [MapLibreView](../../../src/components/MapLibreView.jsx)
2. Trong `DirectionsPanel`, phân biệt `originQuery`/`destQuery` là chuỗi hiển thị với `origin`/`destination` là đối tượng điểm. Tìm đường dựa trên tọa độ đã chọn. So `lastRequestRef` khi đổi điểm hoặc đổi `travelMode`. Snapshot gọi Nominatim từ panel để gợi ý điểm nhập tay, khác API `/map/search` dùng trong `SearchBar`. [DirectionsPanel](../../../src/components/DirectionsPanel.jsx)
3. Theo `onRouteSelected` tới `MapLibreView` và `fetchRoute`. Dữ liệu JSON gửi `startLat`, `startLng`, `endLat`, `endLng` và `mode`. Tọa độ GeoJSON và API MapLibre dùng thứ tự `[lng, lat]`. Khi báo sai tuyến, đối chiếu cả tên hiển thị, hai điểm chọn, payload và hình học được vẽ. [mapServices](../../../src/services/mapServices.js) · [Hợp đồng API](../../../docs/mapai-scrum/W3/api.md)
4. Chọn phạm vi sửa từ vị trí phát sinh khác biệt. Nếu state điểm sai, giữ service hiện có và sửa chỗ lấy dữ liệu. Nếu API trả lỗi hoặc contract khác tài liệu, kèm status và payload đã ẩn thông tin để kiểm cùng người phụ trách backend. Nếu chỉ vẽ sai đích, kiểm thứ tự tọa độ và lớp tuyến trong `MapLibreView`.
5. Chạy phép kiểm cùng lớp bị sửa. `npm test` kiểm payload và lỗi cổng API bằng fixture. Để xác nhận BR-04, thử thêm bằng browser với hồ sơ sạch, từ chối GPS, nhập điểm thủ công, chọn gợi ý rồi mở tuyến. Ghi riêng kết quả có dùng API thật và trạng thái render. [TC-06-A/B](../../../docs/mapai-scrum/W4/cases.md#tc-06-a)

### Gói bàn giao một lỗi

| Trường | Nội dung cần có |
|---|---|
| Tái hiện | URL hoặc route, SHA, trình duyệt, trạng thái phiên, điểm đầu/đích và điều kiện quyền GPS. |
| Cơ chế lỗi | File và callback đầu tiên có giá trị sai, kỳ vọng theo TC, log hoặc ảnh đã ẩn dữ liệu nhạy cảm. |
| Phạm vi sửa | File thay đổi, tác động tới các đường vào như ghim, AI hoặc panel trực tiếp, và hợp đồng cần giữ. |
| Xác minh | Lệnh, kết quả thật, ca nhánh lỗi và nhánh thành công, giới hạn fixture hoặc bản tích hợp. |
