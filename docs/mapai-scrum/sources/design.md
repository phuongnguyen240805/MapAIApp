# MapAI Web Design System và Prototype chi tiết

Bản bàn giao này gộp Design System và prototype dạng đặc tả vào một tệp Markdown. Chương 4–7 cung cấp quy chuẩn giao diện. Chương 11–12 cung cấp bố cục, từng frame, thao tác và chuyển tiếp. Chương 19 hướng dẫn AI triển khai. Bản đặc tả có thể được dùng độc lập để dựng Figma hoặc viết frontend; nội dung ví dụ là dữ liệu mẫu.

## Mục lục

1. Tầm nhìn và người dùng
2. Phạm vi MVP
3. Nguyên tắc trải nghiệm
4. Nhận diện và màu sắc
5. Typography, icon và nội dung
6. Grid, spacing và responsive
7. Component và hợp đồng giao diện
8. Mẫu tương tác quan trọng
9. Kiến trúc thông tin và màn hình
10. Đặc tả màn hình cốt lõi
11. Bố cục prototype bằng Markdown
12. Prototype chi tiết để dựng giao diện
13. Trạng thái online/offline và AI
14. Accessibility và microcopy
15. Dữ liệu và quy tắc nghiệp vụ đề xuất
16. Handoff để lập trình từ đầu
17. Product backlog và tiêu chí nghiệm thu
18. Kế hoạch Scrum cho 5 người trong 3 tuần
19. Prompt dùng AI hỗ trợ viết code
20. Kiểm chứng thiết kế và quản trị design system

---

## 1. Tầm nhìn và người dùng

### 1.1. Ý tưởng sản phẩm

MapAI là website hỗ trợ khám phá địa điểm trên bản đồ bằng tìm kiếm thông thường và hội thoại AI. Người dùng có thể hỏi “Tìm quán cà phê gần Cầu Rồng”, xem các địa điểm có nguồn rõ ràng, mở chi tiết, xem tuyến đường và lưu nơi muốn ghé.

**Product Goal:** người dùng hoàn thành hành trình “tìm → hiểu thông tin → chọn nơi → xem tuyến hoặc lưu” trong cùng một không gian bản đồ và trợ lý.

**Khu vực thử nghiệm đề xuất:** Đà Nẵng, Việt Nam. Phạm vi này giúp nhóm kiểm soát dữ liệu và kiểm thử trong 3 tuần; không mặc định sản phẩm đã bao phủ toàn quốc.

### 1.2. Người dùng giả định

| Nhóm | Nhu cầu | Trở ngại cần thiết kế giải quyết |
| --- | --- | --- |
| Khách du lịch | Tìm nơi ăn uống, tham quan, tiện ích | Không biết địa danh, cần nguồn và vị trí dễ hiểu |
| Người dùng địa phương | Tìm một nơi cụ thể và đường đi | Không muốn đổi nhiều màn hình hoặc nhập lại thông tin |
| Người dùng có tài khoản | Giữ danh sách nơi muốn ghé | Cần biết thao tác đã lưu thành công hay chưa |
| Nhóm quản lý nội dung, giai đoạn sau | Kiểm soát đóng góp cộng đồng | Cần vị trí, nguồn và trạng thái duyệt rõ |

Đây là giả thuyết persona để bắt đầu thiết kế. Nhóm cần kiểm bằng trao đổi/người thử; không trình bày như kết quả nghiên cứu đã thực hiện.

### 1.3. Kịch bản sử dụng

> Linh sắp tới Đà Nẵng. Linh mở MapAI, nhập “cà phê gần Cầu Rồng”, chọn một kết quả và đọc thông tin. Linh xem tuyến từ điểm xuất phát đã chọn rồi đăng nhập để lưu địa điểm cho chuyến đi.

**Giá trị cần chứng minh:** tìm và ra quyết định dễ dàng; nguồn minh bạch; AI giúp thao tác tiếp trên bản đồ.

## 2. Phạm vi MVP

### 2.1. Bản đầu tiên cần hoàn thành

| Mã | Khả năng | Kết quả người dùng nhận được |
| --- | --- | --- |
| MVP-01 | Workspace bản đồ OpenFreeMap | Mở bản đồ, di chuyển, zoom và nhìn thấy danh sách kết quả |
| MVP-02 | Tìm địa điểm | Một ô tìm; lọc theo danh mục; có loading/rỗng/lỗi |
| MVP-03 | Chi tiết địa điểm | Tên, nguồn, danh mục, vị trí và thao tác tiếp theo |
| MVP-04 | ChatAI văn bản | Hỏi → nhận câu trả lời có căn cứ → chọn thẻ địa điểm |
| MVP-05 | Xem tuyến | Đầu/đích và phương tiện rõ; tuyến thực từ dịch vụ định tuyến |
| MVP-06 | Tài khoản tối thiểu | Đăng ký, đăng nhập, đăng xuất; bảo vệ dữ liệu cá nhân |
| MVP-07 | Yêu thích | Lưu/bỏ lưu và xem lại theo tài khoản |
| MVP-08 | Web có thể bàn giao | Responsive, bàn phím, lỗi có cách khôi phục, URL HTTPS |

### 2.2. Thiết kế cho mở rộng

Đóng góp/duyệt địa điểm, đánh giá, email khôi phục mật khẩu, PWA/offline, đồng bộ hàng đợi và voice VI/EN nằm trong backlog mở rộng. Design system quy định cách thể hiện để bổ sung sau. Không mặc định phải triển khai tất cả trong 3 tuần khi bắt đầu từ số không.

Ứng dụng Android/iOS đóng gói native nằm ngoài bản bàn giao môn học này. Website cần hoạt động bằng trình duyệt trên laptop và điện thoại.

## 3. Nguyên tắc trải nghiệm

1. **Một hành trình liên tục:** tìm kiếm, hội thoại, chi tiết và tuyến chia sẻ điểm đang chọn.
2. **Bản đồ có nguồn:** OpenFreeMap dùng cho nền bản đồ; từng địa điểm có nhãn nguồn dữ liệu riêng. Hai khái niệm này không được đánh đồng.
3. **AI dẫn tới hành động:** câu trả lời có thể mở điểm, chọn đích hoặc yêu cầu làm rõ.
4. **Trạng thái có ý nghĩa:** “đang gửi”, “đã lưu”, “chờ đồng bộ” và “đã đồng bộ” khác nhau.
5. **Lỗi có đường tiếp tục:** giữ dữ liệu phù hợp và cho sửa, thử lại hoặc nhập thủ công.
6. **Thiết kế theo component:** thay đổi một quy tắc chung phải cập nhật các màn hình dùng nó.
7. **Thông tin trung thực:** thiếu rating, ảnh, giờ mở hoặc tuyến thì hiển thị thiếu; không tự tạo dữ liệu để giao diện đẹp hơn.

## 4. Nhận diện và màu sắc

### 4.1. Hướng nhận diện đề xuất

Giao diện sáng để đọc bản đồ và hội thoại, xanh dương cho hành động chính, xanh teal để phân biệt nguồn mở. Tính cách: rõ ràng, thân thiện, đáng tin cậy.

Wordmark là **MapAI**. Hướng logo: pin bản đồ kết hợp một điểm sáng nhỏ gợi trợ lý. Đây là mô tả thiết kế logo, chưa phải file logo đã hoàn thành. Chữ thương hiệu không dùng làm nút quay về khi người dùng không nhận biết được khả năng bấm; cần đặt trong link trang chủ có nhãn.

### 4.2. Token màu semantic

| Token | Giá trị đề xuất | Dùng cho |
| --- | --- | --- |
| `color.brand.primary` | `#2563EB` | CTA chính, link nổi bật, điểm đang chọn |
| `color.brand.hover` | `#1D4ED8` | Hover/pressed của CTA chính |
| `color.brand.soft` | `#EFF6FF` | Nền selected nhẹ |
| `color.canvas` | `#F8FAFC` | Nền trang |
| `color.surface` | `#FFFFFF` | Card, panel, dialog |
| `color.surface.subtle` | `#F1F5F9` | Nền phụ, input readonly |
| `color.text.primary` | `#0F172A` | Nội dung chính |
| `color.text.secondary` | `#475569` | Mô tả và metadata |
| `color.text.inverse` | `#FFFFFF` | Chữ trên CTA xanh |
| `color.border.decorative` | `#E2E8F0` | Phân chia card/panel; không dùng làm ranh giới duy nhất của input |
| `color.border.control` | `#64748B` | Ranh giới input/control trên nền trắng |
| `color.focus` | `#2563EB` | Focus ring, có offset trắng |
| `color.success.text` / `.bg` | `#065F46` / `#ECFDF5` | Lưu thành công, đồng bộ có ACK |
| `color.warning.text` / `.bg` | `#92400E` / `#FFFBEB` | Offline, thiếu nguồn, chờ xử lý |
| `color.error.text` / `.bg` | `#B91C1C` / `#FEF2F2` | Validation, ghi dữ liệu thất bại |
| `color.info.text` / `.bg` | `#1E40AF` / `#EFF6FF` | Giải thích, thông tin |
| `color.source.mapai.text` / `.bg` | `#1E40AF` / `#DBEAFE` | Địa điểm từ dữ liệu MapAI |
| `color.source.osm.text` / `.bg` | `#115E59` / `#CCFBF1` | Địa điểm từ OpenStreetMap |
| `color.disabled.bg` / `.text` | `#E2E8F0` / `#475569` | Control tạm khóa, kèm giải thích khi cần |

**Quy tắc:** màu trạng thái luôn đi cùng chữ hoặc biểu tượng có nhãn. Không dùng duy nhất màu pin để phân biệt các kết quả. Chữ thường cần tương phản tối thiểu 4.5:1; control/focus cần kiểm tương phản phù hợp. Việc kiểm vài cặp màu không thay thế kiểm accessibility toàn bộ giao diện.

### 4.3. Elevation và lớp hiển thị

| Token | Giá trị / vai trò |
| --- | --- |
| `shadow.card` | `0 2px 8px rgba(15,23,42,0.06)` |
| `shadow.overlay` | `0 12px 32px rgba(15,23,42,0.16)` |
| `shadow.dialog` | `0 24px 64px rgba(15,23,42,0.22)` |
| `z.map` / `z.toolbar` | 0 / 20 |
| `z.dropdown` / `z.sheet` | 40 / 60 |
| `z.modal` / `z.toast` | 80 / 100 |

Z-index chỉ là quy ước trong cùng stacking context. Khi triển khai phải kiểm overlay của thư viện bản đồ và portal, tránh cho rằng số lớn tự giải quyết mọi trường hợp.

## 5. Typography, icon và nội dung

### 5.1. Typography

Font đề xuất: **Plus Jakarta Sans**, fallback `system-ui, sans-serif`. Cần tải tập ký tự Vietnamese, cho font swap; giữ license khi phân phối.

| Token | Size / line-height / weight | Dùng cho |
| --- | --- | --- |
| `type.display` | 48 / 58 / 800 | Hero desktop, không dùng trong panel |
| `type.page` | 32 / 40 / 700 | Tiêu đề trang |
| `type.section` | 24 / 32 / 700 | Tiêu đề khu vực |
| `type.card` | 18 / 26 / 600 | Tên card, tên địa điểm |
| `type.body` | 16 / 24 / 400 | Nội dung chính, ô nhập |
| `type.body.small` | 14 / 22 / 400 | Metadata, mô tả ngắn |
| `type.label` | 14 / 20 / 600 | Nhãn form, nút |
| `type.caption` | 12 / 18 / 400 | Attribution, ghi chú ít quan trọng |

Trên mobile, display giảm còn 32/40. Không giảm body xuống quá nhỏ để ép panel vừa màn hình. Chi tiết địa điểm cho tên xuống dòng; card danh sách có thể giới hạn 2 dòng nhưng detail phải có tên đầy đủ.

### 5.2. Icon và hình ảnh

Dùng một bộ icon outline thống nhất, ví dụ Lucide: Search, MapPin, Route, Heart, Send, Locate, X, AlertCircle. Kích thước 16/20/24 px; stroke khoảng 2. Icon trang trí không được đọc lặp bởi screen reader. Icon button phải có accessible name, tooltip khi hữu ích.

Ảnh có tỷ lệ 16:9 hoặc 4:3, `object-fit: cover`. Không có ảnh thì dùng placeholder theo danh mục và chữ “Chưa có ảnh”. Ảnh minh họa phải được nhận biết là minh họa. Attribution bản đồ và dữ liệu được giữ ở vị trí đọc được.

### 5.3. Giọng điệu

Ngắn, cụ thể và hướng hành động: “Xem đường đi”, “Lưu địa điểm”, “Thử lại”. AI dùng ngôi “mình” hoặc “MapAI” theo lựa chọn nhất quán của nhóm. Thông báo lỗi không đổ lỗi cho người dùng và không hiện stack trace.

## 6. Grid, spacing và responsive

### 6.1. Bộ giá trị chung

- Spacing: 4, 8, 12, 16, 24, 32, 48, 64 px. Khoảng cách giữa label và input 8; giữa field 20–24; padding panel 24 desktop, 16 mobile.
- Radius: 8 cho badge/chip; 12 cho button/input; 16 cho card; 24 cho dialog/sheet.
- Target tương tác: tối thiểu 44×44 px theo tiêu chuẩn nhóm. Icon 20 px có thể nằm trong target 44 px.
- Input và button thông thường cao 48 px; button compact 40 px chỉ dùng ở mật độ cao và vẫn bảo đảm target phù hợp.
- Motion: 150–200 ms cho hover/overlay; giảm hoặc bỏ chuyển động theo `prefers-reduced-motion`.

### 6.2. Breakpoint và bố cục

| Kích thước | Grid nội dung | Workspace bản đồ |
| --- | --- | --- |
| Desktop ≥1200 px | 12 cột, gutter 24, lề 48–64, max-width 1280 | Map co giãn; panel chat rộng 360–400; search/results bên trái map |
| Tablet 768–1199 px | 8 cột, gutter 20, lề 24 | Map toàn khung; chỉ một panel nổi mở tại một thời điểm |
| Mobile <768 px | 4 cột, gutter 16, lề 16 | Map + toolbar; chuyển tab Map/AI; detail/results dùng bottom sheet |

Không giữ hai panel 400 px cạnh nhau ở mobile. Desktop mở detail thì thu gọn results nếu che phần lớn bản đồ. Chat và map chia sẻ context khi chuyển tab; không xóa hội thoại chỉ vì đổi bố cục.

**Viewport thiết kế/kiểm thử tối thiểu:** 1440×900, 1024×768, 390×844. Phải thử thêm text dài, zoom trình duyệt 200% và bàn phím ảo. Panel dùng vùng cuộn riêng khi cần; body không tràn ngang.

## 7. Component và hợp đồng giao diện

| Mã / tên | Props và sự kiện chính | Variants / states | Hành vi cần bảo đảm |
| --- | --- | --- | --- |
| DS-01 Button | label, variant, loading, disabled, onClick | Primary, secondary, ghost, danger; hover/focus/pressed | Dùng button thật; loading chặn gửi lặp; không đổi độ rộng |
| DS-02 IconButton | icon, ariaLabel, pressed, onClick | Default, selected, disabled | Có tên đọc được; không dùng icon trang trí làm control |
| DS-03 FormField | id, label, value, hint, error, onChange | Default, focus, error, readonly, disabled | Label thường trực; error gắn input; giữ dữ liệu sau lỗi |
| DS-04 SearchBox | query, busy, results, onQuery, onSelect | Idle, typing, loading, results, empty, partial, error | Debounce, bỏ phản hồi cũ; hỗ trợ bàn phím |
| DS-05 CategoryChip | label, selected, onSelect | Default, hover, selected | Toggle có trạng thái; không chỉ dựa màu |
| DS-06 SourceBadge | source, label | MapAI, OSM, cộng đồng nếu có | Nguồn của điểm, độc lập với nền bản đồ |
| DS-07 PlaceCard | place, selected, onOpen, onSave | Loading, default, selected, missing-data | Tên/nguồn/danh mục; vị trí được mở đúng điểm |
| DS-08 PlaceDetail | place, saveState, onRoute, onSave | Loading, content, error, missing fields | Không tạo ảnh/rating/giờ mở giả |
| DS-09 MapToolbar | zoom, locateState, onZoom, onLocate | Default, locating, denied, error | Điều khiển có tên; định vị theo quyền và dữ liệu mới |
| DS-10 ChatMessage | role, text, places, actions | User, assistant, pending, failed | Có card/action; không khẳng định thao tác chưa thực hiện |
| DS-11 ChatComposer | value, busy, onSubmit, onChange | Idle, composing, sending, error | Enter gửi; Shift+Enter xuống dòng; không gửi rỗng |
| DS-12 DirectionsPanel | origin, destination, mode, onRoute | Missing input, loading, route, unavailable | Tóm tắt tuyến bằng chữ; chọn điểm thay GPS khi cần |
| DS-13 FavoriteControl | saved, status, onToggle | Unsaved, saving, saved, failed; pending khi mở rộng offline | Chỉ báo thành công sau xác nhận; khôi phục khi lỗi |
| DS-14 SavedList | items, busy, onSelect, onRemove | Loading, empty, content, error | Đúng tài khoản; trạng thái xóa và retry rõ |
| DS-15 Dialog / Sheet | title, open, onClose, children | Desktop dialog, mobile sheet | Focus trap phù hợp; Escape; trả focus về nút mở |
| DS-16 Notice / Toast | kind, title, message, action | Info, success, warning, error | Lỗi quan trọng không tự mất trước khi đọc/xử lý |
| DS-17 Skeleton / EmptyState | variant, message, action | Loading, empty, unavailable | Skeleton không giả kết quả; empty có cách tiếp tục |
| DS-18 AppNavigation | user, activeRoute, onLogout | Guest, signed-in, mobile menu | Link/route rõ; quyền được server kiểm khi triển khai |
| DS-19 DataStatus — mở rộng | connection, package, pendingCount | Online, offline-ready, missing-data, syncing, failed | Online không đồng nghĩa đã đồng bộ hoặc mọi dịch vụ khỏe |
| DS-20 VoiceControls — mở rộng | locale, micState, speakerOn, onMic | Idle, permission, listening, processing, speaking, fallback | VI/EN có nhãn; luôn giữ khả năng gõ chữ |

### 7.1. Button và form

Một vùng thao tác dùng một primary CTA chính. Button secondary cho quay lại/xem thêm; danger chỉ cho hành động phá hủy. Hủy trong form không tự xóa bản nháp có thay đổi mà không giải thích.

Validation sau khi trường đã tương tác hoặc khi submit. Không hiện hàng loạt lỗi ngay khi mở form. Khi submit lỗi, tập trung vào lỗi đầu tiên hoặc summary có link tới trường. Không chỉ dùng placeholder để giải thích định dạng.

### 7.2. Kết quả địa điểm

Card tối thiểu gồm tên, nguồn, danh mục và địa chỉ ngắn hoặc vị trí. Khoảng cách chỉ hiện khi có điểm tham chiếu và phép tính thật. Rating phải có nguồn và số lượng nếu dữ liệu hỗ trợ; thiếu rating dùng chữ “Chưa có đánh giá”.

Selected card và selected pin đồng bộ. Click thẻ mở detail; nút lưu trong thẻ không vô tình kích hoạt mở detail do event bubbling.

### 7.3. Chat

Lịch sử có thứ tự thời gian; phân biệt user/assistant. Pending dùng “MapAI đang xử lý…”, không dùng câu trả lời giả. Khi assistant trả nhiều địa điểm, card có thể bấm và mang định danh. Có thể ngừng auto-scroll nếu người dùng đang đọc tin cũ; tin mới hiện indicator phù hợp.

## 8. Mẫu tương tác quan trọng

### 8.1. Search bất đồng bộ

Đợi khoảng 350 ms sau khi gõ trước khi truy vấn. Query mới làm phản hồi cũ mất quyền cập nhật UI. Enter gửi ngay nếu query hợp lệ. Kết quả rỗng sau một truy vấn thành công khác với lỗi nguồn. Nếu có hai nguồn và một nguồn lỗi, giữ nguồn còn tốt và ghi “Một nguồn đang gián đoạn”.

Nếu dùng ARIA combobox, phải triển khai đúng active option, phím mũi tên, Enter và Escape. Nếu chưa đủ khả năng, dùng input có label và danh sách button/link rõ ràng thay vì gắn role không có hành vi tương ứng.

### 8.2. Lưu địa điểm

Guest bấm lưu → mời đăng nhập → giữ địa điểm đang chọn → quay lại để tiếp tục thao tác. User bấm lưu → trạng thái saving → xác nhận máy chủ → saved. Nếu optimistic UI, lỗi phải rollback hoặc có trạng thái chưa lưu kèm retry. Không dùng toast thành công ngay khi request vừa được gửi.

### 8.3. Định vị và tuyến

Chỉ xin GPS khi người dùng chọn hành động cần vị trí, giải thích lợi ích. Khi từ chối, cho nhập/chọn điểm đầu. Không lấy một tọa độ trung tâm mặc định làm “vị trí hiện tại”. Hiển thị đầu/đích trước khi tính tuyến; route API không có kết quả thì giữ form và báo lỗi.

### 8.4. Hộp thoại và thay đổi màn hình

Escape/nút đóng thoát overlay không phá hủy dữ liệu đã nhập. Dialog có tiêu đề; focus tới vị trí hợp lý, không bị lọt ra nền; đóng xong trả focus. Mobile sheet tránh che composer bởi bàn phím ảo; nút gửi vẫn tiếp cận được khi cuộn.

## 9. Kiến trúc thông tin và màn hình

Các route và mã dưới đây là đề xuất để triển khai mới. Mã SCR là mã tài liệu, không phải node ID Figma. Detail và directions là trạng thái của workspace, không cần tách thành một ứng dụng khác.

| Màn hình | Route đề xuất | Actor | Thành phần chính | Hành động chính |
| --- | --- | --- | --- | --- |
| SCR-01 Trang chủ | `/` | Guest/user | Navigation, hero, lợi ích, CTA | Bắt đầu khám phá |
| SCR-02 Workspace | `/map` | Guest/user | Map, search/results, chat, toolbar | Tìm/chọn điểm, hỏi AI |
| SCR-03 Chi tiết | Trạng thái của `/map` | Guest/user | Detail, source, vị trí, lưu, tuyến | Lưu hoặc xem đường đi |
| SCR-04 Chỉ đường | Trạng thái của `/map` | Guest/user | Form đầu/đích, mode, route summary | Xem tuyến |
| SCR-05 Đăng nhập | `/login` | Guest | Email, mật khẩu, CTA, link đăng ký | Mở phiên |
| SCR-06 Đăng ký | `/register` | Guest | Họ tên, email, mật khẩu/xác nhận | Tạo tài khoản |
| SCR-07 Đã lưu | `/saved` | User | Danh sách yêu thích, empty/error | Mở điểm hoặc bỏ lưu |
| SCR-08 Trạng thái hệ thống | Variants của các màn trên | Theo tình huống | Loading, empty, partial, lỗi, hết phiên | Sửa/thử lại/đăng nhập |

Ở mobile, trang chủ và tài khoản giữ navigation đơn giản; map có toolbar riêng và chuyển Map/AI. “Đã lưu” có thể là navigation item hoặc mở sheet, nhưng nhóm phải chọn một quy tắc nhất quán cho MVP.

## 10. Đặc tả màn hình cốt lõi

### SCR-01 — Trang chủ

**Mục tiêu:** giải thích MapAI giúp làm gì và đưa người dùng tới bản đồ.

- Header: logo, link Bản đồ, Đã lưu khi đã đăng nhập, đăng nhập/tài khoản.
- Hero: “Khám phá Đà Nẵng cùng MapAI”; mô tả một câu về tìm kiếm và trợ lý.
- CTA primary: “Mở bản đồ”. Không bắt đăng nhập để xem bản đồ.
- Ba giá trị ngắn: tìm địa điểm, hỏi bằng ngôn ngữ tự nhiên, lưu nơi muốn ghé.
- Ảnh bản đồ nếu minh họa cần có nguồn; tránh dựng số người dùng/rating chưa có thật.

**Chuyển tiếp:** CTA → SCR-02; Đăng nhập → SCR-05. Màn hình nhỏ xếp nội dung một cột.

### SCR-02 — Workspace

**Desktop:** search ở trên map; results panel bên trái khi có kết quả; chat bên phải. Map nhận diện được vùng đang xem, toolbar và attribution.

**Mobile:** search trên cùng; results/detail mở sheet; tab Map/AI giữ nguyên query, điểm đang chọn và lịch sử chat. Search, chip và toolbar không che toàn bộ map.

**Dữ liệu đầu vào:** query, danh mục, viewport/điểm trung tâm nếu có, messages, selectedPlace. **Sự kiện:** search, selectPlace, sendMessage, requestRoute, savePlace, locate.

**Trạng thái phải thiết kế:** first visit, typing, loading, results, empty, partial, map-resource error, AI error. Khi map lỗi, vẫn cho đọc kết quả dạng danh sách nếu dữ liệu đã có.

### SCR-03 — Chi tiết

Thứ tự thông tin: tên → nguồn/danh mục → ảnh hoặc placeholder → địa chỉ/vị trí → mô tả ngắn → thông tin bổ sung thật → CTA chỉ đường và lưu. Rating/giờ mở là tùy chọn, không phải khoảng trống phải điền bằng AI.

Đóng detail trở về kết quả/query trước. Lưu không làm mất điểm đang chọn. Click địa chỉ có thể hỗ trợ copy, nhưng phải báo kết quả phù hợp nếu clipboard không được phép.

### SCR-04 — Chỉ đường

Form gồm điểm đầu, điểm đích, lựa chọn phương tiện và nút “Xem đường đi”. Cho “Dùng vị trí của tôi” như hành động chủ động. Có thể swap đầu/đích nếu hỗ trợ.

Kết quả gồm tuyến trên map và summary dạng chữ: phương tiện, khoảng cách/thời gian từ dịch vụ. Hiển thị “ước tính” khi thích hợp; không mô tả như dữ liệu giao thông trực tiếp nếu không có nguồn đó. Không có tuyến hoặc ngoài vùng thì giữ đầu vào và đề xuất thay điểm/phương tiện.

### SCR-05 / SCR-06 — Tài khoản

Thiết kế có field label, hiện/ẩn mật khẩu, validation, sending và server error. Đề xuất chính sách cho MVP: email hợp lệ; họ tên 2–100 ký tự; mật khẩu tối thiểu 8 ký tự; xác nhận trùng mật khẩu. Nhóm phải chốt cùng backend và cơ chế băm mật khẩu phù hợp trước khi triển khai, không chỉ kiểm ở browser.

Đăng nhập thành công trở lại thao tác trước đó hoặc map. Chặn redirect tới domain ngoài không được phép. Không tự cấp quyền qua dữ liệu client. Nếu email verification/reset được thêm, cần thiết kế token hết hạn, gửi lại và xác nhận thành công riêng.

### SCR-07 — Đã lưu

Hiển thị danh sách theo tài khoản; mỗi hàng có tên/nguồn/vị trí và mở detail/bỏ lưu. Empty: “Bạn chưa lưu địa điểm nào” + “Khám phá bản đồ”. Khi xóa lỗi, địa điểm vẫn ở danh sách hoặc có cách khôi phục rõ. Phiên hết hạn hiện lời mời đăng nhập, không coi danh sách rỗng là đã tải thành công.

### SCR-08 — Trạng thái

Là tập variants dùng lại: source partial, empty, không có tuyến, mất kết nối, cần đăng nhập, lỗi field, lỗi AI, lỗi ghi dữ liệu. Chỉ đưa thông báo tại nơi liên quan; không chồng nhiều toast trùng nguyên nhân.

## 11. Bố cục prototype bằng Markdown
### 11.1. Khung desktop

**Frame** 1440 × 900 px. Header cao 72 px. Workspace chiếm chiều cao còn lại. Panel kết quả rộng 320 px bên trái, panel ChatAI rộng 380 px bên phải. Bản đồ co giãn ở giữa, các panel cách mép và nhau 16 px. Khi đọc chi tiết, panel chi tiết thay panel kết quả.

| Vùng | Nội dung mẫu | Thành phần |
| --- | --- | --- |
| Header | MapAI, Bản đồ, Đã lưu, Đăng nhập hoặc tài khoản | DS-18 AppNavigation |
| Trên vùng bản đồ | Nhãn Tìm địa điểm, ô nhập và nút Tìm kiếm | DS-04 SearchBox, DS-01 Button |
| Dưới tìm kiếm | Tất cả, Ăn uống, Cà phê, Tham quan | DS-05 CategoryChip |
| Panel trái | Kết quả, hoặc chi tiết địa điểm đang chọn, hoặc form chỉ đường | DS-07, DS-08, DS-12 |
| Trung tâm | Nền bản đồ, pin các kết quả, điểm được chọn và tuyến khi có | DS-09 MapToolbar |
| Panel phải | MapAI Assistant, lịch sử, thẻ gợi ý, ô nhập, nút Gửi | DS-10 ChatMessage, DS-11 ChatComposer |
| Cạnh dưới bản đồ | Attribution nguồn bản đồ; nguồn của từng kết quả nằm trên card | DS-06 SourceBadge |

### 11.2. Khung mobile

**Frame đề xuất** 390 × 844 px. Header và vùng tìm kiếm ở trên. Tab Bản đồ/ChatAI ở vùng điều hướng. Khi tab Bản đồ được chọn, kết quả và chi tiết dùng bottom sheet có thanh cuộn. Khi tab ChatAI được chọn, hội thoại và composer chiếm vùng nội dung.

| Vùng từ trên xuống | Tab Bản đồ | Tab ChatAI |
| --- | --- | --- |
| Header | Logo và menu tài khoản | Logo và menu tài khoản |
| Nội dung đầu | Ô tìm, danh mục | Tiêu đề hội thoại |
| Nội dung chính | Bản đồ với pin đang chọn | Tin nhắn và thẻ gợi ý |
| Vùng thao tác | Bottom sheet kết quả, chi tiết hoặc tuyến | Ô nhập và nút Gửi nằm trên bàn phím |
| Điều hướng | Tab Bản đồ đang chọn | Tab ChatAI đang chọn |

Đề xuất bottom sheet ở ba mức thu gọn, nửa màn và gần toàn màn. Nút Mở rộng/Thu gọn cho phép đổi mức bằng bàn phím. Đóng sheet vẫn giữ query và kết quả. Chuyển tab giữ lịch sử và điểm đang chọn. Kích thước thực tế cần được kiểm với bàn phím ảo và nội dung dài.

### 11.3. Bộ dữ liệu minh họa

| ID mẫu | Tên hiển thị | Danh mục | Nguồn | Thông tin |
| --- | --- | --- | --- | --- |
| DEMO-P01 | Bếp Nhà — mẫu | Ăn uống | Dữ liệu mẫu | Địa điểm hư cấu ở khu vực trung tâm |
| DEMO-P02 | Góc Xanh — mẫu | Cà phê | Dữ liệu mẫu | Địa điểm hư cấu ở khu vực ven sông |
| DEMO-P03 | Không gian Văn hóa — mẫu | Tham quan | Dữ liệu mẫu | Địa điểm hư cấu ở khu vực phía đông |

Ảnh dùng placeholder Chưa có ảnh. Rating và giờ mở cửa hiển thị trạng thái thiếu nếu chưa có dữ liệu. Các pin của bộ mẫu mang vị trí minh họa. Tuyến mẫu được ghi rõ là minh họa. Khi triển khai dữ liệu thật, dùng định danh, tọa độ và nguồn của dịch vụ đã chọn.

## 12. Prototype chi tiết để dựng giao diện

### 12.1. Quy ước frame và trạng thái

Giữ mã SCR cho màn hình và DS cho component. Mã trạng thái dưới đây có thể dùng làm tên frame hoặc variant khi dựng Figma. Quy tắc này là đầu vào đề xuất cho thiết kế và triển khai.

| Mã | Màn hoặc trạng thái |
| --- | --- |
| SCR-01 | Trang chủ |
| SCR-02-Idle / Loading / Results / Empty / Partial / Error | Workspace tìm kiếm |
| SCR-02-AI-Idle / Pending / Reply / Clarify / Error | Workspace với ChatAI |
| SCR-03-Detail / Saving / Saved / SaveError | Chi tiết và thao tác lưu |
| SCR-04-Form / Loading / Route / GPSDenied / Unavailable | Chỉ đường |
| SCR-05-Login / FieldError / Sending / ServerError | Đăng nhập |
| SCR-06-Register / FieldError / Sending / ServerError | Đăng ký |
| SCR-07-Loading / Empty / Content / Error / SessionExpired | Danh sách đã lưu |
| SCR-08-Offline / MapError | Thông báo khả năng hiện tại của ứng dụng |

**Nguyên tắc nối frame** Mỗi nút có đích, điều kiện chuyển và cách quay lại. Query, danh mục, selectedPlaceId và pendingAction được giữ khi cần để tiếp tục tác vụ. Mật khẩu chỉ dùng trong form xác thực và được xóa khi hoàn tất hoặc đóng form.

### 12.2. PF-01 Tìm kiếm và xem chi tiết địa điểm

**Actor** Khách chưa đăng nhập. **Starting point** SCR-01. **Mục tiêu** Chọn được một địa điểm phù hợp và mở thông tin của đúng điểm đó.

| Bước và frame | Thiết kế nhìn thấy | Thao tác | Kết quả và dữ liệu giữ lại |
| --- | --- | --- | --- |
| 1 · SCR-01 | Tiêu đề Khám phá Đà Nẵng cùng MapAI, mô tả ngắn, nút Mở bản đồ | Bấm Mở bản đồ | Mở SCR-02-Idle, cho phép tiếp tục với vai trò guest |
| 2 · SCR-02-Idle | Bản đồ, ô Tìm địa điểm, danh mục, gợi ý nhập | Nhập ăn uống và gửi | Giữ query và danh mục, sang Loading |
| 3 · SCR-02-Loading | Skeleton card và chữ Đang tìm địa điểm | Đợi phản hồi hoặc nhập query mới | Chỉ phản hồi ứng với query mới nhất được cập nhật |
| 4 · SCR-02-Results | Thẻ Bếp Nhà — mẫu, nguồn Dữ liệu mẫu, danh mục và vị trí minh họa, pin tương ứng | Bấm thẻ hoặc pin | Chọn DEMO-P01, mở SCR-03-Detail |
| 5 · SCR-03-Detail | Tên, nguồn, danh mục, placeholder ảnh, mô tả, vị trí, Xem đường đi, Lưu địa điểm | Bấm Quay lại kết quả | Trở về danh sách với query, danh mục và kết quả trước đó |

**Component** DS-01, DS-04 đến DS-09. **Truy vết** US-02, US-03, US-04; TC-02-A, TC-03-A/B, TC-04-A/B.

| Nhánh | Nội dung và thao tác phục hồi |
| --- | --- |
| Empty | Chưa tìm thấy địa điểm phù hợp. Thử tên cụ thể hơn hoặc đổi danh mục. Nút Sửa tìm kiếm đưa focus về ô nhập. |
| Partial | Một nguồn đang gián đoạn. Kết quả còn lại vẫn được hiển thị. Nút Thử lại truy vấn lại nguồn lỗi khi có khả năng. |
| Error | Chưa tìm được địa điểm lúc này. Giữ query và cho Thử lại. |
| Thiếu metadata | Dùng Chưa có ảnh, Chưa có đánh giá hoặc thiếu giờ mở cửa. Cho tiếp tục xem vị trí khi có tọa độ. |

**Tiêu chí kiểm** Pin, card và detail cùng ID. Query mới không bị phản hồi cũ ghi đè. Guest mở được thông tin. Mobile dùng sheet và trở về đúng danh sách.

### 12.3. PF-02 Hỏi AI và mở gợi ý trên bản đồ

**Actor** Guest hoặc người có tài khoản. **Starting point** SCR-02-AI-Idle. **Mục tiêu** Từ câu hỏi tiếng Việt, chọn được một gợi ý có vị trí xác định.

| Bước và frame | Thiết kế nhìn thấy | Thao tác | Kết quả và dữ liệu giữ lại |
| --- | --- | --- | --- |
| 1 · AI-Idle | Tiêu đề MapAI Assistant, câu gợi mở, composer | Nhập Tìm chỗ ăn trong khu vực đang xem | Bật nút Gửi khi nội dung hợp lệ |
| 2 · AI-Pending | Tin người dùng, MapAI đang xử lý, nút Gửi tạm khóa | Đợi kết quả | Giữ câu hỏi trong lịch sử, chặn gửi lặp |
| 3 · AI-Reply | Câu trả lời và thẻ Bếp Nhà — mẫu có nút Xem địa điểm | Bấm thẻ gợi ý | Chọn DEMO-P01, mở SCR-03-Detail và pin tương ứng |
| 4 · SCR-03-Detail | Chi tiết địa điểm trên map | Quay lại ChatAI | Hiện lại hội thoại trước đó |

**Component** DS-07, DS-08, DS-10, DS-11, DS-16. **Truy vết** US-05; TC-05-A/B.

| Nhánh | Nội dung và hành vi |
| --- | --- |
| Clarify | Với câu Tìm chỗ ăn mà chưa có khu vực hoặc tọa độ đủ mới, hỏi Bạn muốn tìm trong khu vực nào? Người dùng bổ sung trong hội thoại. |
| AI lỗi | MapAI chưa trả lời được lúc này. Giữ câu hỏi và có Thử lại, chặn tạo tin gửi trùng khi đang xử lý. |
| Gợi ý thiếu tọa độ | Hiển thị thông tin có nguồn nếu có. Chỉ bật thao tác mở vị trí sau khi xác định được điểm. |
| Mobile | Bấm thẻ gợi ý chuyển từ tab ChatAI sang Bản đồ và mở sheet chi tiết. Chuyển lại AI vẫn có lịch sử. |

**Tiêu chí kiểm** Gợi ý mẫu có nhãn mô phỏng. Sản phẩm thật dùng kết quả công cụ hoặc dữ liệu có nguồn. Câu trả lời chỉ xác nhận thao tác sau khi thao tác được thực hiện.

### 12.4. PF-03 Xem tuyến đến địa điểm

**Actor** Guest hoặc người có tài khoản. **Starting point** SCR-03-Detail. **Mục tiêu** Cung cấp điểm đầu, xem tuyến đến điểm đã chọn và có cách tiếp tục khi thiếu quyền vị trí.

| Bước và frame | Thiết kế nhìn thấy | Thao tác | Kết quả và dữ liệu giữ lại |
| --- | --- | --- | --- |
| 1 · SCR-03-Detail | Nút Xem đường đi | Bấm nút | Mở SCR-04-Form, destination giữ ID điểm đang xem |
| 2 · SCR-04-Form | Điểm xuất phát, Dùng vị trí của tôi, điểm đến, phương tiện, Xem đường đi | Nhập hoặc chọn điểm đầu, chọn phương tiện | Chỉ gửi khi có đầu và đích hợp lệ |
| 3 · SCR-04-Loading | Đang tìm tuyến, nút tính tạm khóa | Đợi phản hồi | Giữ đầu, đích, phương tiện; ẩn tuyến của yêu cầu cũ khi chưa có kết quả mới |
| 4 · SCR-04-Route | Tuyến trên map, tóm tắt phương tiện, khoảng cách và thời gian khi có nguồn | Sửa điểm đầu hoặc quay về chi tiết | Có thể tính lại hoặc trở về đúng địa điểm |

**Component** DS-01, DS-03, DS-09, DS-12, DS-16. **Truy vết** US-06; TC-06-A/B.

| Nhánh | Nội dung và hành vi |
| --- | --- |
| GPSDenied | Chưa có quyền dùng vị trí. Bạn có thể chọn điểm xuất phát. Focus tới input hoặc nút chọn điểm. |
| Thiếu điểm đầu | Báo tại trường và giữ điểm đến. Chưa có vị trí thì chưa tính tuyến. |
| Unavailable | Chưa tìm được tuyến phù hợp. Giữ form, cho đổi điểm/phương tiện và thử lại. |
| Tuyến demo | Tuyến minh họa, dùng để thử tương tác. Mọi khoảng cách hoặc thời gian giả định phải được ghi nhãn. |

**Tiêu chí kiểm** Tọa độ mặc định không được gắn nhãn vị trí hiện tại. Kết quả mới phải khớp đầu, đích và phương tiện. Nhánh lỗi phải bỏ tuyến cũ nếu tuyến đó không còn phù hợp với form.

### 12.5. PF-04 Đăng nhập hoặc đăng ký để lưu

**Actor** Guest đang xem một địa điểm. **Starting point** SCR-03-Detail. **Mục tiêu** Xác thực rồi tiếp tục lưu đúng điểm đã chọn.

```mermaid
flowchart TD
    A["Chi tiết địa điểm"] --> B["Bấm Lưu"]
    B --> C{"Có phiên hợp lệ?"}
    C -->|Có| D["Gửi thao tác lưu"]
    C -->|Chưa| E["Đăng nhập hoặc đăng ký"]
    E -->|Thành công| D
    E -->|Hủy| A
    D -->|Thành công| F["Đã lưu"]
    D -->|Lỗi| G["Giữ điểm và cho thử lại"]
    G --> D
```

| Bước và frame | Thiết kế nhìn thấy | Thao tác | Kết quả và dữ liệu giữ lại |
| --- | --- | --- | --- |
| 1 · SCR-03-Detail | Nút Lưu địa điểm | Guest bấm Lưu | Giữ pendingAction=save và selectedPlaceId, mở lời mời đăng nhập |
| 2 · SCR-05-Login | Email, mật khẩu, hiện/ẩn mật khẩu, Đăng nhập, Tạo tài khoản, Đóng | Điền form và gửi | Kiểm tra hợp lệ, hiện Sending, giữ trạng thái tác vụ chờ |
| 3 · SCR-06-Register | Họ tên, email, mật khẩu, xác nhận, Tạo tài khoản, chuyển về đăng nhập | Tạo tài khoản theo contract đã chốt | Nếu có phiên sau đăng ký thì tiếp tục lưu. Nếu cần xác minh hoặc đăng nhập thêm, thể hiện bước đó trước |
| 4 · SCR-03-Saving | Chi tiết điểm cũ, nút Đang lưu | Gửi yêu cầu lưu sau khi phiên hợp lệ | Chặn gửi lặp, xử lý đúng tài khoản hiện tại |
| 5 · SCR-03-Saved | Đã lưu địa điểm, nút Bỏ lưu, link Xem đã lưu | Mở danh sách hoặc đóng thông báo | Saved chỉ hiển thị khi đã có xác nhận phù hợp |

**Component** DS-01, DS-03, DS-13, DS-15, DS-16, DS-18. **Truy vết** US-07, US-08; TC-07-A/B, TC-08-A/B.

| Nhánh | Nội dung và hành vi |
| --- | --- |
| FieldError | Email chưa hợp lệ, mật khẩu chưa đủ dài hoặc xác nhận chưa khớp được báo tại trường tương ứng. |
| ServerError | Đăng nhập thất bại được báo trong form. Email giữ khi phù hợp; mật khẩu theo chính sách bảo mật nhóm chốt. |
| Hủy form | Quay về chi tiết cũ, hủy pendingAction và xóa mật khẩu khỏi form. |
| SaveError | Chưa lưu được địa điểm. Giữ selectedPlaceId, cho Thử lại. Trạng thái lưu phản ánh dữ liệu thực nhận được. |
| Hết phiên giữa thao tác | Mời đăng nhập lại, giữ định danh điểm để tiếp tục sau xác thực. |

**Tiêu chí kiểm** Đóng hoặc Escape trả focus về nút Lưu. Lưu chỉ tiếp tục sau xác thực thành công. Đăng ký dùng form và chính sách đã chốt với backend.

### 12.6. PF-05 Xem và bỏ lưu địa điểm

**Actor** Người có phiên hợp lệ. **Starting point** Header hoặc link sau lưu. **Mục tiêu** Xem lại và quản lý danh sách của tài khoản hiện tại.

| Bước và frame | Thiết kế nhìn thấy | Thao tác | Kết quả và dữ liệu giữ lại |
| --- | --- | --- | --- |
| 1 · SCR-07-Loading | Tiêu đề Địa điểm đã lưu, skeleton | Mở Đã lưu | Tải theo tài khoản đang đăng nhập |
| 2 · SCR-07-Content | Thẻ địa điểm có tên, nguồn, vị trí, Xem chi tiết và Bỏ lưu | Bấm Xem chi tiết | Mở SCR-03 đúng ID, nút lưu ở trạng thái Saved |
| 3 · SCR-07-Content | Nút Bỏ lưu của một thẻ | Bấm Bỏ lưu | Khóa thao tác của riêng hàng đó khi request đang chạy |
| 4 · SCR-07-Content hoặc Empty | Danh sách và số lượng cập nhật | Request thành công | Xóa đúng hàng, chuyển Empty nếu đã bỏ mục cuối |

**Component** DS-07, DS-13, DS-14, DS-16, DS-17. **Truy vết** US-08; TC-08-A/B.

| Nhánh | Nội dung và hành vi |
| --- | --- |
| Empty | Bạn chưa lưu địa điểm nào. Nút Khám phá bản đồ mở workspace. |
| Error khi tải | Chưa tải được danh sách. Nút Thử lại. Nếu còn dữ liệu hợp lệ của cùng tài khoản thì giữ và báo trạng thái. |
| Error khi bỏ lưu | Giữ hoặc khôi phục hàng vừa thao tác, báo Chưa bỏ lưu được và cho thử lại. |
| SessionExpired | Mời đăng nhập. Đổi tài khoản thì xóa dữ liệu hiển thị của phiên cũ trước khi nạp danh sách mới. |

**Tiêu chí kiểm** Thao tác của một hàng không xóa hàng khác. Danh sách rỗng được phân biệt với lỗi tải hoặc hết phiên. Sản phẩm thật cần kiểm tải lại và quyền sở hữu từ backend.

### 12.7. PF-06 Khôi phục lỗi và giữ ngữ cảnh

**Actor** Bất kỳ người dùng trong luồng chính. **Starting point** Search, AI, route hoặc đã lưu. **Mục tiêu** Biết tính năng nào gặp lỗi và tiếp tục đúng tác vụ.

| Trạng thái khởi đầu | Hiển thị | Thao tác | Màn đích và dữ liệu giữ lại |
| --- | --- | --- | --- |
| Search Error | Thông báo tại vùng kết quả, nút Thử lại | Thử lại | Loading rồi Results/Empty/Error với query và danh mục hiện tại |
| AI Error | Thông báo tại tin lỗi, giữ câu hỏi | Gửi lại | Pending rồi Reply/Clarify/Error, gắn với câu hỏi đó |
| Route Unavailable | Thông báo dưới form, gợi ý đổi điểm | Sửa điểm đầu hoặc phương tiện | Form giữ destination, tính lại theo dữ liệu mới |
| SaveError | Thông báo cạnh nút lưu | Thử lại | Saving rồi Saved/Error của cùng selectedPlaceId |
| Offline | Banner mất kết nối, khả năng còn dùng được | Kết nối lại rồi Thử lại | Kiểm từng dịch vụ và chạy lại tác vụ người dùng chọn |
| MapError | Notice cho bản đồ | Thử lại bản đồ | Tải lại tài nguyên map; giữ danh sách và query khả dụng |
| Một nguồn lỗi | Partial và dữ liệu nguồn còn tốt | Chọn điểm hoặc thử lại nguồn lỗi | Tiếp tục trên dữ liệu có nguồn rõ ràng |

**Component** DS-16, DS-17 và component tại vùng lỗi. **Truy vết** US-09; TC-09-A/B.

```mermaid
flowchart TD
    A["Người dùng thực hiện tác vụ"] --> B{"Dịch vụ trả kết quả?"}
    B -->|Có| C["Hiển thị kết quả đúng ngữ cảnh"]
    B -->|Lỗi| D["Giữ đầu vào và báo lỗi tại tính năng"]
    D --> E{"Người dùng chọn gì?"}
    E -->|Thử lại| A
    E -->|Sửa đầu vào| F["Cập nhật query hoặc form"]
    F --> A
    E -->|Quay lại| G["Màn trước còn ngữ cảnh"]
```

### 12.8. Bảng hotspot để dựng Figma hoặc viết UI

| Vùng có thể bấm | Điều kiện | Đích | Giữ hoặc thay đổi |
| --- | --- | --- | --- |
| Mở bản đồ | Từ trang chủ | SCR-02-Idle | Giữ phiên nếu có |
| Tìm kiếm | Query hoặc danh mục hợp lệ | SCR-02-Loading | Lưu query và bộ lọc |
| Card hoặc pin | Có kết quả xác định ID | SCR-03-Detail | Đặt selectedPlaceId |
| Gửi ChatAI | Nội dung hợp lệ, chưa đang gửi | AI-Pending | Thêm câu hỏi đúng thứ tự |
| Thẻ gợi ý AI | Điểm được xác định | SCR-03-Detail | Giữ lịch sử, chọn điểm tương ứng |
| Xem đường đi | Điểm đích hợp lệ | SCR-04-Form | Lấy đích từ selectedPlaceId |
| Lưu | Có phiên hợp lệ | SCR-03-Saving | Giữ địa điểm |
| Lưu | Guest hoặc hết phiên | SCR-05-Login | Ghi pendingAction và điểm đang xem |
| Đóng xác thực | Form đang mở | Màn chi tiết trước đó | Hủy pendingAction, xóa mật khẩu, trả focus |
| Đã lưu | Có phiên hợp lệ | SCR-07-Loading | Tải đúng tài khoản |
| Tab Bản đồ/AI | Trên mobile | Vùng nội dung của tab | Giữ query, selectedPlaceId và messages |

### 12.9. Thông số tương tác đề xuất

Chuyển frame thông thường bằng dissolve khoảng 150 ms; mở dialog/sheet khoảng 180–200 ms. Tôn trọng reduced motion. Animation được dùng khi tạo bản Figma hoặc giao diện thật.

Loading được biểu diễn thành frame riêng. Với prototype mô phỏng, có thể chuyển tự động sau 500–800 ms để người xem quan sát. Với sản phẩm thật, trạng thái đổi theo phản hồi dịch vụ. Nhánh lỗi dùng frame hoặc dữ liệu mock được ghi nhãn rõ.

Frame desktop và mobile dùng cùng mã màn hình, thêm hậu tố Desktop hoặc Mobile khi đặt tên. Nhóm điền link node/Present sau khi dựng và kiểm trong Figma thực tế.

## 13. Trạng thái online/offline và AI

### 13.1. Ma trận trạng thái

| Trạng thái | Người dùng thấy | Hành động có thể làm |
| --- | --- | --- |
| Online bình thường | Nguồn/kết quả và thao tác hoạt động | Search, chat, route, lưu nếu có phiên |
| Một nguồn lỗi | Notice partial, kết quả còn tốt | Chọn điểm, thử lại nguồn lỗi |
| Backend/AI gián đoạn | Thông báo ở tính năng tương ứng | Dùng phần còn khả dụng; sửa/gửi lại query |
| Mất mạng, MVP chưa có offline | “Bạn đang mất kết nối”; giữ dữ liệu đang xem phù hợp | Đọc nội dung còn trong phiên, thử lại khi có mạng |
| Offline có gói đã tải — mở rộng | Badge Offline, vùng hỗ trợ và nguồn cục bộ | Tìm/xem trong dữ liệu đã tải; tuyến chỉ nếu có engine/gói hỗ trợ |
| Có hàng đợi — mở rộng | Số thao tác chờ; trạng thái pending | Xem, thử lại; không gọi là đã đồng bộ |
| Chưa có gói — mở rộng | “Chưa có dữ liệu cho khu vực này” | Kết nối mạng để tải; không hiển thị map trống như tải xong |

Online/offline dùng cùng component và bố cục; thay nguồn dữ liệu, trạng thái và capability. Không hứa web sẽ hoạt động offline ngay lần mở đầu hoặc cloud AI sẽ chạy khi mất mạng. Việc có basemap không có nghĩa đã có POI, tìm kiếm và engine tuyến cục bộ.

### 13.2. Trạng thái AI và voice mở rộng

Chat AI: idle → sending → reply hoặc clarification/error. Không có công cụ/kết quả đáng tin thì hỏi làm rõ hoặc báo giới hạn. Không tự suy rằng “gần tôi” có thể dùng khi chưa có tọa độ mới.

Voice nếu phát triển: mic idle → xin quyền → listening → xử lý transcript → gửi vào cùng ChatAI; loa có bật/tắt và dùng VI/EN đúng lựa chọn. Thiếu API/quyền/ngôn ngữ/engine thì fallback gõ chữ. Voice không tạo một luồng tìm kiếm riêng.

## 14. Accessibility và microcopy

### 14.1. Mục tiêu kiểm chứng

Mục tiêu WCAG 2.2 AA cho phần UI do nhóm xây; cần kiểm thực tế trước khi công bố đạt. Không coi bản đồ kéo thả là cách duy nhất để chọn điểm: có danh sách, ô tìm và đầu vào vị trí phù hợp.

- Tất cả input có label, lỗi được liên kết; trạng thái không chỉ dựa màu.
- Tab theo thứ tự hợp lý; focus rõ và không bị toolbar/sheet che.
- Nút và link dùng đúng phần tử HTML. Toggle có trạng thái đọc được.
- Dialog/sheet có tên, đóng bằng bàn phím và quản lý focus đúng.
- Chat thông báo tin mới vừa đủ; không đọc lại toàn bộ lịch sử sau mỗi token.
- Nội dung vẫn dùng được khi zoom 200%, màn hình nhỏ và reduced motion.
- Tên điểm dài, tiếng Việt có dấu và thiếu ảnh không phá layout.

### 14.2. Copy chuẩn

| Tình huống | Nội dung đề xuất | CTA |
| --- | --- | --- |
| Search rỗng | “Chưa tìm thấy địa điểm phù hợp. Thử tên cụ thể hơn hoặc đổi danh mục.” | Sửa tìm kiếm |
| Partial | “Một nguồn đang gián đoạn. Kết quả còn lại vẫn được hiển thị.” | Thử lại |
| GPS deny | “Chưa có quyền dùng vị trí. Bạn có thể chọn điểm xuất phát.” | Chọn điểm |
| AI lỗi | “MapAI chưa trả lời được lúc này. Câu hỏi của bạn vẫn được giữ.” | Thử lại |
| Lưu thành công | “Đã lưu địa điểm.” | Xem đã lưu |
| Lưu lỗi | “Chưa lưu được địa điểm. Vui lòng thử lại.” | Thử lại |
| Hết phiên | “Đăng nhập lại để tiếp tục lưu địa điểm.” | Đăng nhập |
| Offline chưa hỗ trợ | “Bạn đang mất kết nối. Kết nối mạng để tải dữ liệu mới.” | Thử lại |
| Chờ đồng bộ — mở rộng | “Đã giữ trên thiết bị, đang chờ đồng bộ.” | Xem trạng thái |

## 15. Dữ liệu và quy tắc nghiệp vụ đề xuất

Đây là mô hình hợp đồng để phát triển mới, chưa phải schema/database/API có sẵn.

```typescript
type PlaceSource = 'mapai' | 'openstreetmap';
type Place = {
  canonicalId: string;
  name: string;
  source: PlaceSource;
  category: string;
  latitude: number;
  longitude: number;
  address?: string;
  description?: string;
  imageUrl?: string;
  rating?: { value: number; count?: number; source: string };
};
type SearchResult = {
  items: Place[];
  sourceStatus: Record<string, 'ok' | 'failed' | 'unavailable'>;
};
```

- Canonical ID ổn định theo nguồn, ví dụ `mapai:<uuid>` hoặc `osm:node:<id>`; tên không là khóa.
- OpenFreeMap là nhà cung cấp style/tile, không phải API tìm địa điểm hoặc AI. Chọn dịch vụ/geocoder/POI và định tuyến riêng, đánh giá giới hạn/quota/license trước triển khai.
- Search/detail không tự nhập hàng loạt dữ liệu OSM vào database. Nếu cần reference để lưu/đánh giá, thiết kế lazy reference và chống trùng ở backend.
- Yêu thích thuộc user được backend xác thực, không nhận owner đáng tin từ input client.
- Retry thao tác ghi cần idempotency phù hợp; UI không tạo thành công giả để che lỗi.
- Nếu mở rộng offline, cache/outbox tách tài khoản; chỉ xóa thao tác khi có ACK. Cache map, POI và tuyến có trách nhiệm khác nhau.
- Khóa AI, database và SMTP nếu có nằm ở server. FE chỉ gọi backend qua HTTPS trong bản phát hành.
- Giới hạn độ dài query/comment/rate limit cần được chốt trong API contract; không để Figma là nguồn duy nhất cho validation.

## 16. Handoff để lập trình từ đầu

### 16.1. Công nghệ đề xuất

Frontend React + TypeScript; công cụ build hiện hành tương thích; MapLibre GL JS hiển thị OpenFreeMap; routing giao diện theo nhu cầu. Backend có thể dùng ASP.NET Core và PostgreSQL nếu phù hợp năng lực nhóm; quyết định phiên bản và auth provider trong Sprint Planning đầu tiên. Không bắt buộc một backend framework chỉ vì đây là design system.

Thiết kế UI không phụ thuộc việc nhóm chọn CSS thuần, Tailwind hay thư viện component. Dù chọn cách nào, phải map về token semantic và các hành vi DS đã chốt.

### 16.2. Clean Architecture ba lớp

| Lớp | Trách nhiệm | Ví dụ khi xây mới |
| --- | --- | --- |
| Presentation | Page/component, form, trạng thái hiển thị, controller HTTP | MapWorkspace, PlaceDetail, ChatComposer |
| Business | Quy tắc, domain, use case và port | SearchPlaces, AskAssistant, GetRoute, SaveFavorite |
| Infrastructure | Adapter dịch vụ ngoài và lưu trữ | HTTP geocoder/AI/routing, repository DB, GPS, cache |

Presentation gọi use case. Infrastructure hiện thực port do Business định nghĩa; composition root nối chúng. Business không import React, MapLibre, ORM hoặc storage SDK. Không đặt khóa AI trong component hoặc gọi database từ UI.

```text
src/
  presentation/        pages, components, hooks hiển thị
  application/         use cases và ports
  domain/              Place, Favorite, quy tắc định danh
  infrastructure/      HTTP, GPS, storage, adapters bản đồ
  composition/         nối dependency
```

Domain + Application thuộc lớp nghiệp vụ; ba lớp logic không nhất thiết tương ứng đúng ba thư mục vật lý.

### 16.3. Checklist mỗi task handoff

Mỗi task có US, SCR/DS, frame/link thật, desktop/mobile, trạng thái lỗi, input/validation, API contract đề xuất đã chốt, Given–When–Then và cách kiểm. Không đưa một ảnh tổng thể rồi yêu cầu AI tự đoán mọi tương tác.

API contract cần định nghĩa request/response, nguồn, auth, status code và lỗi trước tích hợp. Mock data được dùng khi dựng UI, phải ghi nhãn trong môi trường demo; mock pass không chứng minh backend/AI thật hoạt động.

## 17. Product backlog và tiêu chí nghiệm thu

Bảng là backlog khởi tạo. Nhóm tự estimate sau khi xem capacity; chưa có dữ liệu để hứa hoàn thành một tổng story point cụ thể.

| Story | Người dùng và giá trị | Thiết kế | Ưu tiên |
| --- | --- | --- | --- |
| US-01 | Nhóm cần foundations/component và mô tả prototype để triển khai thống nhất | DS-01..20, SCR-01..08, PF-01..06 | Must |
| US-02 | Guest mở map và đọc/tương tác được | SCR-02; DS-09,18 | Must |
| US-03 | Guest tìm địa điểm có nguồn và chọn đúng điểm | SCR-02,03; DS-04..08 | Must |
| US-04 | Guest xem chi tiết và nhận biết dữ liệu thiếu | SCR-03; DS-06,08 | Must |
| US-05 | Guest hỏi AI văn bản và mở kết quả trên map | SCR-02,03; DS-10,11 | Must |
| US-06 | Guest chọn đầu/đích và xem tuyến | SCR-04; DS-09,12 | Must |
| US-07 | Guest đăng ký/đăng nhập, user đăng xuất | SCR-05,06; DS-03,18 | Must |
| US-08 | User lưu/bỏ lưu và xem lại điểm | SCR-03,07; DS-13,14 | Must |
| US-09 | Người dùng dùng web nhỏ/bàn phím và khôi phục lỗi | SCR-08, mọi màn core; DS-15..17 | Must |
| US-10 | Người ngoài nhóm mở URL HTTPS và thử core flow | PF-01..06 | Must |
| EX-01 | User khôi phục mật khẩu qua email | Bổ sung màn/form/token states | Should |
| EX-02 | User đóng góp/đánh giá; admin duyệt | Bổ sung screens và policy | Should |
| EX-03 | User dùng gói offline và đồng bộ lại | SCR-02 variants; DS-19 | Could |
| EX-04 | User nói/nghe VI/EN | SCR-02 variants; DS-20 | Could |

### Tiêu chí Given–When–Then

- **TC-01-A / US-01:** Given Figma và tài liệu được chốt, When bắt đầu một màn, Then tìm được token, component, trạng thái và luồng tương tác liên quan.
- **TC-01-B / US-01:** Given prototype core, When bấm PF-01..06, Then đi được success và các nhánh lỗi đã chọn, back/close hợp lý.
- **TC-02-A / US-02:** Given dữ liệu map khả dụng, When mở workspace, Then map/toolbar/attribution xuất hiện và pan/zoom dùng được.
- **TC-02-B / US-02:** Given map resource lỗi, When mở trang, Then có thông báo và retry; danh sách còn khả dụng không bị xóa vô cớ.
- **TC-03-A / US-03:** Given query hợp lệ, When tìm/chọn kết quả, Then tên/nguồn và pin/detail cùng một địa điểm.
- **TC-03-B / US-03:** Given phản hồi đảo thứ tự hoặc một nguồn lỗi, When truy vấn mới hoàn tất, Then query cũ không ghi đè và partial được phân biệt với empty.
- **TC-04-A / US-04:** Given điểm có metadata, When mở detail, Then thông tin thật và CTA hiện rõ.
- **TC-04-B / US-04:** Given thiếu ảnh/rating/giờ mở, When mở detail, Then dùng trạng thái thiếu, không tạo dữ liệu giả.
- **TC-05-A / US-05:** Given câu hỏi tìm nơi, When gửi ChatAI, Then reply có căn cứ và action mở đúng kết quả.
- **TC-05-B / US-05:** Given yêu cầu mơ hồ hoặc AI lỗi, When xử lý, Then hỏi rõ/báo lỗi; không bịa nơi/tuyến và không mất câu hỏi cần gửi lại.
- **TC-06-A / US-06:** Given đầu/đích hợp lệ, When xem đường đi, Then route và summary khớp dữ liệu dịch vụ.
- **TC-06-B / US-06:** Given GPS deny hoặc thiếu điểm đầu, When yêu cầu tuyến, Then cho chọn điểm, không dùng tọa độ mặc định như vị trí hiện tại.
- **TC-07-A / US-07:** Given form hợp lệ và tài khoản đủ điều kiện, When mở/kết thúc phiên, Then UI và API phản ánh phiên thực.
- **TC-07-B / US-07:** Given sai thông tin hoặc field lỗi, When submit, Then báo lỗi tại chỗ, giữ input phù hợp và không ghi token vào log.
- **TC-08-A / US-08:** Given user đăng nhập, When lưu/bỏ lưu, Then trạng thái theo ACK và tải lại danh sách vẫn đúng.
- **TC-08-B / US-08:** Given guest, hết phiên hoặc lỗi request, When lưu, Then mời đăng nhập/giữ context và không báo thành công sai.
- **TC-09-A / US-09:** Given viewport mục tiêu và bàn phím, When đi qua core flow, Then không tràn ngang/kẹt focus; label, error và CTA dùng được.
- **TC-09-B / US-09:** Given lỗi nguồn/form, When retry/sửa, Then phục hồi đúng tác vụ và không hiển thị exception thô.
- **TC-10-A / US-10:** Given URL HTTPS đã deploy, When người ngoài nhóm mở route sâu và thử core flow, Then FE/API/CORS hoạt động với dữ liệu thật đã công bố.
- **TC-10-B / US-10:** Given bản phát hành cần khôi phục, When thực hiện hướng dẫn release, Then xác định được version/config và bước rollback; không lộ secrets trong bundle.

Các TC là kế hoạch, chưa có ca nào được mặc định Pass. Dữ liệu giả định trong prototype không là bằng chứng thực thi chức năng.

## 18. Kế hoạch Scrum cho 5 người trong 3 tuần

### 18.1. Trách nhiệm đề xuất

| Thành viên | Accountability / phần phối hợp |
| --- | --- |
| TV1 | Product Owner kiêm Developer: mục tiêu, ưu tiên backlog, nội dung/tài khoản |
| TV2 | Scrum Master kiêm Developer: gỡ trở ngại, tích hợp, kiểm thử/deploy |
| TV3 | Developer: map/search/routes |
| TV4 | Developer: backend/auth/dữ liệu/AI adapter |
| TV5 | Developer: design system/Figma, UI/responsive và kiểm usability |

Điền tên thực tế. PO/SM kiêm Developer cần giảm phần code tương ứng. Developers cùng chịu trách nhiệm increment; review chéo để tránh chia thành 5 bộ phận chỉ bàn giao cuối tuần. Giảng viên là stakeholder trừ khi nhóm có thỏa thuận khác.

### 18.2. Ba Sprint Goal đề xuất

| Sprint | Goal | Lát cắt dự kiến | Điểm cần kiểm sớm |
| --- | --- | --- | --- |
| Tuần 1 | Chốt thiết kế và tìm được điểm trên bản web đầu tiên | US-01,02,03; dựng foundation, search/map, preview deploy | Quyền dùng nguồn dữ liệu, baseline hosting, mobile layout |
| Tuần 2 | Từ điểm tìm được có thể xem chi tiết, hỏi AI và mở tuyến | US-04,05,06; dựng US-07 song song theo capacity | AI/routing thật, thiếu dữ liệu/GPS, bắt đầu auth |
| Tuần 3 | Lưu theo tài khoản và bàn giao core flow dùng được | Hoàn tất US-07,08,09,10; sửa lỗi, evidence và demo | Ownership, HTTPS, accessibility, kiểm độc lập |

Đây là forecast từ ý tưởng, không dựa velocity đã đo. Capacity chưa biết nên cần chốt trong Planning. Nếu quá tải, thu nhỏ trải nghiệm hoặc giảm mở rộng cùng PO; không thêm offline/voice chỉ để có nhiều tên tính năng.

**Nhịp đề xuất:** Planning đầu tuần 60–90 phút; Daily 15 phút mỗi ngày làm việc; refinement giữa tuần; Review khoảng 45 phút và Retro khoảng 30 phút cuối tuần. Không cần một “Sprint 0” tách ngoài tiến độ để trì hoãn increment đầu tiên.

### 18.3. Ready, Done và theo dõi

**Ready:** story có mục tiêu, AC kiểm được, frame/component/contract rõ, phụ thuộc khả dụng và đủ nhỏ. Đây là thỏa thuận hỗ trợ nhóm, không phải artifact bắt buộc của Scrum.

**Done:** AC đạt trên bản tích hợp; có review/test phù hợp; UI khớp thiết kế đã chốt ở desktop/mobile; error/permission/data ownership được kiểm; tài liệu cập nhật; deploy review dùng được; có evidence thật.

Board: Backlog → Ready → In Progress → In Review → Done, có nhãn Blocked và nguyên nhân. Đề xuất chỉ 2–3 story đang làm cùng lúc để tích hợp sớm. Không tính điểm phần chưa Done.

Burndown, review/retro và phản hồi dùng dữ liệu thực sau mỗi ngày/sprint. Không điền sẵn biểu đồ hoàn thành, người dùng, kết quả nghiên cứu hay số lượng test Pass. Tracking mẫu trong bộ kèm được để trống.

## 19. Prompt dùng AI hỗ trợ viết code

### 19.1. Prompt nền

```text
Hãy xây một website MapAI mới từ đầu theo tài liệu design system này.
Sản phẩm dành cho khám phá địa điểm trên map OpenFreeMap bằng search
và ChatAI văn bản.
Dùng React + TypeScript cho FE; backend và phiên bản phải theo quyết định
nhóm. Dùng bố cục, frame, hotspot và các luồng PF-01 đến PF-06 ở chương 11–12
làm đặc tả prototype. Nếu có ảnh hoặc link Figma truy cập được, đối chiếu
thêm và nêu các chỗ khác biệt cần nhóm quyết định.

Giữ 3 lớp: Presentation, Business, Infrastructure. Business định nghĩa
use cases/ports; adapter ngoài phụ thuộc vào port, composition nối chúng.
Không đưa khóa AI vào FE. OpenFreeMap chỉ cung cấp basemap/style;
chọn geocoder/POI và routing service riêng theo contract/quota.

Dùng DS tokens/components. Search/chat/detail chia sẻ định danh địa điểm.
AI không bịa tọa độ, rating, tuyến, khoảng cách hoặc thông tin nguồn.
Có loading, empty, partial, error và retry. Tài khoản/yêu thích phải được
server kiểm ownership; saved chỉ khi nhận ACK hoặc optimistic có rollback.

Mỗi lượt chỉ triển khai một story/lát cắt. Báo file thay đổi, hành vi,
kiểm tra đã chạy và điều chưa xác minh. Không tự push/deploy hoặc bịa
kết quả test. Offline/voice/community chỉ làm khi story được chọn.
```

### 19.2. Prompt cho một task

```text
Story: [US và AC từ chương 17]
Thiết kế: [SCR, DS, node/ảnh Figma đã cung cấp]
Tokens: [các token liên quan]
Contract: [request/response, error, auth đã chốt hoặc cần đề xuất]
Phạm vi lượt này: [một lát cắt]
Kiểm: [TC và viewport/bàn phím liên quan]

Hãy đọc đầu vào, xác định giả định và đề xuất contract tối thiểu nếu còn
thiếu, rồi triển khai trong phạm vi. Dùng mock khi dựng UI phải đánh dấu
rõ; hoàn tất story yêu cầu tích hợp và test thật theo DoD.
```

### 19.3. Thứ tự task gợi ý

1. Foundation: tạo tokens, Button/FormField/Notice; kiểm font tiếng Việt, focus và tương phản.
2. Workspace: dựng SCR-02 responsive với adapter OpenFreeMap và attribution; UI shell có thể dùng dữ liệu mẫu có nhãn.
3. Search/detail: chốt Place DTO; nối truy vấn, source/status, stale guard, selected pin/card/detail.
4. Chat/route: chốt contract công cụ/AI/routing, permission GPS và nhánh thất bại; không dùng đường giả như kết quả live.
5. Auth/favorite: session, ownership, lưu/bỏ lưu có ACK; giữ context đăng nhập và test hai tài khoản.
6. Release: kiểm core flow, responsive/keyboard, HTTPS/CORS/deep link và evidence; sửa lỗi trước mở rộng.







## 20. Kiểm chứng thiết kế và quản trị design system

### 20.1. Checklist rà soát prototype

- [ ] PF-01 đi được từ trang chủ đến đúng thẻ, pin và detail, quay lại giữ query.
- [ ] PF-02 có pending, reply, clarification và error, thẻ gợi ý mở đúng ID.
- [ ] PF-03 có nhập điểm đầu thủ công và nhánh từ chối GPS, lỗi giữ form.
- [ ] PF-04 guest đăng nhập hoặc đăng ký rồi tiếp tục đúng thao tác lưu.
- [ ] PF-05 có danh sách, rỗng, bỏ lưu, lỗi tải và hết phiên.
- [ ] PF-06 có thử lại và quay về đúng tác vụ đang làm.
- [ ] Desktop 1440×900, tablet 1024×768 và mobile 390×844 đọc và thao tác được.
- [ ] Font tiếng Việt, text dài, zoom 200%, bàn phím và focus được kiểm.
- [ ] Tất cả dữ liệu mẫu, ảnh minh họa và tuyến mô phỏng có nhãn.

Đây là checklist để nhóm chạy sau khi dựng thiết kế hoặc giao diện. Các ô được để trống để nhóm điền kết quả thật.

### 20.2. Bàn giao một tệp này cho Codex

```text
Đọc toàn bộ file MapAI_Design_System_Prototype.md.
Dùng chương 4–7 để lấy token, component và trạng thái.
Dùng chương 11–12 để lấy bố cục và prototype PF-01 đến PF-06.
Dùng chương 17 để truy vết story và tiêu chí nghiệm thu.
Đầu tiên rà soát frontend hiện có để tái sử dụng thành phần phù hợp.
Triển khai từng luồng, bắt đầu PF-01 tìm kiếm và chi tiết.
Thể hiện đầy đủ loading, empty, error và cách thử lại.
Nếu chưa có API contract, đề xuất contract tối thiểu để nhóm chốt.
Dùng dữ liệu mô phỏng khi dựng UI phải ghi nhãn rõ trong bản demo.
Báo những phần đã kiểm và những phụ thuộc cần tích hợp tiếp.
```

### 20.3. Cập nhật sau kiểm chứng

Mỗi phản hồi ghi mã PF/SCR/DS liên quan, vấn đề quan sát được và thay đổi cần làm. Nếu thay một token hoặc component, rà soát các màn dùng nó. Gắn phiên bản tài liệu với phiên bản Figma hoặc code mà nhóm đã chốt để AI có đầu vào nhất quán. Điền link Figma thật khi có bản thiết kế đã kiểm.
