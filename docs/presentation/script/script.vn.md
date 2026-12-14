# Kịch bản thuyết trình LINE Smart Queue Assistant

*Bản tiếng Việt · Khoảng 10–11 phút, gồm demo*

Khi giới thiệu hệ thống, dùng **uketsuke bangō** cho mã tiếp nhận và **quầy tiếp nhận** khi hướng dẫn khách chọn quầy. Tên sản phẩm là **LINE Smart Queue Assistant**.

Các dòng in nghiêng trong ngoặc vuông là chỉ dẫn thao tác.

## Slide 1 · Giới thiệu hệ thống

*00:00–01:30*

> Xin chào tất cả mọi người, em là Nghĩa. Rất vui được gặp mọi người ạ!
>
> Hôm nay, em xin phép giới thiệu đến mọi người một hệ thống tên là **LINE Smart Queue Assistant**.
>
> Đây là hệ thống tiếp nhận trực tuyến giúp khách bớt thời gian phải đứng chờ tại cửa hàng, đồng thời giúp cửa hàng giảm nguy cơ mất khách vì chờ lâu. Câu mà em chọn cho sản phẩm là **“Biến thời gian chờ thành thời gian của bạn.”**
>
> Để khách có thể sử dụng dễ dàng, em tích hợp ứng dụng ngay trong LINE qua LIFF. Khách chỉ cần quét mã QR, mở LINE và thao tác ngay.
>
> Em có gửi link website trong đoạn chat. Mọi người có thể mở xem ạ.
>
> Tiếp theo, em xin chia sẻ lý do khiến em muốn phát triển hệ thống này.

## Slide 2 · Góc nhìn khách hàng

*Khoảng 25–30 giây*

> Ở bệnh viện, lấy số xong, em muốn ra ngoài mua nước nhưng lại sợ lỡ lượt. Ở tiệm cắt tóc, em cứ nhìn xem còn mấy người phía trước. Còn khi đi ăn trưa, nhìn hàng dài trước quán, em tự hỏi liệu mình có kịp quay lại làm việc không. Nếu em quyết định sang quán khác thì sao?

## Slide 3 · Góc nhìn doanh nghiệp

*Khoảng 25–30 giây*

> Ở Nagasaki, một quán ramen phải căng dây phân luồng vì hàng khách chờ chắn lối đi. Khi hàng quá dài, quán còn phải đề nghị khách thử quán khác. Vậy là dù có người muốn ăn, quán vẫn có thể mất khách. Nếu phải bố trí thêm người hướng dẫn, chi phí cũng tăng. Làm sao để khách biết lúc nào quay lại mà nhân viên vẫn tập trung phục vụ?

## Slide 4 · LINE Smart Queue Assistant

*35–40 giây. [Bấm mở ảnh ứng dụng và dùng phím → để hiện lần lượt bốn màn hình. Nhấn Esc để đóng.]*

> Giải pháp em phát triển là LINE Smart Queue Assistant. Thay vì đứng thành hàng trước cửa, khách giữ chỗ trong hàng đợi trực tuyến ngay trên LINE. Em xin mở giao diện để mọi người xem. Khách quét mã QR, chọn quầy và món trong LIFF, rồi xác nhận để nhận vé điện tử. Khi đến lượt, LINE gửi thông báo nhắc khách quay lại. Từ tin nhắn, khách có thể mở lại vé và xem trạng thái đơn.

## Slide 5 · Từ quét QR đến quay lại quầy

*25–30 giây. [Chỉ lần lượt bốn cảnh minh họa.]*

> Giả sử mình vừa đến một quán udon. Quét mã ở cửa, mình thấy còn năm người phía trước và dự kiến chờ khoảng hai mươi phút. Mình quyết định lấy số. Trong lúc chờ, mình đi chụp vài tấm ảnh gần đó. Khi LINE báo đến lượt, mình quay lại quầy và đưa vé cho nhân viên.

## Slide 6 · Lợi ích cho khách và cửa hàng

*15–20 giây.*

> Với khách, hai mươi phút ấy có thể dành để đi dạo hoặc uống cà phê. Với quán, khi khách có thể theo dõi lượt từ xa, trước cửa sẽ bớt đông và nhân viên đỡ phải gọi số nhiều lần. Họ có thêm thời gian phục vụ người đang ở quầy.

## Slide 7 · Bên trong LINE Smart Queue Assistant có gì?

*Khoảng 25–30 giây*

> Vậy bên trong LINE Smart Queue Assistant có gì? Em xin bắt đầu từ chiếc điện thoại của khách. LIFF giúp khách mở ứng dụng ngay trong LINE mà không cần cài thêm. Em dùng React để xây dựng màn hình cho khách và nhân viên. TypeScript là ngôn ngữ em dùng cho cả giao diện và máy chủ.

## Slide 8 · Khi khách lấy số, hệ thống xử lý thế nào?

*Khoảng 25–30 giây*

> Khi khách xác nhận, máy chủ dùng Node.js và Express để kiểm tra yêu cầu. PostgreSQL lưu vé, đơn hàng và giữ món cùng lúc. Ví dụ, nếu chỉ còn một phần udon, hai khách không thể cùng đặt thành công. Redis và BullMQ giúp gửi tin LINE riêng, nên quầy có thể tiếp tục phục vụ trong lúc chờ gửi tin.

## Slide 9 · Ba tính năng hỗ trợ vận hành

*Khoảng 25–30 giây*

> Khách có thể chọn tiếng Nhật, Việt hoặc Anh. Mỗi doanh nghiệp có thể quản lý nhiều chi nhánh, mỗi chi nhánh có các quầy và danh sách dịch vụ riêng. Quán có thể đặt giờ mở cửa và ngày nghỉ. Ví dụ, nếu quán nghỉ thứ Hai, hệ thống sẽ không nhận lượt trực tuyến vào ngày đó. Bây giờ, em mời mọi người thử lấy số trên điện thoại.

## Slide 10 · Demo trực tiếp

*Khoảng 4 phút*

### 1. Mời mọi người quét QR và đặt lượt · 1 phút 30 giây

*[Phóng to mã QR và giữ trên màn hình trong lúc mọi người thao tác.]*

> Để mọi người có thể trải nghiệm rõ hơn, em xin mời mọi người mở trình quét QR trong LINE và quét mã trên màn hình.
>
> Sau khi mở trang, mọi người đăng nhập bằng LINE nếu được yêu cầu, chọn quầy tiếp nhận, chọn một món demo rồi xác nhận đặt lượt. Nếu có bước thanh toán, đây là thanh toán thử và sẽ không phát sinh giao dịch tiền thật ạ.
>
> Khi thấy **uketsuke bangō**, tức mã tiếp nhận, mọi người hãy giữ màn hình vé điện tử mở. Khi đến lượt, hệ thống sẽ gửi tin nhắn qua LINE. Em sẽ dành một chút thời gian để mọi người thao tác ạ.
>
> Trong bản demo, em dùng các món mì udon của quán udon Shin. Nhìn thật sự rất ngon ạ. Em hy vọng sớm có dịp thử mì udon tại Nhật Bản.

*[Dừng nói khoảng 45–60 giây. Khi đã có lượt để minh họa, chuyển sang tab Staff đã đăng nhập sẵn.]*

### 2. Thao tác trên màn hình nhân viên · 2 phút

> Em xin phép chuyển qua màn hình của nhân viên ạ.

*[Mở lượt đang ở trạng thái **Đang gọi**.]*

> Đây là màn hình nhân viên nhìn thấy tại quầy. Mã tiếp nhận trên điện thoại của khách cũng xuất hiện ở đây, cùng với món đã đặt và trạng thái của lượt.
>
> Khi quầy sẵn sàng, hệ thống tự gọi lượt tiếp theo. Lượt em đang mở đã được gọi. Giả sử khách vừa quay lại quầy, em sẽ bấm **Bắt đầu phục vụ**. Sau đó, em xác nhận thanh toán demo và hoàn thành đơn hàng.

*[Thao tác lần lượt rồi hỏi người đang trải nghiệm.]*

> Dạ, anh [tên] ơi, anh đã nhận được thông báo trên LINE chưa ạ?

*[Chờ anh trả lời.]*

> Vâng ạ, em cảm ơn anh rất nhiều. Em sẽ tiếp tục xử lý các đơn demo còn lại của mọi người ạ.

### Lời kết · Khoảng 30–40 giây

> Trước khi kết thúc, em xin cảm ơn anh Yamada và anh Omura. Hai anh đã hỗ trợ em rất nhiều trong suốt quá trình hoàn thành hệ thống. Em thật sự cảm ơn hai anh ạ!
>
> Qua dự án này, em học được cách nhìn cùng một vấn đề từ cả phía khách hàng lẫn nhân viên tại quầy. Em nhận ra rằng một tính năng chỉ thực sự có ích khi nó giúp người dùng làm việc dễ dàng hơn. Em mong sẽ tiếp tục học hỏi từ những góp ý của mọi người và áp dụng những gì mình học được vào các dự án sau.
>
> Cuối cùng, em xin cảm ơn mọi người đã dành thời gian lắng nghe và trực tiếp trải nghiệm **LINE Smart Queue Assistant** ạ.
