# Đối chiếu prototype với giao diện MapAI

## Figma đã quan sát

Ngày 25/12/2026 đã mở [node 18:1688](https://www.figma.com/design/A1yooIiCWTR1llum18UrvB/MapAI-%E2%80%93-Giao-di%E1%BB%87n-React-Web?node-id=18-1688) trong trình duyệt. Canvas hiển thị bốn cụm màn hình web nền tối và bảng tham chiếu giao diện. Lượt này kiểm tra bố cục tổng quan.

| Cụm nhìn thấy trên canvas | Màn hình tương ứng trong MapAIApp | Tiêu chí cần kiểm ở lượt review |
|---|---|---|
| Web- Tang Chủ | [Home](../../../src/pages/Home.jsx) và [Explore](../../../src/pages/Explore.jsx) | Từ CTA đi vào luồng đúng trạng thái đăng nhập, không tràn ngang |
| Web - Tài khoản | [Login](../../../src/pages/Login.jsx), [Register](../../../src/pages/Register.jsx), [Profile](../../../src/pages/Profile.jsx) | Nhãn trường, lỗi form, focus và quay lại đích sau đăng nhập |
| Web - Bản đồ | [MapPage](../../../src/pages/MapPage.jsx), [SearchBar](../../../src/components/SearchBar.jsx), [DirectionsPanel](../../../src/components/DirectionsPanel.jsx) | Tìm → chi tiết → xem đường, bố cục panel chat/đường, quy trình khi từ chối GPS |
| Web - Quản trị | [Dashboard](../../../src/pages/Admin/Dashboard.jsx), [UserManagement](../../../src/pages/Admin/UserManagement.jsx), [LocationManagement](../../../src/pages/Admin/LocationManagement.jsx) | Tab hiện hành, bảng rỗng/lỗi và hiển thị theo role |

Chưa so token theo layer, chưa xác nhận liên kết trong chế độ Present và chưa kiểm trên cả ba viewport. Dùng [Design System Discovery](../sources/design.md) để tra mã SCR, DS và PF, sau đó gắn ID của frame chi tiết khi có lượt review.

## Prototype HTML trong kit

Node.js với DOM giả lập. Hai truy vấn “ăn” và “cà phê” trả Bếp Nhà và Góc Xanh. Hàm hiển thị tuyến tạo đường mô phỏng, quay lại xóa đường và giữ đúng điểm. Truy vấn xyz trả thông báo rỗng. Chưa kiểm tra thao tác trên trình duyệt, responsive, GPS, API hoặc website thật.

## Kiểm tra prototype trên trình duyệt

Lượt 25/12/2026 tại `564a9ce` chạy [Playwright](../../../tests/browser/prototype.spec.js) với Edge trên Windows. Cả ba viewport 390×844, 1024×768 và 1440×900 đều đạt luồng tìm “cà phê” bằng Enter → xem Góc Xanh → mở tuyến mẫu → quay lại chi tiết. Truy vấn `xyz` hiển thị trạng thái rỗng. Không thấy tràn ngang ở bước kiểm cuối của mỗi ca.

Ca này bao phủ phần tìm/chi tiết và xem tuyến mô phỏng của TC-01-B. Các luồng còn lại, thứ tự Tab và Figma Present cần kiểm riêng.
