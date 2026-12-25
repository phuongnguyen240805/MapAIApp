# Quy trình Git cho nhóm MapAI
Giữ lịch sử và nhánh mặc định hiện tại. Các tuần là nhóm minh chứng theo đề cương, không dùng để đặt lại ngày Git. Tài liệu bổ sung sau khi lập trình ghi rõ là tổng hợp hồi cứu. Nếu muốn chia thay đổi, chỉ stage các file hoặc hunk liên quan. Xác nhận đúng tác giả, dùng Co-authored-by khi có đồng tác giả thực sự.

## Mốc bắt đầu
Giải nén bên ngoài repo. Trong bản clone sạch đã cập nhật, kiểm tra nhánh gốc bằng git remote show origin. Với repo đích MapAIApp dùng main đã cập nhật sau khi PR nền được merge. Nếu có thư mục trùng, so sánh trước khi sửa.

```bash
git status --short
git fetch origin
git switch -c docs/mapai-discovery origin/main
git rev-parse HEAD
```
Ghi SHA trên vào Issue mở đầu. Sau khi nhóm rà soát nguồn và W1, thực hiện ví dụ sau trong repo có quyền ghi.
```bash
git add docs/mapai-scrum/sources docs/mapai-scrum/W1
git diff --cached --stat
git diff --cached --check
git commit -m "docs(discovery): consolidate existing MapAI research and validation plan"
git push -u origin docs/mapai-discovery
```
Nếu chỉ có quyền đọc, tạo fork khi được phép, push lên fork và mở PR về nhánh gốc. Khi origin là fork, dùng upstream cho repo gốc. Giữ các file chưa đưa vào PR ở bản giải nén ngoài repo để tránh stage nhầm.

## Các PR đề xuất, không phải lịch sử đã xảy ra
|Người phụ trách đề xuất|Nhánh|Phạm vi và điều kiện review|
|---|---|---|
|PO và BA|docs/mapai-discovery|Nguồn và W1, phân biệt giả thuyết và kết quả|
|BA|docs/mapai-prd|W2/PRD, duyệt phạm vi và RTM|
|UX và Dev|design/mapai-flow|W2/prototype, architecture và biên bản thử, đối chiếu backend|
|Dev|chore/mapai-setup|W3, xác minh build và cấu trúc thực tế|
|Dev và QA|test/mapai-places|W4, thêm test thật cho US-03 và US-08, link log|
|QA và PO|docs/mapai-release|W5, UAT, release và hướng dẫn đã kiểm tra|
|Cả nhóm|docs/mapai-showcase|W6, skills, README và GIT, kiểm tra liên kết|

Tạo mỗi nhánh mới từ nhánh gốc đã cập nhật sau khi merge phần phụ thuộc. Với thay đổi code, dùng nhánh theo story như fix/us-03-stale-search. Chỉ dùng feat hoặc fix khi có thay đổi chức năng thực tế. Không tạo commit rỗng để đủ số lượng.

## Issue và PR
Issue ghi mã W, US, mục tiêu, người thực hiện, tiêu chí nghiệm thu, phụ thuộc và tên sprint thực tế. PR ghi Closes #số, thay đổi, cách kiểm tra, kết quả, ảnh hoặc log đã loại dữ liệu riêng tư, rủi ro và cách hoàn tác. Người khác review diff, ghi nhận vấn đề và kiểm tra bản sửa. Sau merge lưu URL Issue, PR, review và SHA vào bảng theo dõi. Không đưa token hay dữ liệu phỏng vấn thô lên repo công khai.

## Sprint
Trong Planning chọn mục tiêu và story vừa sức. Daily cập nhật việc đang làm và trở ngại. Review demo trên SHA xác định. Retro chọn một hành động có người theo dõi. Không suy diễn ngày sprint từ số tuần. Hoàn tất khi đáp ứng AC, kiểm tra phù hợp, review và cập nhật tài liệu.
