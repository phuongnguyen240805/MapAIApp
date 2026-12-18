# W6-01 · Final Working Product

## Bản dùng để demo

FE tại `0a70d2d` dùng cùng mã, cấu hình và test với bản `564a9ce`. Ngày 26/12/2026 đã build và kiểm lại bằng Node.js 24.19.0, Vite 8.0.1 và Edge trên Windows. [Mã bản demo cục bộ](https://github.com/phuongnguyen240805/MapAIApp/tree/0a70d2d) · [Hướng dẫn người dùng](../W5/guide.md)

| Kiểm tra | Kết quả ngày 26/12 | Phạm vi |
|---|---|---|
| `npm run build` | Thành công | Bundle JS chính 1,97 MB, còn cảnh báo chunk vượt 500 kB. |
| `npm run lint` | 0 lỗi, 4 cảnh báo | Cảnh báo dependency của React hook ở DirectionsPanel và hai màn hình Admin. |
| `npm test` | 7/7 đạt | Validator và API client với `fetch` giả lập. |
| `npm run test:browser -- --workers=1` | Lượt đầu ngày đạt 5/5. Lượt rà W6 đạt 4/5 do TC-03-B timeout. Một lượt chạy lại bị chặn ở bước chờ Vite. | Ca đăng nhập quay về `/map` và ba viewport prototype đạt ở cả hai lượt đã chạy. Trace lượt 4/5 có phản hồi đăng nhập fixture, request tìm kiếm cũ và điều hướng lại `/map` trước khi thấy kết quả mới. |
| Chạy riêng `TC-03-B` | Đạt 1/1 lúc 08:15 sau khi Vite sẵn sàng. | Lượt chạy riêng xác nhận nhánh phản hồi về muộn với fixture. `Partial`/`Empty` vẫn cần ca riêng, và cần theo dõi timeout ở lần chạy sau. |
| GET HTTPS đến URL tham chiếu | `/` trả `200`, `/map`, `/login`, `/trip-planner` trả `404` | Chưa xác nhận SHA đang deploy hoặc môi trường backend bàn giao. [Kết quả HTTPS](../W5/deploy.md) |

## Kịch bản trình diễn

Nếu có URL FE, SHA FE/BE và tài khoản thử được xác nhận, chạy trên đúng bản đó theo thứ tự sau.

| Bước | Thao tác | Kiểm tại chỗ |
|---|---|---|
| 1. Vào bản đồ | Mở `/map` khi chưa đăng nhập, đăng nhập bằng tài khoản thử. | Sau đăng nhập trở về `/map`; tải lại URL trực tiếp thành công. |
| 2. Tìm và chọn | Gõ `cà phê`, chọn một kết quả và mở chi tiết. | Tên và tọa độ thống nhất giữa gợi ý, ghim và chi tiết. Ghi nhãn nguồn và dữ liệu thiếu theo TC-03-A và TC-04-B. |
| 3. Mở tuyến | Chọn chỉ đường, từ chối GPS và nhập điểm xuất phát thủ công. Chọn phương tiện. | Bản đồ vẽ tuyến tới đúng đối tượng đã chọn. Xác nhận điểm đầu, điểm cuối và phương tiện. |
| 4. Kiểm nhánh lỗi | Dùng từ khóa không có kết quả hoặc tình huống API lỗi có kiểm soát. | Ghi thông báo quan sát được và cách quay lại luồng. Kiểm phân biệt lỗi nguồn với kết quả rỗng khi môi trường hỗ trợ. |

Khi demo độc lập, mở [prototype HTML dữ liệu mẫu](../W2/prototype.html) trong trình duyệt. Gõ `cà phê`, chọn `Góc Xanh`, mở `Xem đường từ chỗ ở`, bấm `Quay lại`, rồi tìm `xyz` để thấy trạng thái rỗng. Ca Playwright thực hiện cùng trình tự ở ba viewport. [Test prototype](../../../tests/browser/prototype.spec.js) · [Test React với API giả lập](../../../tests/browser/map.spec.js)

Lệnh dùng để chạy lại riêng nhánh gợi ý, sau khi cài Chromium hoặc đặt `MAPAI_BROWSER_PATH` theo hướng dẫn QA.

```bash
npm run test:browser -- tests/browser/map.spec.js --grep TC-03-B --workers=1 --timeout=60000
```

## Điều kiện xác nhận bàn giao

- Xác định bản phát hành bằng URL, SHA FE/BE, API base đã xác nhận và tag nếu nhóm phát hành. Chạy kịch bản trên bản tích hợp với tài khoản thử. [Release notes](../W5/release.md)
- Chốt FR07 yêu thích với PO. Trong snapshot, tính năng lưu còn trong backlog. Khi nằm trong phạm vi, demo giữ đúng địa điểm qua đăng nhập và chờ server xác nhận ghi theo TC-08-A/B. [PRD](../W2/PRD.md) · [Ca nghiệm thu](../W4/cases.md)
- Ghi ngày demo, người kiểm, bước đạt hoặc bị chặn, và quyết định bàn giao thực tế. Bản trình bày đã có kịch bản dự phòng bằng prototype. [Slide demo](slides.md)
