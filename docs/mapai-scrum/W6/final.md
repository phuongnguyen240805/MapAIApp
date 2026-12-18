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

## Phạm vi chức năng có thể kiểm tra

| FR và story | Luồng của bản MapAIApp | Bằng chứng hiện có | Cách kiểm tiếp trên bản bàn giao |
|---|---|---|---|
| FR01 · US-02 bản đồ | Route `/map` đi qua đăng nhập ở snapshot. MapLibre dùng cấu hình nền bản đồ môi trường. | Test React đăng nhập fixture và quay về URL có query. Ca này dùng style bản đồ giả lập. | Mở URL trực tiếp rồi reload. Sau đăng nhập, kiểm bản đồ, nguồn tile, attribution, pan/zoom và trải nghiệm khi tile lỗi. |
| FR02 · US-03 tìm | Ô tìm gợi ý qua `/map/search`. | Test mã hóa từ khóa tiếng Việt và ca giữ kết quả sau khi response cũ tới muộn. | So danh sách, ghim, chi tiết và `canonicalId`. Kiểm `Partial` khi một nguồn lỗi và `Empty` khi truy vấn hợp lệ không có dữ liệu. |
| FR03 · US-04 chi tiết | Chọn kết quả hoặc ghim để xem thông tin. | Prototype cho thấy `Góc Xanh` có trạng thái thiếu đánh giá. Code React có panel và service. | So dữ liệu nguồn thật theo hai mẫu đầy đủ/thiếu thông tin. Ghi nhãn nguồn, CTA và nội dung đã quan sát. |
| FR04 · US-05 trợ lý | `MapPage` gửi hội thoại qua `/ai/ask`. | Fixture kiểm phản hồi lỗi dịch vụ AI, chưa xác nhận gợi ý địa điểm thật. | Thử một câu có khu vực và một câu mơ hồ. Đối chiếu mỗi gợi ý với địa điểm mở ra, giữ câu hỏi và ghi cách khôi phục khi lỗi. |
| FR05 · US-06 chỉ đường | `DirectionsPanel` nhận điểm đầu, đích và phương tiện. `fetchRoute` gửi `/map/direction`. | Fixture kiểm payload và lỗi API. Prototype vẽ tuyến mẫu. | Từ chối GPS trong phiên sạch, chọn điểm đầu thủ công, đổi phương tiện, so hai điểm và tuyến trên bản đồ. Làm lại với một response lỗi có kiểm soát. |
| FR06 · US-07 tài khoản | Route login, register và bảo vệ map/profile theo phiên. | Playwright kiểm lỗi đăng nhập và quay lại `/map` có query với fixture. | Kiểm đăng ký, đăng nhập, đăng xuất, hết phiên và UI/API trên tài khoản thử được cấp. |
| FR07 · US-08 yêu thích | PRD yêu cầu lưu, bỏ lưu và xem lại theo tài khoản. | Story và TC-08-A/B đang ở backlog của snapshot. | Khi PO duyệt vào bản phát hành, kiểm Guest giữ đúng hành động, ACK rồi tải lại và dữ liệu hai tài khoản thử. |

Nguồn để đối chiếu phạm vi gồm [PRD và FR01–07](../W2/PRD.md), [MVP theo file](../W4/mvp.md), [hợp đồng client](../W3/api.md) và [20 ca nghiệm thu](../W4/cases.md).

## Quy trình chạy thử trước buổi nộp

1. **Khóa phiên bản.** Ghi `git rev-parse HEAD`, SHA backend, URL FE và API base đã được nhóm cấp. Chạy `npm ci` ở repo theo lockfile. Dùng `.env.example` để chuẩn bị cấu hình cục bộ. Mọi `VITE_*` đi vào frontend, nên lưu bản ghi cấu hình ở mức tên biến và loại môi trường. [Thiết lập](../W3/setup.md) · [Cấu hình mẫu](../../../.env.example)
2. **Kiểm từ điểm vào thật.** Mở `/login` và `/map` bằng cửa sổ riêng, reload từng đường dẫn, ghi HTTP hoặc chuyển hướng sau đăng nhập. Sau khi load bản đồ, chạy bước tìm → chi tiết → tuyến trong bảng trên. Nếu URL bị lỗi, lưu status và chuyển sang prototype để giữ lịch demo.
3. **Lưu kết quả xem lại được.** Dùng ảnh hoặc video khi môi trường và dữ liệu cho phép. Cảnh cần thấy là từ khóa, tên đích, trạng thái quyền GPS, điểm đầu được chọn và kết quả tuyến. Đặt tên file theo ngày, SHA và mã ca; che thông tin tài khoản và dữ liệu vị trí cá nhân trước khi đưa hồ sơ công khai.
4. **Chốt phần trình diễn.** Ghi bản nào dùng để trình bày, nhánh nào đã thực hiện, nhánh nào chờ backend và người xác nhận. Nếu chỉ đủ chạy prototype, giới thiệu ngay là walkthrough dữ liệu mẫu và mở phần báo cáo kỹ thuật khi trình bày kết quả QA.

| Trường biên bản bàn giao | Giá trị hiện có | Mục cần điền khi xác nhận |
|---|---|---|
| Bản FE và phạm vi | `0a70d2d`, mã ứng dụng như `564a9ce`. FR01–06 có mã frontend, FR07 trong backlog. | SHA FE/BE, tag nếu phát hành và danh sách FR được PO chốt. |
| Môi trường | FE cục bộ đã build. URL tham chiếu kiểm HTTP cho bốn path. | URL/SHA bản tích hợp, kết quả direct URL và reload, tài khoản thử được cấp riêng. |
| Kết quả thao tác | Có test Node, Playwright fixture và tuyến mẫu. | Mã TC, ngày/giờ, bước kỳ vọng và thực tế, ảnh/log hoặc clip đã kiểm tra quyền xem. |
| Xác nhận của nhóm | Chờ demo bản tích hợp. | Người chạy, người review, quyết định chấp nhận hoặc danh sách blocker. |
