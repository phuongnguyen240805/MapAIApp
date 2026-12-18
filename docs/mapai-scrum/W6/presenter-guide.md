# Lời dẫn trình bày MapAI · W6-05

Tài liệu này đi theo [10 slide Marp](slides.md), để người trình bày xem lời dẫn, câu hỏi và minh chứng song song. Thời lượng chính đề xuất là tám phút. Chọn người trình bày theo phần đã thực hiện và ghi tên khi nhóm phân công.

## Chuẩn bị trước khi vào buổi trình bày

Mở trước slide, bản demo cục bộ hoặc URL bàn giao, [prototype HTML](../W2/prototype.html), [chỉ mục hồ sơ](index.md) và [báo cáo QA](final.md). Nếu có quyền xem Figma, mở node ở [bản đối chiếu Figma/React](../W2/check.md) và chọn sẵn cụm Web - Bản đồ. Xác nhận âm lượng, màn hình chia sẻ và kích thước cửa sổ đủ nhìn thấy form, ghim và thông báo.

| Điều kiện trước giờ | Cách quyết định phương án trình chiếu |
|---|---|
| Có URL/SHA FE/BE, tài khoản thử và đã kiểm `/map` trực tiếp | Dùng bản tích hợp, chạy luồng tìm → chi tiết → mở tuyến và chuẩn bị tình huống từ chối GPS. |
| URL công khai truy cập trực tiếp 404 hoặc chưa xác định backend | Dùng prototype cục bộ cho walkthrough và mở test/report để giải thích trạng thái React hiện có. |
| Figma chỉ truy cập được canvas | Cho xem bốn cụm đã quan sát, giải thích mapping một cụm sang React. Ghi phần token, layer và Present cần kiểm tiếp. |
| Demo gặp timeout trong lúc trình bày | Dừng thử sau một lần kiểm nhanh, ghi điểm bị kẹt, chuyển sang kịch bản prototype và tiếp tục cùng câu chuyện P1. |

## Lời dẫn theo từng slide

### Slide 1 · MapAI · 0:00–0:30

“Nhóm mình xây MapAI để giúp khách tự túc khám phá Đà Nẵng từ lúc diễn đạt nhu cầu, xem thông tin địa điểm đến lúc mở tuyến trên cùng bản đồ. Phần trình bày dùng một tình huống xuyên suốt của khách lần đầu tới thành phố. Sau demo, nhóm sẽ trình bày minh chứng QA, cách dùng AI Skill và những điều kiện còn thiếu để bàn giao.”

Nêu bản FE và phương án trình diễn đã chọn. Nếu dùng prototype, nói rõ đây là dữ liệu mẫu trước khi bắt đầu thao tác. [Bản dùng để demo](final.md)

### Slide 2 · Vấn đề và đối tượng · 0:30–1:10

“Hãy hình dung một người vừa đến Đà Nẵng, biết mình muốn tìm quán cà phê gần chỗ ở nhưng chưa biết tên. Muốn ra quyết định, họ phải tìm nơi, đọc mô tả rồi đưa địa chỉ sang công cụ mở đường. Nhóm gọi cơ hội này là O1 và ưu tiên P1, khách tự túc lần đầu đến thành phố. Việc thường phải nhập lại địa chỉ là giả thuyết cần đo bằng thao tác thực tế.”

Nếu được hỏi vì sao chưa ưu tiên khách quay lại hoặc người địa phương, mở nhóm persona. Nêu điểm cần xác thực là tần suất đổi công cụ, bước khiến người dùng dừng và ảnh hưởng tới thời gian chọn điểm. [Discovery](../W1/discovery.md) · [Persona P1–P3](../sources/personas.md)

### Slide 3 · Phạm vi và hành trình · 1:10–1:50

“Hành trình chúng mình muốn hỗ trợ là tìm từ nhu cầu hoặc từ khóa, xem một điểm cụ thể, chọn điểm đầu rồi mở đường. Trong PRD, tìm là FR02, chi tiết là FR03 và đường đi là FR05. Khi người dùng đổi từ khóa nhanh, mục đích của TC-03-B là giữ gợi ý thuộc truy vấn mới, đồng thời phân biệt kết quả rỗng với nguồn chỉ trả được một phần.”

Phân biệt FR01–06 có code frontend và phạm vi đã kiểm bằng fixture. Nếu được hỏi về yêu thích, chỉ FR07 trong backlog và hai ca giữ đúng điểm qua đăng nhập, báo thành công sau ACK. [PRD](../W2/PRD.md) · [Ca nghiệm thu](../W4/cases.md)

### Slide 4 · Figma và giao diện React · 1:50–2:30

Chỉ bốn cụm đã quan sát. Dừng ở cụm Web - Bản đồ để nối `SCR-02` với `MapPage` và `SearchBar`, rồi nối `SCR-04` với `DirectionsPanel`. “Bản design mô tả cả loading, rỗng, lỗi, và quyền GPS bị từ chối. Khi bàn giao, một nhận xét phải kèm node, viewport, trạng thái và component React để QA có thể tái hiện.”

Khi chưa xem được layer hoặc Present, nói mức đã kiểm là bố cục canvas. Nêu kế hoạch mở frame mobile và kiểm focus, nút chọn điểm đầu và token đúng layer. [Đối chiếu](../W2/check.md) · [Design system](../sources/design.md)

### Slide 5 · Kiến trúc và ranh giới API · 2:30–3:10

“Lấy ô tìm kiếm làm ví dụ. `SearchBar` gọi `searchLocations`, encode từ khóa và gửi tới `/map/search`. Khi người dùng chọn điểm đi và đến, `fetchRoute` gửi hai cặp tọa độ với phương tiện tới `/map/direction`; `MapLibreView` vẽ hình học trả về. Trợ lý có endpoint `/ai/ask` riêng. Điều này cho phép QA kiểm contract và phần vẽ trên bản đồ ở các lớp khác nhau.”

Nếu cần mở bằng chứng khi hỏi kiến trúc, chỉ `MapController` tại ref nguồn và schema tham chiếu. Khi báo một môi trường “đã tích hợp”, cần ghim cả FE/BE SHA và dữ liệu chạy thật. [API](../W3/api.md) · [Kiến trúc](../W2/architecture.md)

### Slide 6 · Demo có nhánh lỗi · 3:10–5:10

**Phương án bản tích hợp.** Mở `/map` ở tab riêng. Mô tả trạng thái trước đăng nhập, dùng tài khoản thử và cho thấy đã quay lại đích. Tìm “cà phê”, chọn một kết quả, chỉ tên/ghim/chi tiết và mở bảng chỉ đường. Nếu đã chuẩn bị nhánh GPS bị từ chối, nhập điểm đầu thủ công và nói rõ đích vẫn là điểm đã chọn. Chọn đi bộ và chỉ khoảng cách cùng tuyến trên bản đồ. Nếu nhánh nào chưa xác nhận, mở báo cáo để nêu giới hạn thay vì suy đoán theo code.

**Phương án prototype.** Mở HTML cục bộ, tìm `cà phê`, chọn `Góc Xanh`, chỉ nhãn dữ liệu mẫu và tình trạng thiếu đánh giá. Bấm “Xem đường từ chỗ ở”, chỉ tuyến mô phỏng, quay lại và tìm `xyz`. “Tình huống rỗng có thể demo bằng dữ liệu mẫu. Tuyến thật và hành vi khi lỗi nguồn đang chờ kiểm trên môi trường tích hợp.” [Các bước thao tác](final.md) · [Ca prototype ở ba viewport](../../../tests/browser/prototype.spec.js)

### Slide 7 · Hồ sơ và nguồn · 5:10–5:45

“MapAI_FE là nguồn snapshot frontend, MapAi_test cung cấp mốc tham chiếu kỹ thuật, và MapAIApp là repo demo cùng hồ sơ môn học. Để truy vết một yêu cầu, mở chỉ mục 36 đầu ra rồi đi từ BG-01 đến FR05, US-06, TC-06-A/B và bằng chứng tương ứng. Mỗi nguồn có mốc SHA riêng.”

Nếu được hỏi về những chức năng chỉ xuất hiện ở repo tham chiếu, mở phần phân biệt nguồn và kiểm đúng branch trước khi kết luận. [Chỉ mục](index.md) · [Nguồn và SHA](../evidence/source-baseline.md)

### Slide 8 · QA và điều kiện bàn giao · 5:45–6:30

“Bản FE build thành công, lint có bốn cảnh báo và bảy test Node đạt. Bộ Playwright đạt năm ca đầu ngày. Trong lượt rà W6, bốn ca đạt, một ca gợi ý về muộn timeout. Khi chạy riêng sau đó, ca này đạt. Nhóm lưu cả lượt lỗi lẫn lượt đạt để biết cần kiểm tiếp phần nào. Các lượt này dùng fixture hoặc prototype.”

Chỉ kết quả HTTP thật của URL tham chiếu, trang chủ `200` và map/login `404`. Điều kiện xác nhận W6-01 gồm URL gắn SHA, tài khoản thử và đi trọn luồng trên bản tích hợp. [Kết quả test và chạy lại](final.md) · [HTTP](../W5/deploy.md)

### Slide 9 · Sáu AI Skill phối hợp · 6:30–7:10

Mở bảng US-03 để chiếu một hàng ví dụ. “PO đưa câu hỏi giá trị, BA tách nhánh TC, Figma chỉ frame, Dev lần tới callback, QA chạy ca có kiểm soát và Scrum giữ việc còn mở. Kit đã bổ sung bài dùng lại với từ chối GPS ở US-06, nên có thể chuyển sang luồng khác mà vẫn gắn đúng mã, môi trường và output.”

Nếu reviewer muốn kiểm, mở một `SKILL.md`, đọc đầu vào, thực hiện một bước và xem đầu ra có nguồn cụ thể nào để đối chiếu. [Hai bài dùng skill](skills/README.md) · [Phân công nhóm](../team-work-plan.md)

### Slide 10 · Giá trị và cải tiến · 7:10–8:00

“Bước tiếp theo là để P1 thực hiện tác vụ tương đương trên MapAI và công cụ quen dùng. Nhóm đo tỷ lệ tự mở đúng tuyến, thời gian và số lần đổi ứng dụng hoặc nhập lại địa chỉ. Hiện đã có kịch bản và phiếu ghi, số đo người dùng thật vẫn cần thu. Khi có kết quả, PO chốt phạm vi cần ưu tiên và nhóm chọn hành động retro với người nhận và hạn kiểm.”

Kết lại bằng điều kiện cần hỗ trợ cho lần kiểm tiếp theo, ví dụ quyền truy cập bản tích hợp hoặc xác nhận lịch thử. [Giao thức giá trị](value.md) · [Retro](retro.md)

## Câu hỏi thường gặp khi bảo vệ

| Câu hỏi | Trả lời theo bằng chứng hiện có | Nơi mở đối chiếu |
|---|---|---|
| Bản demo có phải bản phát hành cuối không? | FE snapshot build được và có test cục bộ. Bản phát hành cần URL/SHA, backend và quyết định bàn giao được xác nhận. | [Bản demo](final.md) |
| Trình duyệt đã kiểm tất cả FR chưa? | Có ca fixture cho đăng nhập, tìm kiếm đảo thứ tự và ca prototype theo ba viewport. Các nhánh còn lại phải đọc theo từng TC. | [Báo cáo QA](../W5/test-report.md) |
| Đã chứng minh giá trị sản phẩm chưa? | Đã có giả thuyết, tiêu chí đo và phiếu chạy. Cần thu lượt thử P1 trên cả MapAI và công cụ quen dùng trước khi kết luận. | [Đo giá trị](value.md) |
| Nhóm dùng AI Skill tạo ra gì cụ thể? | Bài US-03 cho thấy chuỗi đầu vào, đầu ra và bước kiểm theo vai trò. Bài US-06 hướng dẫn lặp lại từ AC tới code và kế hoạch test. | [Kit tuần 6](skills/README.md) |
| Sau buổi này nhóm làm gì? | Ưu tiên xác nhận URL/SHA và luồng tích hợp, sau đó UAT, đánh giá giá trị và chọn hành động retro. Việc nhận action chờ quyết định của nhóm. | [Chỉ mục](index.md) · [Retro](retro.md) |
