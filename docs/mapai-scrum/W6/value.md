# W6-04 · Product Value Assessment

## Câu hỏi và dữ liệu hiện có

MapAI có giúp khách tự túc lần đầu đến Đà Nẵng (`P1`) tự tìm một nơi phù hợp và mở tuyến mà ít phải nhập lại địa điểm hay đổi ứng dụng hơn? Căn cứ là cơ hội O1 và mục tiêu BG-01. Ngày 26/12/2026 có dữ liệu kỹ thuật về prototype ở ba viewport. Chưa có người thử cho bài so sánh, nên chưa có số đo giá trị. [Persona](../sources/personas.md) · [Discovery](../W1/discovery.md) · [Kết quả kỹ thuật](final.md)

## Giao thức so sánh

1. Chốt lần thử với PO khi có bản tích hợp và nguồn dữ liệu thật đã xác nhận. Ghi SHA, URL, thiết bị, kết nối, công cụ đối chứng do người tham gia thường dùng và ngưỡng thời gian do nhóm thống nhất trước.
2. Dùng hai tình huống tương đương, ví dụ tìm một quán cà phê gần chỗ ở đã cho và mở tuyến đi bộ từ chỗ ở. Chuẩn bị trước điểm xuất phát, vùng chấp nhận và điều kiện xác nhận đúng điểm đến. Chia lượt MapAI trước và công cụ quen thuộc trước để giảm hiệu ứng học thứ tự.
3. Bắt đầu tính giờ khi người thử đọc xong đề bài. Dừng khi mở đúng tuyến hoặc chạm ngưỡng. Ghi tác vụ hoàn thành độc lập, hoàn thành có trợ giúp, sai điểm đến hoặc bỏ dở, cùng lần nhập lại địa điểm và lần đổi ứng dụng. Tách thử nghiệm với prototype nếu cần chạy thử phiếu ghi.
4. Tổng hợp theo công cụ, công bố số người và số lượt. Giữ lượt thất bại trong mẫu số tỷ lệ hoàn thành. Chỉ tính trung vị thời gian trên lượt hoàn thành và ghi số lượt đi kèm. Mô tả giới hạn người thử, thiết bị và dữ liệu.

| Mục tiêu | Cách đo | Dữ liệu tuần 6 |
|---|---|---|
| BG-01 · Tìm và chỉ đường liền mạch | Lượt tự mở đúng tuyến / tổng lượt hợp lệ, trung vị thời gian trên lượt hoàn thành, số lần đổi ứng dụng và nhập lại đích. Ngưỡng `≥80%` tự hoàn thành là đề xuất cần PO chốt. | Chưa đo ở người dùng cho cả MapAI và công cụ đối chứng. |
| BG-02 · Minh bạch nguồn | Thẻ có nhãn đúng / tổng thẻ kiểm tra, số trường AI suy diễn / tổng trường thiếu được thử. Mục tiêu trong BA là 100% nhãn đúng và 0% trường suy diễn. | Cần mẫu thẻ và câu trả lời trên API tích hợp. |
| BG-03 · Toàn vẹn dữ liệu yêu thích | Lần lưu/bỏ lưu báo đúng sau ACK và đúng chủ sở hữu / tổng lần thử lưu/bỏ lưu. | FR07 thuộc backlog của snapshot. Chờ phạm vi và môi trường có lưu thực. |
| BG-04 · Chất lượng bản bàn giao | Tỷ lệ ca viewport, bàn phím và đường dẫn HTTPS đạt trên bản xác định được SHA. | Có ba ca viewport prototype đạt. Cần kiểm bàn phím, URL/SHA bàn giao và các tiêu chí còn lại trên bản tích hợp. |

## Phiếu ghi một lượt

| Mã người thử | Công cụ và thứ tự | Mã tác vụ | Hoàn thành và mức hỗ trợ | Thời gian giây | Đổi ứng dụng / nhập lại | Quan sát ẩn danh |
|---|---|---|---|---:|---|---|
| Chờ dữ liệu | — | — | — | — | — | — |

Sau khi có dữ liệu cả hai công cụ, báo chênh lệch tỷ lệ hoàn thành theo điểm phần trăm, chênh lệch trung vị theo giây và số lần đổi công cụ. Nếu không đủ lượt để so, ghi số dữ liệu thực có và quyết định của PO về lượt thử tiếp theo. [Mục tiêu BG](../sources/BA.md) · [Kịch bản UAT](../W5/uat.md)

## Kịch bản điều phối và cách phân thứ tự

Chuẩn bị hai đề bài tương đương trước lúc gặp người thử. Cả hai đề bài đều yêu cầu tìm một quán cà phê trong vùng được chỉ từ một điểm chỗ ở công khai, xem thông tin và mở tuyến đi bộ. Chọn vùng A và B có độ khó tương đương về số lựa chọn và độ rõ của thông tin. Ghi sẵn điểm xuất phát, giới hạn khu vực, điều kiện đúng đích và thời gian tối đa vào phiếu điều phối. Người thử tự chọn nơi phù hợp theo tiêu chí.

| Thứ tự phân luân phiên | Lượt 1 | Lượt 2 |
|---|---|---|
| Nhóm thứ tự 1 | MapAI, đề A | Công cụ quen dùng, đề B |
| Nhóm thứ tự 2 | Công cụ quen dùng, đề A | MapAI, đề B |
| Nhóm thứ tự 3 | MapAI, đề B | Công cụ quen dùng, đề A |
| Nhóm thứ tự 4 | Công cụ quen dùng, đề B | MapAI, đề A |

1. **Trước phiên.** Gán mã ẩn danh, ghi P1 đủ điều kiện, thiết bị/viewport, cách tìm quen dùng, chính sách GPS và bản MapAI. Nếu cần đăng nhập chuẩn bị trước thao tác, ghi riêng đến thời điểm người thử sẵn sàng để cả hai công cụ có cùng cách tính giờ. Nếu muốn đo cả ma sát đăng nhập, làm một phép đo riêng và định nghĩa điểm bắt đầu trước.
2. **Đọc đề trung lập.** Yêu cầu “Hãy tìm một quán phù hợp ở khu vực được giao, xem thông tin rồi mở tuyến đi bộ từ điểm bắt đầu đã cho”. Không tiết lộ vị trí nút. Nếu người thử yêu cầu trợ giúp, ghi đúng nội dung gợi ý và thời điểm rồi đánh dấu hoàn thành có trợ giúp nếu sau đó mở đúng tuyến.
3. **Bấm giờ và ghi sự kiện.** Bắt đầu sau khi đề bài được đọc xong. Ghi lúc tìm được kết quả, mở chi tiết, nhập lại điểm đã chọn, đổi ứng dụng, bị kẹt, nhận trợ giúp và mở đúng tuyến. Một lượt được tự hoàn thành khi điểm đầu, đích và phương tiện đều đúng mà không có gợi ý của người điều phối.
4. **Xử lý sự cố.** Người thử hết giờ, chọn sai, hoặc dừng vì giao diện vẫn là lượt không tự hoàn thành. Nếu buổi thử bị gián đoạn do sự cố ngoài kịch bản như thiết bị của nhóm mất nguồn, ghi mã loại trừ, giải thích và số lượt bị loại. Nếu lỗi chính URL, đăng nhập hoặc API trong tác vụ, ghi lỗi sản phẩm và giữ trong kết quả theo quy tắc đã thống nhất.
5. **Hỏi sau khi làm.** Hỏi bước nào làm họ dừng, có phải nhập lại thông tin gì và vì sao đã tin hoặc chưa tin địa điểm. Ghi nhận câu trả lời ẩn danh, cùng hành vi quan sát để phân biệt ý kiến và kết quả đo.

## Từ phiếu quan sát đến báo cáo cho PO

| Chỉ số | Định nghĩa để các lượt dùng chung | Báo cáo theo công cụ |
|---|---|---|
| Tỷ lệ tự hoàn thành | `lượt đúng tuyến, không trợ giúp / lượt hợp lệ × 100%` | Ghi cả tử số, mẫu số, số người tham gia và số lượt không hoàn thành. So chênh lệch theo điểm phần trăm. |
| Thời gian mở tuyến | Từ điểm bắt đầu quy ước tới lúc mở đúng tuyến, tính giây. | Trung vị trên lượt hoàn thành, kèm `n`. Báo nhóm tự hoàn thành riêng nếu có trợ giúp ở một số lượt. |
| Chuyển công cụ | Mỗi lần người thử rời công cụ hiện dùng sang công cụ khác để tiếp tục hoàn thành đề bài. | Tổng và trung vị theo lượt, kèm lý do chuyển ở bước nào. |
| Nhập lại thông tin | Người thử phải nhập lại tên/địa chỉ của cùng một điểm đã xác định để tiếp tục thao tác. | Số lần theo lượt, minh họa bằng mô tả ẩn danh và tách nhập điểm mới khỏi nhập lại điểm cũ. |
| Lỗi ảnh hưởng kết quả | Ví dụ truy cập `/map` lỗi, kết quả về muộn, chọn sai đích, không mở được tuyến sau từ chối GPS. | Gắn FR, US hoặc TC tương ứng, ghi số lượt bị ảnh hưởng và môi trường. |

Mẫu dòng dữ liệu `ma_luot,ma_nguoi_thu,thu_tu,cong_cu,ma_de,snapshot,ket_qua,ho_tro,thoi_gian_giay,so_lan_doi,so_lan_nhap_lai,ma_loi,ghi_chu_an_danh`. Trước khi chia sẻ, loại thông tin có thể nhận diện cá nhân. Mẫu này sẵn để thu kết quả, các chỉ số người dùng ở trên còn chờ đo.

### Cách đưa ra quyết định sau phiên

- Nếu MapAI đạt ngưỡng đã chốt và giảm việc đổi công cụ, xem các lượt bị lỗi còn tập trung ở FR nào để ưu tiên sửa trước khi mở rộng số người thử.
- Nếu thời gian giảm nhưng tỷ lệ tự hoàn thành thấp hơn, tách các lượt có trợ giúp và đọc lỗi theo bước. Một người hoàn thành nhanh sau gợi ý chưa đủ để kết luận luồng dễ tự dùng.
- Nếu chưa có bản tích hợp, ưu tiên chạy thử kịch bản điều phối trên prototype để sửa phiếu. Giữ riêng kết quả này khỏi phép so giá trị của sản phẩm. Khi đội có dữ liệu thật, ghi nhận quyết định PO, hướng backlog và ngày đo lại trong báo cáo. [Persona và mục tiêu](../sources/personas.md) · [Mẫu UAT](../W5/uat.md)
