# Quy trình cho Codex
## Ngữ cảnh
Repo đích https://github.com/phuongnguyen240805/MapAIApp; source tham chiếu https://github.com/MapAI-Your-AI-Map/MapAI_FE feature/map-api. Xác nhận ref tại mỗi lần chạy. Đối chiếu đề cương https://claude.ai/artifact/P4n5zVN9U6prFjyUQzEd36#week-2 với 36 mã W trong kit. Sản phẩm hỗ trợ tìm địa điểm Đà Nẵng, trợ lý AI, xem đường và lưu. Đọc nguồn BA, backlog, PAD, PRD và cấu hình thật. README từng đề cập MapTiler, thiết kế đề xuất OpenFreeMap. Xác minh nhà cung cấp, phạm vi Admin và Trip Planner trước khi cập nhật. Chưa có repo backend thì ghi chưa xác minh API/DB. Không suy ra code đang chạy từ prototype.

## AUDIT · mặc định
- Đọc AGENTS.md có liên quan. Kiểm tra git status --short --branch, git branch -avv, git rev-parse HEAD, git rev-parse --is-shallow-repository. Xác nhận owner/repo qua remote, che thông tin đăng nhập. Ghi thời điểm rà soát và ref. Không sửa workspace dự án. Nếu sai repo, dừng phần thao tác Git.
- Từ repo chạy python -X utf8 scripts/audit.py .. Có thể dùng py -3 -X utf8 trên Windows. Lưu stdout UTF-8 thành reports/history.csv bên ngoài repo, không ghi đè báo cáo cũ. Công cụ cần Python 3.9+ và Git. Mỗi SHA chỉ tính một lần, nhóm theo committer date UTC+7, giữ author date gốc. Tách merge khỏi commit thường. Ngày commit không chứng minh ngày bắt đầu công việc. Kiểm tra thêm các author date trong kỳ có committer date ngoài kỳ bằng git log --branches --remotes --tags HEAD --format="%H %aI %cI". Không cộng trùng.
- Script chỉ nhìn thấy ref cục bộ. Dùng GitHub nếu có để so nhánh, PR, review, issue, CI, release với nguồn cục bộ. Repo shallow, thiếu ref hay remote khác bản local thì báo giới hạn. Không coi tuần trống là không ai làm. Khi tìm thấy minh chứng ngoài Git như Figma hoặc biên bản, ghi nguồn và ngày riêng, không tạo commit thay thế.
- Xem git show --stat và diff liên quan trước khi gắn W/US/TC. Không dựa riêng tiêu đề. Ghi tác giả theo Git, đối chiếu đồng tác giả, reviewer tách riêng. Không xuất email, khóa, token hoặc dữ liệu nhạy cảm vào báo cáo công khai.
- Tạo reports/timeline.md đủ 9 khoảng của review-window, reports/coverage.md đủ 36 mã, reports/next-pr.md phân công theo TEAM_SIZE. Mỗi mục có nguồn, SHA/URL, ngày, người đóng góp xác minh được, phần thiếu, chủ việc dự kiến, reviewer. Dùng Đủ / Một phần / Chưa có bằng chứng / Bị chặn. Tỷ lệ = số Đủ / 36. Báo riêng 8 mục W2. Không cho điểm chỉ vì tồn tại file mẫu.
- Nếu một phần thiếu dữ liệu, tiếp tục các phần độc lập. Chọn việc tiếp theo theo thứ tự phụ thuộc, không đặt chỉ tiêu số commit.

## PREPARE · một mục đã chọn
1. Xác minh ROLE, ITEM, quyền, root và nhánh gốc cập nhật. Bảo toàn thay đổi đang có. Nếu có xung đột, chuẩn bị patch ngoài repo. Không tự stash, reset, rebase, sửa metadata hoặc force-push.
2. Đọc bằng chứng và phần cần sửa trong WORK. Nếu đã đủ, dẫn SHA/PR và bỏ qua. Nếu thiếu sự kiện thật như UAT, tạo phiếu thu thập khi chưa có, giữ trạng thái chờ. Không tự xác nhận thay người dùng.
3. Tạo nhánh riêng theo ví dụ docs/w2-03-prd từ base đã xác minh. Chỉ lấy phần cần từ kit, kiểm tra link tương đối và tài liệu mới hơn. Không chép cả gói vào repo. Tách thay đổi độc lập theo mục đích, gộp các mục liên quan nếu cùng diff. Không tách code đã có thành commit giả.
4. Tài liệu kiểm tra đường dẫn, mã BG/US/TC và phạm vi. Code kiểm tra lockfile, package.json và scripts có thật. Với npm chạy npm run lint và npm run build nếu có, chạy test phù hợp nếu có cấu hình. Thiếu test runner phải ghi rõ. Không xem build là test. Không deploy khi chưa được giao.
5. Trả diff, file, lệnh đã chạy, kết quả và rủi ro. Không commit trong PREPARE.

## COMMIT · chỉ phần đã duyệt
- Kiểm tra git config user.name và user.email tại máy của người thực hiện, không đổi danh tính. Nếu thiếu hoặc sai thì dừng commit. Không dùng biến ghi đè ngày hoặc tác giả. Không tự phân vai bằng nhiều tài khoản.
- Xem git diff và git diff --cached. Không gom file staged của người khác. Stage từng path hoặc hunk đúng phạm vi, kiểm tra git diff --cached --check và xem lại nội dung. Nếu không có thay đổi thì bỏ qua. Commit theo thông điệp gợi ý đã sửa đúng thực tế. Ghi rõ tổng hợp hồi cứu nếu là tài liệu viết sau. Kiểm tra git show --stat HEAD và git status --short.
- Không push, mở PR, tạo Issue hay merge khi chưa được giao. Soạn PR có mã W, US/TC nếu có, Issue thật, mục đích, thay đổi, cách thử, bằng chứng, hạn chế, hoàn tác và reviewer. Phần sau merge cập nhật SHA thật vào báo cáo. Không gắn PR giả hoặc nhận xét thay reviewer.
