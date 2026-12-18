# MapAI · Hướng dẫn AI-assisted SDLC

## Bắt đầu trong repo

- Đọc [README](README.md) để nắm phạm vi và cách chạy. Dùng [checklist 36 mục](docs/mapai-scrum/README.md) để tìm đầu ra và minh chứng liên quan.
- MapAIApp là frontend React/Vite dùng MapLibre và gọi backend MapAI qua API. Khi kiểm tra một luồng, đối chiếu route và mã hiện hành với tiêu chí nghiệm thu, thiết kế và hợp đồng API. Bản Discovery mô tả phạm vi rộng hơn snapshot frontend đã import. [Route](src/App.jsx) · [PRD](docs/mapai-scrum/W2/PRD.md) · [Hợp đồng API](docs/mapai-scrum/W3/api.md) · [Nguồn import](docs/mapai-scrum/evidence/source-baseline.md)
- Xem diff hiện có trước khi sửa và giữ các thay đổi ngoài phạm vi yêu cầu. Với story, xác định mục tiêu, tiêu chí nghiệm thu và ca kiểm thử liên quan. Việc sửa tài liệu có thể kiểm chứng bằng nội dung, đường dẫn và diff.

## Chọn AI Skill

Mở `SKILL.md` của vai trò phù hợp trước khi làm. Nếu công việc qua nhiều vai trò, dùng các skill tương ứng với từng phần.

| Công việc | Skill |
|---|---|
| Xác định vấn đề, phạm vi MVP, mục tiêu và ưu tiên | [mapai-po](.agents/skills/mapai-po/SKILL.md) |
| Viết story và nối yêu cầu, tiêu chí nghiệm thu, quy tắc nghiệp vụ với ca kiểm thử (US/AC/BR/TC) | [mapai-ba](.agents/skills/mapai-ba/SKILL.md) |
| Đối chiếu Figma, màn hình, token và component | [mapai-figma](.agents/skills/mapai-figma/SKILL.md) |
| Triển khai story hoặc sửa lỗi trong frontend | [mapai-dev](.agents/skills/mapai-dev/SKILL.md) |
| Thiết kế ca kiểm thử, kiểm tra nghiệm thu và ghi lỗi | [mapai-qa](.agents/skills/mapai-qa/SKILL.md) |
| Lập kế hoạch sprint, theo dõi increment, review và retro | [mapai-scrum](.agents/skills/mapai-scrum/SKILL.md) |

## Kiểm thử và ghi nhận minh chứng

- Cài phụ thuộc với `npm ci` khi cần. Với thay đổi frontend, chọn kiểm tra phù hợp trong `npm test`, `npm run lint` và `npm run build`. Với thay đổi luồng UI, dùng thêm `npm run test:browser` khi có ca liên quan. Cài Chromium bằng `npx playwright install chromium` hoặc trỏ `MAPAI_BROWSER_PATH` tới trình duyệt Chromium sẵn có. [Lệnh dự án](package.json) · [Cách chạy Playwright](docs/mapai-scrum/W4/results.md)
- Ghi SHA làm cơ sở kiểm tra, thay đổi cục bộ nếu có, thời điểm thực, môi trường, lệnh hoặc mã TC, kết quả và hạn chế. Phân biệt kiểm thử với fixture, tích hợp backend thật, UAT và xác minh bản triển khai. Mục chưa kiểm chứng cần ghi rõ trạng thái và lý do. [Ca kiểm thử](docs/mapai-scrum/W4/cases.md) · [Báo cáo QA](docs/mapai-scrum/W5/test-report.md)
- Khi có minh chứng cho một đầu ra, cập nhật đúng dòng trong checklist và dẫn đến file, test hoặc kết quả liên quan. Dùng ngày, tác giả và thông tin review thực tế. Ghi nhận UAT, chỉ số và triển khai dựa trên kết quả quan sát được.

## Làm việc với Git và cấu hình

- Theo quy ước nhánh, commit và review chéo của nhóm. Chỉ push, merge hoặc ghi đè lịch sử khi được yêu cầu. [Quy trình đóng góp](CONTRIBUTING.md)
- Dùng `.env.example` làm mẫu cấu hình và coi mọi biến `VITE_*` là công khai. Giữ dữ liệu cá nhân, token và khóa bí mật ngoài Git, log và ảnh minh chứng. [Cấu hình mẫu](.env.example)

## Kế hoạch phối hợp

Khi lập kế hoạch bổ sung minh chứng, dùng checklist hiện hành để xác định mục cần làm và dùng bản audit làm mốc đối chiếu. Chọn việc đã có đủ đầu vào và xác nhận người thực hiện, người review theo phân công của nhóm. [Kế hoạch đan xen 36 mục](docs/mapai-scrum/interleaved-execution.md) · [Mốc audit](docs/mapai-scrum/evidence/coverage-2026-12-25.md) · [Bảng vai trò](docs/mapai-scrum/team-work-plan.md)
