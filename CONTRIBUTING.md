# Đóng góp MapAI
1. Chọn thẻ còn thiếu trong [checklist](docs/mapai-scrum/README.md).
2. Tạo nhánh từ main: `docs/<topic>`, `feature/<story>`, `fix/<defect>` hoặc `test/<story>`.
3. Một commit chứa một thay đổi thực, dùng Conventional Commits. Giữ đúng người làm và ngày hiện tại.
4. Chạy `npm ci`, `npm run build`, `npm test`, `npm run lint`; ghi lỗi tồn tại và không gọi test chưa chạy là pass.
5. Tạo PR nêu story, thay đổi, kiểm thử, ảnh nếu có, hạn chế, nguồn import. Người review không tự phê duyệt phần mình sửa.
6. Khi merge, cập nhật RTM và checklist đúng trạng thái. Không thêm dữ liệu thật của người tham gia lên repo công khai.
