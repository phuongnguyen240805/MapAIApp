# MapAI · Hướng dẫn cho Claude Code

Đọc hướng dẫn chung của repo trước khi sửa. Trong phần **Chọn AI Skill**, mở trực tiếp `SKILL.md` phù hợp trong `.agents/skills/` và dùng đầu vào, quy trình, đầu ra của skill cho công việc đang làm. [Hướng dẫn chung](AGENTS.md)

## Tìm ngữ cảnh theo công việc

- **Yêu cầu hoặc checklist.** Tìm mã `Wn-xx` và minh chứng hiện có. Khi sửa một story, lần theo mã US, AC, BR và TC để biết cần cập nhật tài liệu hoặc kiểm thử nào. [Checklist](docs/mapai-scrum/README.md) · [PRD](docs/mapai-scrum/W2/PRD.md)
- **Giao diện hoặc luồng người dùng.** Bắt đầu từ route, rồi đọc page, component, service và test của luồng đó. Khi có Figma, dùng skill thiết kế để đối chiếu màn hình, viewport và trạng thái với giao diện đang chạy. [Route](src/App.jsx) · [Skill Figma](.agents/skills/mapai-figma/SKILL.md) · [Test trình duyệt](tests/browser)
- **QA hoặc báo cáo Scrum.** Dùng mã đầu ra để tìm tiêu chí, ca kiểm thử và bản ghi. Ghi rõ minh chứng nào vừa được kiểm chứng, môi trường kiểm tra và mục nào còn chờ dữ liệu thực tế. [Ca kiểm thử](docs/mapai-scrum/W4/cases.md) · [Báo cáo QA](docs/mapai-scrum/W5/test-report.md) · [Kế hoạch bổ sung minh chứng](docs/mapai-scrum/interleaved-execution.md)

Khi bàn giao, nêu file đã đổi, mã story hoặc checklist nếu có, kết quả kiểm tra thực tế và phần còn chờ xác minh.
