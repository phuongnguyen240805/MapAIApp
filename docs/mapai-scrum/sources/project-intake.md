# MapAI — Project Intake

**Chuyên đề:** Quản lý dự án với Agile/Scrum
**Giai đoạn:** Research & Discovery
**Sản phẩm:** Ứng dụng web hỗ trợ khám phá du lịch Đà Nẵng bằng bản đồ và trợ lý AI.

## 1. Bối cảnh và vấn đề

Khi chưa biết nên đi đâu ở Đà Nẵng, du khách có thể tham khảo bài giới thiệu để tìm ý tưởng, xem đánh giá để cân nhắc và mở bản đồ để kiểm tra vị trí hoặc đường đi. Những bước này trở nên bất tiện khi thông tin nằm rải rác hoặc khi du khách chỉ biết nhu cầu của mình, chẳng hạn muốn tìm chỗ ăn tối gần nơi lưu trú, nhưng chưa biết tên địa điểm.

**Vấn đề ưu tiên:** Giúp du khách tìm và chọn một địa điểm phù hợp, xem thông tin và kiểm tra đường đi trong cùng một luồng.

**Câu hỏi nghiên cứu:** Làm thế nào để khách lần đầu đến Đà Nẵng có thể đi từ một nhu cầu như ăn uống, tham quan hoặc vui chơi đến một điểm đến phù hợp?

## 2. Người dùng và bối cảnh sử dụng

- **Nhóm chính:** Khách du lịch lần đầu đến Đà Nẵng, ưu tiên khách đi tự túc.
- **Nhóm mở rộng:** Khách từng đến Đà Nẵng và người dân địa phương muốn khám phá địa điểm mới.
- **Bối cảnh:** Tra cứu trên điện thoại khi lên kế hoạch hoặc khi đang ở một khu vực và muốn tìm lựa chọn xung quanh.

Xem bối cảnh, Jobs-to-be-Done và tiêu chí quan sát chi tiết ở [personas.md](personas.md).

## 3. Nghiên cứu đã thực hiện

| Hoạt động | Điều nhóm xem xét | Ý nghĩa cho MapAI |
|---|---|---|
| Thao tác trên Google Maps | Tìm theo tên hoặc khu vực, xem thông tin địa điểm và mở chỉ đường. | Có thể nối kết quả tìm kiếm, thông tin địa điểm và đường đi trong một luồng. |
| Đối chiếu Danang Fantasticity | Cách giới thiệu điểm ăn uống, tham quan và vui chơi. | Mô tả ngắn và loại địa điểm là các nội dung nên đưa vào prototype. |
| Phân tích Google Maps, Apple Maps và Tripadvisor | So sánh cách tìm địa điểm, xem thông tin và chỉ đường trong các luồng nhóm xem xét. | Dùng bản đồ để đối chiếu vị trí và dùng thông tin địa điểm để giúp khách cân nhắc. |

**Nhận định ban đầu:** Thông tin phân tán và nhu cầu tìm kiếm còn chung chung có thể làm người dùng mất thêm công để lựa chọn. Đây là nhận định từ đối chiếu giải pháp và phân tích tình huống sử dụng. Phỏng vấn và quan sát du khách được lên kế hoạch ở bước kiểm chứng.

## 4. Phạm vi đề xuất

| Thành phần | Phạm vi phiên bản đầu |
|---|---|
| Bản đồ | Hiển thị khu vực khám phá và vị trí của các địa điểm gợi ý hoặc tìm được. |
| Tìm kiếm và thông tin địa điểm | Tìm theo tên hoặc từ khóa, xem tên, mô tả và vị trí của kết quả. |
| Chỉ đường | Chọn hoặc nhập điểm xuất phát, xem tuyến đường đến địa điểm đã chọn. |
| Trợ lý AI | Nhận câu hỏi tiếng Việt về nhu cầu và khu vực, gợi ý địa điểm để người dùng xem trên bản đồ. |

Các dịch vụ đặt tour, đặt chỗ và thanh toán nằm ngoài phạm vi phiên bản đầu đề xuất. Xem thứ tự ưu tiên và tiêu chí chấp nhận trong [journey-features.md](journey-features.md).

## 5. Kế hoạch kiểm chứng

1. Phỏng vấn khách du lịch tự túc về lần gần nhất họ tìm một địa điểm ở thành phố chưa quen.
2. Giao tác vụ tìm một nơi phù hợp trong khu vực đã chọn, xem thông tin rồi mở đường đi.
3. Ghi nhận câu tìm kiếm đầu tiên, số lần sửa câu, địa điểm được chọn, bước người dùng dừng lại và việc họ có tự hoàn thành tác vụ hay không.
4. Dựa trên quan sát để điều chỉnh luồng prototype và thứ tự Product Backlog.

**Tiêu chí thành công đề xuất:** Người dùng tự chọn được một địa điểm phù hợp với tác vụ và mở được tuyến đường từ điểm xuất phát đến nơi đã chọn. Nhóm sẽ xác định ngưỡng thời gian và tỷ lệ hoàn thành sau lượt thử đầu tiên.

Xem trình tự bàn giao theo môn học ở [roadmap.md](roadmap.md).
