# MAPAI — DANH SÁCH CHỨC NĂNG PROJECT

## 1. Thông tin và phạm vi

| Nội dung | Thông tin |
| --- | --- |
| Tên project | MapAI — Khám phá Đà Nẵng với bản đồ và trợ lý thông minh |
| Repository | https://github.com/PhamCongPhu123/MapAi_test |
| Nhánh tham chiếu | `work-unified` — tích hợp online, offline và Capacitor |
| Commit tham chiếu | `88f4b63` |
| Ngày xuất tài liệu | 14/11/2026 |
| Nền tảng | Website/PWA, Android; có project iOS qua Capacitor. |
| Kiến trúc | Clean Architecture 3 lớp: Giao diện — Nghiệp vụ — Dữ liệu. |

Tài liệu ghi lại các chức năng có luồng xử lý trong mã nguồn tại commit tham chiếu, kèm điều kiện sử dụng. Phần dùng dữ liệu minh họa, chưa hoàn thiện hoặc chưa được hỗ trợ được trình bày riêng ở mục 14. Các mã chức năng giúp tham chiếu khi viết báo cáo, xây dựng use case và lập kịch bản demo.

## 2. Nhóm người sử dụng

| Nhóm | Quyền sử dụng trong ứng dụng |
| --- | --- |
| Khách chưa đăng nhập | Xem trang chủ; đăng ký, đăng nhập, khôi phục tài khoản; dùng bản đồ và các chức năng offline không cần tài khoản. |
| Người dùng đã đăng nhập | Dùng màn hình online, Khám phá, hồ sơ; gửi địa điểm chờ duyệt, xem đóng góp của mình và quản lý đánh giá của mình. |
| Quản trị viên | Chức năng người dùng và các màn hình quản lý tài khoản, địa điểm, duyệt đóng góp, dashboard. |

Chức năng quản trị cần quyền Admin. Trong backend, policy `UserOnly` chấp nhận User và Admin; danh tính người gửi và người đánh giá được lấy từ JWT đã xác thực. Quyền vào màn hình và quyền gọi API được kiểm tra tại các lớp tương ứng.

## 3. Tài khoản và hồ sơ

Nhóm chức năng này cần kết nối backend. Email, Google và lưu ảnh cần cấu hình dịch vụ tương ứng.

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| TK-01 | Đăng ký tài khoản | Nhập thông tin và tạo tài khoản; gửi email xác thực. |
| TK-02 | Xác thực email | Mở liên kết xác thực để kích hoạt tài khoản. |
| TK-03 | Gửi lại email xác thực | Yêu cầu gửi lại khi tài khoản đang chờ xác thực; có thời gian chờ và phản hồi phù hợp. |
| TK-04 | Đăng nhập email/mật khẩu | Kiểm tra tài khoản, mật khẩu, trạng thái hoạt động và tạo phiên đăng nhập. |
| TK-05 | Đăng nhập Google trên web | Xác minh Google ID token khi frontend/backend đã cấu hình Google client tương ứng. |
| TK-06 | Duy trì phiên đăng nhập | Khôi phục thông tin người dùng và làm mới token theo cơ chế của backend. |
| TK-07 | Đăng xuất | Thu hồi phiên theo luồng backend và xóa thông tin đăng nhập phía ứng dụng. |
| TK-08 | Quên mật khẩu | Nhập email để nhận liên kết đặt lại mật khẩu. |
| TK-09 | Đặt lại mật khẩu | Dùng liên kết hợp lệ để đổi mật khẩu; thu hồi phiên cũ sau khi đổi thành công. |
| TK-10 | Xem hồ sơ cá nhân | Hiển thị thông tin tài khoản đang đăng nhập. |
| TK-11 | Cập nhật hồ sơ | Chỉnh sửa họ tên, số điện thoại và ngày sinh qua API. |
| TK-12 | Cập nhật ảnh đại diện | Chọn tệp ảnh và tải lên qua backend/storage. |

Một số quy tắc đã có: mật khẩu tối thiểu 6 ký tự, giới hạn 72 byte UTF-8 theo BCrypt; liên kết đặt lại có hiệu lực 60 phút và dùng một lần; luồng khôi phục có giới hạn yêu cầu theo IP. Bản mobile hiện dùng email/mật khẩu; Google native chưa được tích hợp.

## 4. Bản đồ và tìm kiếm online

Màn hình chính: `/map`, alias `/map/online`. Khi có mạng, giao diện bản đồ online yêu cầu đăng nhập.

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| BD-01 | Hiển thị bản đồ tương tác | Hiển thị bản đồ, địa điểm và các lớp dữ liệu bằng MapLibre. |
| BD-02 | Điều khiển bản đồ | Phóng to, thu nhỏ, di chuyển, xoay và đưa bản đồ về hướng Bắc. |
| BD-03 | Chuyển góc nhìn 2D/3D | Thay đổi góc nhìn; terrain phụ thuộc nguồn bản đồ và cấu hình tương ứng. |
| BD-04 | Định vị người dùng | Lấy GPS qua trình duyệt hoặc plugin native; xử lý trạng thái chờ, bị từ chối hoặc lỗi. |
| BD-05 | Chọn nguồn bản đồ | Dùng nguồn được cấu hình; có OpenFreeMap và các nguồn đường phố dự phòng. |
| BD-06 | Khôi phục khi nguồn nền lỗi | Chuyển sang nguồn dự phòng; giữ camera, marker và tuyến đường trong luồng đổi nguồn. |
| BD-07 | Tìm kiếm địa điểm/địa chỉ | Nhập từ khóa, xem gợi ý và chọn kết quả để mở trên bản đồ. |
| BD-08 | Tìm địa điểm theo danh mục | Tìm các nhóm như quán cà phê, ăn uống, cây xăng, ATM, nhà thuốc, bệnh viện, bãi đỗ xe và trạm sạc. |
| BD-09 | Tìm quanh một tọa độ/địa danh | Tìm trong bán kính quanh vị trí người dùng hoặc tâm tìm kiếm đã xác định. |
| BD-10 | Tìm địa điểm gần nhất | Lọc, gộp kết quả và sắp xếp khoảng cách đường thẳng để chọn địa điểm gần nhất trong dữ liệu tìm được. |
| BD-11 | Xem chi tiết địa điểm | Mở thông tin theo kết quả, tọa độ hoặc ID MapAI; hiển thị nội dung/ảnh/đánh giá có sẵn. |
| BD-12 | Hiển thị địa điểm cộng đồng đã duyệt | Đưa địa điểm MapAI được duyệt vào lớp dữ liệu công khai; có thao tác làm mới. |
| BD-13 | Tính tuyến online | Chọn điểm xuất phát và điểm đến; vẽ tuyến, hiển thị quãng đường/thời gian và thông tin hướng dẫn. |
| BD-14 | Chọn phương tiện online | Có các lựa chọn Ô tô, Xe đạp và Đi bộ theo luồng tính tuyến hiện tại. |
| BD-15 | Mở chế độ xem tuyến 3D | Đưa camera về đầu tuyến, đổi góc nhìn và bố cục khi bắt đầu xem điều hướng; có thể kết thúc/xóa tuyến. |
| BD-16 | Xóa kết quả/tuyến | Dọn marker kết quả tìm kiếm hoặc tuyến đường đang hiển thị. |

Công cụ tìm quanh điểm hiện hỗ trợ bán kính 100–20.000 m, mặc định 5.000 m và giới hạn danh sách 1–50 kết quả. Nguồn tìm kiếm gồm dữ liệu MapAI và dịch vụ ngoài theo từng luồng. Kết quả phụ thuộc dữ liệu hiện có; “gần nhất” không có nghĩa đã kiểm kê mọi cơ sở ngoài thực tế.

Chế độ xem tuyến 3D hiện là tương tác camera/giao diện đã có trong mã nguồn. Chưa có chức năng điều hướng giọng nói, theo dõi hành trình và tái định tuyến liên tục được hoàn thiện như ứng dụng dẫn đường chuyên dụng.

## 5. Khám phá địa điểm

Màn hình: `/explore`, yêu cầu đăng nhập và kết nối backend.

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| KP-01 | Xem danh sách địa điểm | Hiển thị địa điểm từ dữ liệu backend thành các thẻ có tên, ảnh và thông tin tóm tắt. |
| KP-02 | Tìm trong danh sách | Lọc theo từ khóa, hiển thị gợi ý và số lượng kết quả. |
| KP-03 | Lọc theo nhóm/danh mục | Chọn tab/nhóm địa điểm; có nhóm nổi bật/xu hướng theo tiêu chí trong giao diện hiện tại. |
| KP-04 | Phân trang | Chuyển trang kết quả; đổi từ khóa/danh mục sẽ đưa về trang đầu. |
| KP-05 | Mở địa điểm trên bản đồ | Chọn thẻ hoặc gợi ý để đi tới đúng địa điểm trong luồng online. |

## 6. Trợ lý thông minh online

Trợ lý online đi qua backend. Một số lệnh ngắn được router nhận diện mà không cần gọi Gemini; các yêu cầu phức tạp có thể cần model và key Gemini hợp lệ.

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| AI-01 | Trò chuyện bằng văn bản tiếng Việt | Gửi câu hỏi, nhận phản hồi và theo dõi hội thoại trong màn hình trợ lý. |
| AI-02 | Tìm tiện ích bằng câu tự nhiên | Ví dụ “Tìm cây xăng gần nhất”, “ATM gần tôi”. |
| AI-03 | Tìm quanh địa danh | Ví dụ “Tìm quán cafe quanh Cầu Rồng trong bán kính 2 km”. |
| AI-04 | Chỉ đường đến kết quả | Tìm và lấy tuyến tới kết quả phù hợp hoặc dùng địa điểm vừa được chọn cho câu “Chỉ đường đến đó”. |
| AI-05 | Điều khiển bản đồ bằng lệnh | Phóng to/thu nhỏ, về vị trí người dùng, quay hướng Bắc, xóa kết quả và xóa tuyến. |
| AI-06 | Mở gợi ý trên bản đồ | Hiển thị thẻ kết quả và cho phép chọn để mở vị trí/chi tiết. |
| AI-07 | Xử lý thiếu ngữ cảnh/lỗi | Yêu cầu chọn địa điểm hoặc làm rõ khi cần; hiển thị lỗi kết nối/provider theo luồng hiện có. |

Tìm quanh người dùng cần vị trí mới. Tìm quanh địa danh dùng tọa độ địa danh được xác định. Câu “đến đó” cần một kết quả thật đã được chọn. Việc xử lý lệnh không gọi Gemini vẫn cần backend nếu đang ở chế độ online.

## 7. Đóng góp địa điểm cộng đồng

Người dùng/Admin đã đăng nhập sử dụng nhóm chức năng này khi online. Dữ liệu được lưu trong hệ thống MapAI, không sửa trực tiếp dữ liệu OpenStreetMap.

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| CD-01 | Gửi địa điểm còn thiếu | Mở form từ bản đồ, nhập tên, danh mục và địa chỉ để gửi chờ duyệt. |
| CD-02 | Chọn vị trí đóng góp | Nhập tọa độ, dùng GPS hoặc đặt ghim trên bản đồ. |
| CD-03 | Bổ sung mô tả và ảnh | Mô tả và ảnh là hai phần riêng; có xem trước, đổi hoặc xóa ảnh trước khi gửi. |
| CD-04 | Giữ bản nháp khi gián đoạn | Giữ nội dung khi chuyển sang chọn vị trí hoặc khi upload/gửi lỗi; có thể thử lại. |
| CD-05 | Xem đóng góp của mình | Xem trạng thái chờ duyệt, được duyệt hoặc bị từ chối và lý do nếu có. |
| CD-06 | Công bố sau kiểm duyệt | Đóng góp chỉ xuất hiện công khai sau khi Admin duyệt; ảnh đi kèm được giữ theo bản ghi. |

Ảnh hỗ trợ JPG, PNG, GIF, WebP, tối đa 5 MB; có kiểm tra ở backend. Địa điểm gửi mới luôn đi vào trạng thái chờ duyệt. Backend kiểm tra trùng theo tên/vị trí và lấy người gửi từ phiên xác thực. Khi ảnh đã tải nhưng gửi bản ghi thất bại, lần thử lại có thể dùng lại URL đã tải.

## 8. Đánh giá địa điểm

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| DG-01 | Xem đánh giá cộng đồng | Đọc danh sách đánh giá và thống kê cộng đồng của địa điểm MapAI đã duyệt. |
| DG-02 | Chấm điểm và nhận xét | Tài khoản đăng nhập gửi 1–5 sao, có thể kèm nội dung nhận xét. |
| DG-03 | Sửa đánh giá của mình | Cập nhật đánh giá hiện có; mỗi tài khoản có một đánh giá trên mỗi địa điểm. |
| DG-04 | Xóa đánh giá của mình | Xóa đánh giá do chính tài khoản tạo. |
| DG-05 | Phân biệt nguồn điểm | Hiển thị điểm cộng đồng MapAI tách với điểm/lượt đánh giá nhập từ nguồn khác. |

Nhận xét tối đa 2.000 ký tự. Điểm trung bình cộng đồng được tính từ đánh giá hiện có. Chỉ ghi đánh giá cho địa điểm đã có bản ghi MapAI và được duyệt; thao tác tạo/sửa/xóa cần kết nối backend.

## 9. Quản trị hệ thống

Các chức năng dưới đây yêu cầu Admin và kết nối backend.

| Mã | Chức năng | Nội dung / trạng thái |
| --- | --- | --- |
| QT-01 | Xem dashboard | Có màn hình tổng quan; tổng số người dùng lấy từ API. Một số chỉ số/biểu đồ dùng dữ liệu minh họa, xem mục 14. |
| QT-02 | Xem/quản lý danh sách người dùng | Tải danh sách tài khoản và xem thông tin phục vụ quản lý. |
| QT-03 | Khóa/mở tài khoản | Thay đổi trạng thái truy cập của tài khoản qua API quản trị. |
| QT-04 | Thay đổi vai trò | Chuyển quyền User/Admin theo luồng xác nhận hiện có. |
| QT-05 | Xóa người dùng | Xác nhận và gửi yêu cầu xóa tài khoản. |
| QT-06 | Xem danh sách địa điểm | Tải dữ liệu địa điểm để quản lý. |
| QT-07 | Thêm địa điểm | Admin nhập thông tin và tạo bản ghi qua API. |
| QT-08 | Cập nhật địa điểm | Sửa thông tin địa điểm và dữ liệu ảnh theo form hiện có. |
| QT-09 | Xóa địa điểm | Xác nhận và gửi yêu cầu xóa địa điểm qua API. |
| QT-10 | Upload ảnh địa điểm | Chọn ảnh và lưu qua backend/storage để dùng trong bản ghi. |
| QT-11 | Xem hàng đợi đóng góp | Xem các địa điểm cộng đồng đang chờ xử lý, kèm thông tin và ảnh. |
| QT-12 | Duyệt/từ chối đóng góp | Chấp nhận hoặc từ chối; từ chối phải có lý do. |

Luồng duyệt kiểm tra trạng thái để quyết định xử lý sau không ghi đè quyết định đã hoàn tất. Đóng góp đang chờ hoặc bị từ chối không được công bố qua danh sách địa điểm công khai.

## 10. Chức năng offline

Trang chính: `/offline`; không cần đăng nhập, backend hoặc Gemini key. Cần có gói dữ liệu cục bộ phù hợp. Website/PWA cần chuẩn bị lần đầu khi có mạng; app native có gói đóng sẵn trong bản cài.

### 10.1. Chuẩn bị và quản lý dữ liệu

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| OF-01 | Cài gói Đà Nẵng | Web tải và lưu gói; native đọc asset đã đóng trong ứng dụng. |
| OF-02 | Tự chuẩn bị dữ liệu lần đầu | Thử cài khi vào khám phá và có điều kiện phù hợp; native thử khởi tạo từ dữ liệu nhúng. |
| OF-03 | Hiển thị tiến trình cài | Hiển thị phần trăm và trạng thái chuẩn bị/kiểm tra dữ liệu. |
| OF-04 | Kiểm tra toàn vẹn gói | Kiểm tra manifest, dung lượng và SHA-256 theo asset trước khi thay gói. |
| OF-05 | Cập nhật giữ an toàn gói cũ | Gói mới chỉ thay gói hiện tại khi kiểm tra và transaction thành công. |
| OF-06 | Xem thông tin lưu trữ | Xem phiên bản, dung lượng, thời điểm cài và khả năng lưu dữ liệu theo trình duyệt/thiết bị. |
| OF-07 | Cài/đồng bộ lại gói | Tải lại khi có mạng trên web; native có thể cài lại từ dữ liệu có sẵn trong app. |
| OF-08 | Xóa gói bản đồ | Có bước xác nhận; xóa gói và dữ liệu bản đồ liên quan. |
| OF-09 | Giữ riêng yêu thích/lịch sử | Xóa gói không đồng thời xóa các bản ghi yêu thích và lịch sử. |
| OF-10 | Yêu cầu giữ dữ liệu bền vững | Dùng khả năng lưu trữ của nền tảng; việc chấp nhận phụ thuộc trình duyệt. |
| OF-11 | Xem trạng thái mạng/dữ liệu | Hiển thị đang có mạng, mất mạng, thiếu gói hoặc gói sẵn sàng. |
| OF-12 | Giả lập offline | Bật/tắt chế độ giả lập để thử luồng khám phá cục bộ; trạng thái giả lập được giữ qua tải lại. |

### 10.2. Bản đồ, tìm kiếm và chi tiết cục bộ

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| OF-13 | Hiển thị bản đồ không cần mạng | Đọc PMTiles, glyph và dữ liệu địa lý cục bộ; có marker trong gói. |
| OF-14 | Tìm kiếm tiếng Việt không dấu | Tìm tên, địa chỉ và tag, có hỗ trợ lỗi gõ nhẹ. |
| OF-15 | Lọc danh mục và khu vực | Lọc ăn uống, tham quan, vui chơi, cà phê và các khu vực có trong dữ liệu. |
| OF-16 | Xem danh sách và vị trí | Chọn kết quả/marker để xem đúng địa điểm; danh sách gắn với trạng thái lọc. |
| OF-17 | Xem chi tiết offline | Xem tên, mô tả, địa chỉ, giờ/giá tham khảo và ảnh minh họa cục bộ. |
| OF-18 | Xem khoảng cách tham khảo | Tính khoảng cách đường chim bay từ tâm bản đồ để hỗ trợ so sánh kết quả. |
| OF-19 | Lưu/bỏ yêu thích | Ghi trên thiết bị và tiếp tục sử dụng khi mất mạng. |
| OF-20 | Xem lịch sử gần đây | Lưu tối đa 50 địa điểm đã xem gần nhất và mở lại từ danh sách. |

### 10.3. Định vị và chỉ đường offline

| Mã | Chức năng | Nội dung |
| --- | --- | --- |
| OF-21 | Lấy vị trí GPS | Xin quyền và lấy vị trí nếu thiết bị có khả năng bắt tín hiệu. |
| OF-22 | Chọn mốc xuất phát | Có Cầu Rồng, Sân bay Đà Nẵng, Ga Đà Nẵng và Biển Mỹ Khê. |
| OF-23 | Chọn xuất phát trên bản đồ | Chạm bản đồ để chọn vị trí; có thao tác hủy chọn. |
| OF-24 | Tính tuyến A* cục bộ | Tìm đường trên mạng đường OSM được đóng gói, xử lý trong Web Worker. |
