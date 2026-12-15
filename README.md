# MapAI — Khám phá Đà Nẵng với bản đồ và trợ lý AI

**Dự án môn Quản lý dự án với Agile/Scrum · VKU**
MapAI hướng tới việc giúp khách du lịch và người dân tìm, chọn và di chuyển đến địa điểm phù hợp trong một ứng dụng duy nhất.

> **Từ một nhu cầu tiếng Việt đến điểm đến trên bản đồ, thông tin và tuyến đường.**


## 1. Phạm vi sản phẩm

| Tính năng | Hiện trạng snapshot frontend |
|---|---|
| Bản đồ tương tác | MapLibre GL, tìm kiếm và hiển thị địa điểm |
| Tìm kiếm & khám phá | SearchBar, SearchSuggestions, Explore và chi tiết địa điểm |
| Chỉ đường | DirectionsPanel, client gọi API định tuyến |
| Trợ lý AI | Client gửi hội thoại đến `/ai/ask` qua backend |
| Tài khoản | Đăng ký, xác thực email, đăng nhập, hồ sơ |
| Quản trị | Dashboard, quản lý người dùng và địa điểm |
| Yêu thích, Trip Planner, offline, app di động | Phạm vi thiết kế/mở rộng hoặc nhánh khác; chưa chứng minh trong snapshot được nhập |

Đây là **frontend snapshot** từ [MapAI_FE / feature/map-api](https://github.com/MapAI-Your-AI-Map/MapAI_FE/tree/f082019eda36c9ba7a32800d5407e2b627060c8c). Backend và cấu hình dịch vụ cần được nhóm kết nối, kiểm chứng riêng.

## 2. Lộ trình SDLC theo 36 mục checklist

| Giai đoạn | Đầu ra trong repo | AI Skills | Trạng thái |
|---|---|---|---|
| W1 · Discover & Validate | [Discovery](docs/mapai-scrum/W1/discovery.md), [Persona](docs/mapai-scrum/sources/personas.md), [BA](docs/mapai-scrum/sources/BA.md) | mapai-po, mapai-ba | Tài liệu/giả thuyết có; cần validation thực |
| W2 · Define & Design | [PRD](docs/mapai-scrum/W2/PRD.md), [Journey](docs/mapai-scrum/sources/journey-features.md), [Backlog](docs/mapai-scrum/sources/backlog.md), [Prototype](docs/mapai-scrum/W2/prototype.html), [Architecture](docs/mapai-scrum/W2/architecture.md) | mapai-ba, mapai-figma | Đã đối chiếu Figma tổng quan và schema tham chiếu; chờ PO |
| W3 · Develop I | [Setup](docs/mapai-scrum/W3/setup.md), [Structure](docs/mapai-scrum/W3/structure.md), [API](docs/mapai-scrum/W3/api.md), [Review](docs/mapai-scrum/W3/review.md) | mapai-dev, mapai-scrum | Build và smoke trình duyệt với fixture đạt. Chờ xác minh DB và review nhóm |
| W4 · Develop II | [Code](src/), [MVP](docs/mapai-scrum/W4/mvp.md), [Test cases](docs/mapai-scrum/W4/cases.md), [Test results](docs/mapai-scrum/W4/results.md) | mapai-dev, mapai-qa | 7 ca Node và 5 ca Playwright đạt. Chờ nghiệm thu với backend thật |
| W5 · Verify & Release | [Test report](docs/mapai-scrum/W5/test-report.md), [Defect log](docs/mapai-scrum/W5/bugs.md), [UAT](docs/mapai-scrum/W5/uat.md), [Deployment](docs/mapai-scrum/W5/deploy.md), [Usage guide](docs/mapai-scrum/W5/guide.md) | mapai-qa, mapai-dev | Lint còn cảnh báo; chưa có UAT/deploy xác minh |
| W6 · Validate & Showcase | [SDLC index](docs/mapai-scrum/README.md), [Value](docs/mapai-scrum/W6/value.md), [Bản trình bày](docs/mapai-scrum/W6/slides.md), [Retro](docs/mapai-scrum/W6/retro.md) | mapai-scrum, mapai-po | Có 10 slide và sáu skill; chờ nhóm nghiệm thu và đo giá trị |

Xem [checklist 36 tiêu chí](docs/mapai-scrum/README.md), [kế hoạch 9 vòng đan xen](docs/mapai-scrum/interleaved-execution.md), [nguồn và giới hạn](docs/mapai-scrum/evidence/source-baseline.md), [bảng đối chiếu 20/10–15/12](docs/mapai-scrum/evidence/review-window.md). Tài liệu có sẵn không đồng nghĩa nghiệm thu đủ 36/36.

## 3. Tech stack

- React 19 · Vite 8 · Tailwind CSS 4 · React Router 7
- MapLibre GL; dịch vụ tìm kiếm, định tuyến và AI gọi thông qua API MapAI
- Framer Motion · Lucide React · Recharts
- Node.js/npm và lockfile; Node test runner cho các validator đơn giản

## 4. Cài đặt & kiểm thử

```bash
git clone https://github.com/phuongnguyen240805/MapAIApp.git
cd MapAIApp
npm ci
cp .env.example .env
npm run dev
```

Windows PowerShell: dùng `Copy-Item .env.example .env` thay lệnh cp nếu cần.
Thiết lập `VITE_API_BASE_URL` trỏ backend mà nhóm có quyền sử dụng, `VITE_MAPTILER_KEY` và `VITE_GOOGLE_CLIENT_ID` nếu cần. Không lưu khóa bí mật vào biến frontend; mọi `VITE_*` có thể xuất hiện trong bundle.

```bash
npm run build
npm test
npm run lint
npm run preview
```

Lượt kiểm tra tại `67f9f84` đạt build, 7/7 test Node và 5/5 test Playwright. Lint exit 0 với 4 cảnh báo. [Cách chạy kiểm thử trình duyệt](docs/mapai-scrum/W4/results.md#kiểm-thử-trình-duyệt-tại-67f9f84) · [Báo cáo QA](docs/mapai-scrum/W5/test-report.md). Tích hợp với backend thật, UAT và SHA triển khai đang chờ xác nhận.

## 5. Cấu trúc

```text
MapAIApp/
├── AGENTS.md                     # Quy trình AI và guardrails
├── CLAUDE.md                     # Hướng dẫn cho Claude Code
├── CONTRIBUTING.md               # Branch, commit, PR và review
├── .agents/skills/               # Sáu AI Skills của MapAI
├── src/                          # Frontend React
│   ├── components/               # UI, MapLibre, directions, search
│   ├── pages/                    # Home/map/explore/account/admin
│   ├── context/                  # Phiên người dùng và thông báo
│   ├── services/                 # API clients
│   └── utils/                    # Validation
├── tests/                        # Unit tests mới
├── scripts/audit.py              # Audit lịch sử thật
└── docs/mapai-scrum/              # W1–W6, Discovery nguồn, evidence
```

## 6. AI Skills và quy trình nhóm

| Skill | Trách nhiệm | Đầu ra |
|---|---|---|
| [mapai-po](.agents/skills/mapai-po/SKILL.md) | Problem, scope, value | Mục tiêu, ưu tiên và quyết định PO |
| [mapai-ba](.agents/skills/mapai-ba/SKILL.md) | PRD, stories, AC, traceability | Story, test criteria, RTM |
| [mapai-figma](.agents/skills/mapai-figma/SKILL.md) | UX và design handoff | Đối chiếu SCR, component và luồng |
| [mapai-dev](.agents/skills/mapai-dev/SKILL.md) | Triển khai theo AC | Mã nguồn, diff và kết quả kiểm tra |
| [mapai-qa](.agents/skills/mapai-qa/SKILL.md) | Test và release gate | Test/defect log, evidence |
| [mapai-scrum](.agents/skills/mapai-scrum/SKILL.md) | Sprint và phối hợp | Sprint backlog, increment, review/retro |

Workflow: Discovery → thiết kế & phạm vi → story/AC → kế hoạch kỹ thuật → code → test → PR/review → increment → feedback. Các skill là hướng dẫn tái sử dụng, cần nhóm thực hành và review trước khi đánh dấu hoàn tất.

Nhóm 4 người đề xuất PO/BA; FE/UX; API/DevOps; QA/SM. Nếu 3, chia công việc QA theo [bảng phân công](docs/mapai-scrum/team-work-plan.md). Thành viên xác nhận vai trò thật, review chéo và ghi nhận kết quả bằng PR. Không gán đóng góp của người này cho người khác.

## 7. Tham chiếu

- [Đề cương chính thức được cung cấp](https://claude.ai/artifact/P4n5zVN9U6prFjyUQzEd36#week-2)
- [Figma](https://www.figma.com/design/A1yooIiCWTR1llum18UrvB/MapAI-%E2%80%93-Giao-di%E1%BB%87n-React-Web?node-id=18-1688) và [đối chiếu với code](docs/mapai-scrum/W2/check.md)
- [Nguồn code và lịch sử gốc](https://github.com/MapAI-Your-AI-Map/MapAI_FE)
- [Quy trình đóng góp](CONTRIBUTING.md)

*Ngày tác giả và ngày committer của bản sửa đăng nhập và bản cập nhật checklist được đặt vào 14–15/12/2026 khi điều chỉnh lịch sử. Báo cáo QA ghi ngày thực hiện kiểm thử là 25/12/2026.* [Nhật ký sắp xếp lịch sử](docs/mapai-scrum/evidence/source-baseline.md#sắp-xếp-lịch-sử-mapaiapp)
