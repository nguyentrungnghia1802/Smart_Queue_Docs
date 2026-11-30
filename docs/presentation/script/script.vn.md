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

## Slide 2 · Vấn đề khi chờ tại cửa hàng

*Khoảng 45–60 giây*

*[Chỉ vào ảnh quán udon Shin.]*

> Đây là quán udon Shin ở Tokyo. Trời mưa, khách vẫn xếp hàng trước quán.
>
> Gurunavi khảo sát 1.291 người ở Nhật. Khi thời tiết bình thường, **82,1%** không muốn chờ quá 30 phút. Từ 30 độ C trở lên, **50%** cho biết họ sẽ tránh những quán phải xếp hàng.
>
> Khách phải đứng chờ mà không biết bao giờ đến lượt. Chờ lâu, có người bỏ về. Cửa hàng cũng có thể mất khách.
>
> Vì vậy, em muốn khách có thể lấy số trên LINE. Trong lúc chờ, họ có thể đi làm việc khác và xem trên điện thoại khi nào nên quay lại.

## Slide 3 · Hành trình của khách qua bốn màn hình

*Khoảng 45–60 giây*

*[Mở bộ bốn ảnh và chỉ vào từng màn hình khi nói.]*

> Giả sử mình vừa đến quán udon ạ.

### Ảnh 1 · Quét QR và chọn món

> Khách quét mã QR để mở LINE. Sau đó, khách chọn quầy và món.

### Ảnh 2 · Xác nhận đặt lượt

> Khách xác nhận và nhận **uketsuke bangō**, tức mã tiếp nhận. Vé cho biết còn mấy người phía trước và dự kiến chờ bao lâu.

### Ảnh 3 · Nhận thông báo qua LINE

> Đến lượt, LINE báo khách quay lại quầy. Khách có thể mở vé từ tin nhắn.

### Ảnh 4 · Hoàn thành đơn

> Khi phục vụ xong, vé hiện **Hoàn thành**. Khách có thể xem lại đơn trên vé.

## Slide 4 · Các chức năng chính và giao diện vận hành

*Khoảng 30–45 giây*

*[Chỉ vào các ô bên trái.]*

> Mỗi mã tiếp nhận gắn với một đơn hàng. Hệ thống giữ số lượng món đã đặt.
>
> Giao diện có ba ngôn ngữ và hỗ trợ thanh toán demo.

*[Bấm vào ảnh bên phải và lướt qua các trang.]*

> Chủ doanh nghiệp quản lý danh mục món. Quản lý chi nhánh theo dõi hoạt động và quản lý mã QR. Nhân viên mở mã tiếp nhận để xem đơn và trạng thái lượt.

## Slide 5 · Kiến trúc hệ thống

*Khoảng 30–45 giây*

*[Đi theo sơ đồ từ giao diện xuống backend, rồi sang nhánh gửi thông báo LINE.]*

> Giao diện dùng **React**. Khách mở qua LINE LIFF. Nhân viên và quản lý dùng trình duyệt.
>
> Backend dùng **Express và TypeScript**. Dữ liệu được lưu trong **PostgreSQL**.
>
> **Redis và BullMQ** chuyển yêu cầu gửi tin LINE cho một tiến trình riêng.

## Slide 6 · Ba bài toán kỹ thuật chính

*Khoảng 35–45 giây*

*[Chỉ lần lượt vào ba khối trên slide.]*

> **Thứ nhất, dữ liệu nhất quán.** Hệ thống cấp mã, tạo đơn và giữ tồn kho trong cùng một giao dịch. Nếu hai khách cùng đặt món cuối, chỉ một người đặt được.
>
> **Thứ hai, phân quyền.** Máy chủ chỉ cho nhân viên xử lý lượt ở chi nhánh và quầy được giao.
>
> **Thứ ba, thông báo.** Hệ thống lưu yêu cầu gửi tin trong **outbox**. Nếu LINE gặp lỗi tạm thời, hệ thống sẽ thử gửi lại.

## Slide 7 · Hệ thống vận hành thế nào khi có sự cố?

*Khoảng 30–40 giây*

> Nếu mất cập nhật trực tiếp, ứng dụng tự lấy trạng thái từ máy chủ định kỳ.
>
> Nếu tin LINE đến chậm, khách vẫn xem được vé. Nhân viên vẫn phục vụ bình thường.
>
> Hệ thống chỉ ghi nhận đã thanh toán sau khi máy chủ xác minh.
>
> Bây giờ, em mời mọi người thử lấy số trên điện thoại ạ.

## Slide 8 · Demo trực tiếp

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
