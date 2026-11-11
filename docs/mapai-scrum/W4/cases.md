# 20 ca nghiệm thu từ backlog

Dữ liệu giả lập DEMO-P01 (Bếp Nhà, có mô tả), DEMO-P02 (Góc Xanh, thiếu rating), hai tài khoản thử độc lập A/B. Dùng GPS bị từ chối, nguồn trả chậm và lỗi lưu để kiểm tra nhánh lỗi. Không dùng tài khoản cá nhân.

### TC-01-A
**Given** bộ tài liệu và Figma đã chốt, **When** lập trình viên bắt đầu dựng một màn hình, **Then** tra cứu được đầy đủ token màu/chữ, trạng thái component và luồng chuyển tiếp.

### TC-01-B
**Given** prototype cốt lõi `PF-01..06`, **When** chạy thử trên Desktop (`1440×900`) và Mobile (`390×844`), **Then** đi trọn được nhánh thành công lẫn nhánh lỗi và quay lại đúng ngữ cảnh.

### TC-02-A
**Given** nguồn bản đồ OpenFreeMap khả dụng, **When** bấm *"Mở bản đồ"*, **Then** workspace `/map` hiển thị bản đồ, thanh công cụ (`MapToolbar`) và attribution; thao tác pan/zoom hoạt động bình thường.

### TC-02-B
**Given** tài nguyên nền bản đồ bị lỗi, **When** mở trang, **Then** hiển thị thông báo lỗi kèm nút *"Thử lại"* (hoặc nguồn dự phòng) và không làm mất danh sách kết quả đang khả dụng.

### TC-03-A
**Given** từ khóa hợp lệ, **When** tìm kiếm và chọn một kết quả, **Then** thẻ danh sách, ghim bản đồ và màn chi tiết khớp cùng một `canonicalId` và hiển thị rõ nguồn (`MapAI` / `OSM`).

### TC-03-B
**Given** người dùng gõ liên tiếp (phản hồi đảo thứ tự) hoặc một nguồn dữ liệu bị lỗi, **When** truy vấn mới nhất hoàn tất, **Then** phản hồi cũ không ghi đè UI và trạng thái `Partial` được phân biệt rõ với `Empty`.

### TC-04-A
**Given** địa điểm có đầy đủ metadata, **When** mở chi tiết, **Then** hiển thị đầy đủ tên, nguồn, danh mục, địa chỉ, mô tả và các nút CTA (*Xem đường đi*, *Lưu địa điểm*).

### TC-04-B
**Given** địa điểm thiếu ảnh, rating hoặc giờ mở cửa, **When** mở chi tiết, **Then** hiển thị trạng thái thiếu (*"Chưa có ảnh"*, *"Chưa có đánh giá"*), không tự tạo dữ liệu giả.

### TC-05-A
**Given** câu hỏi có nhu cầu và khu vực rõ ràng, **When** gửi qua `ChatComposer`, **Then** hiển thị trạng thái xử lý (chặn gửi lặp) và trả về câu trả lời có căn cứ kèm thẻ địa điểm mở đúng trên bản đồ.

### TC-05-B
**Given** câu hỏi mơ hồ (thiếu khu vực/GPS) hoặc dịch vụ AI lỗi, **When** xử lý, **Then** AI hỏi làm rõ hoặc giữ nguyên câu hỏi kèm nút *"Thử lại"*, tuyệt đối không bịa địa điểm/tuyến đường.

### TC-06-A
**Given** điểm đầu, điểm đích và phương tiện hợp lệ, **When** bấm *"Xem đường đi"*, **Then** bản đồ vẽ tuyến thực tế từ dịch vụ định tuyến kèm tóm tắt khoảng cách và thời gian ước tính.

### TC-06-B
**Given** người dùng từ chối GPS hoặc chưa nhập điểm đầu, **When** yêu cầu tuyến, **Then** hệ thống cho phép chọn điểm thủ công, không dùng tọa độ mặc định gán nhãn là *"Vị trí hiện tại"*.

### TC-07-A
**Given** dữ liệu form hợp lệ, **When** đăng ký/đăng nhập/đăng xuất, **Then** UI và Backend phản ánh đúng phiên làm việc thực tế; đăng nhập thành công quay lại đúng ngữ cảnh trước đó.

### TC-07-B
**Given** sai thông tin hoặc lỗi validation, **When** submit, **Then** báo lỗi tại trường tương ứng, giữ lại input phù hợp và không ghi token vào log.

### TC-08-A
**Given** người dùng đã đăng nhập, **When** lưu hoặc bỏ lưu một địa điểm, **Then** trạng thái chỉ cập nhật thành công sau khi có ACK từ server và tải lại trang `/saved` vẫn đúng dữ liệu của tài khoản đó.

### TC-08-B
**Given** Guest, phiên hết hạn hoặc lỗi request, **When** bấm lưu, **Then** mời đăng nhập (giữ `selectedPlaceId` & `pendingAction`) hoặc báo lỗi kèm retry, không báo thành công giả.

### TC-09-A
**Given** viewport `1440×900`, `1024×768`, `390×844` và zoom `200%`, **When** đi qua luồng chính bằng chuột hoặc bàn phím, **Then** không tràn ngang, không kẹt focus, chuyển tab Mobile giữ nguyên hội thoại.

### TC-09-B
**Given** mất mạng hoặc lỗi API, **When** thao tác gặp sự cố, **Then** hiển thị thông báo tiếng Việt rõ ràng kèm nút thử lại/sửa đầu vào, không lộ exception thô.

### TC-10-A
**Given** bản phát hành đã deploy qua HTTPS, **When** người ngoài nhóm mở trực tiếp `/map`, `/saved` và chạy `PF-01..06`, **Then** FE/API/CORS hoạt động ổn định với dữ liệu thật.

### TC-10-B
**Given** yêu cầu kiểm tra phát hành, **When** rà soát bundle và tài liệu release, **Then** không lộ secrets ở client và có đầy đủ thông tin phiên bản/cấu hình rollback.
