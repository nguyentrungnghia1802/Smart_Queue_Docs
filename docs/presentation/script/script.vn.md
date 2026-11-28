# Kịch bản thuyết trình LINE Smart Queue Assistant

*Bản tiếng Việt · Khoảng 15 phút*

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

*Khoảng 1 phút 30 giây*

*[Chỉ vào ảnh quán udon Shin.]*

> Ở Nhật Bản, cảnh xếp hàng dài trước cửa hàng, quán ăn hay các cơ sở dịch vụ khá phổ biến. Ví dụ trong ảnh là quán udon Shin khá nổi tiếng ở Tokyo. Ngay cả những ngày trời mưa, khách vẫn xếp hàng trước quán. Đứng chờ như vậy thực sự rất vất vả ạ.
>
> Theo khảo sát của Gurunavi với 1.291 người trên toàn Nhật Bản, **82,1%** cho biết họ không chấp nhận chờ quá 30 phút trong điều kiện thời tiết bình thường, và **50%** cho biết họ sẽ không đến những nhà hàng phải xếp hàng khi nhiệt độ từ 30 độ C trở lên.
>
> Điều bất tiện là khách đã đứng chờ mà vẫn không biết còn bao lâu mới đến lượt. Nếu chờ lâu quá, họ có thể nản và bỏ về giữa chừng. Với cửa hàng, đó là nguy cơ mất một vị khách đã đến tận nơi.
>
> Đây chính là lý do em phát triển **LINE Smart Queue Assistant**. Em muốn khách có thể đăng ký lượt, đi làm việc khác trong lúc chờ và theo dõi trên điện thoại để biết lúc nào nên quay lại. Đó cũng là mục tiêu chính của hệ thống này: **“Khách không cần đứng chờ — họ cần biết khi nào quay lại.”**

## Slide 3 · Hành trình của khách qua bốn màn hình

*Khoảng 2–3 phút*

*[Mở bộ bốn ảnh và chỉ vào từng màn hình khi nói.]*

> Để mọi người dễ hình dung, em xin lấy ví dụ mình vừa đến quán udon và muốn đặt một lượt.

### Ảnh 1 · Quét QR và chọn món

> Đầu tiên, khách quét mã QR để mở trang tiếp nhận trong LINE, sau đó chọn quầy và món muốn đặt.

### Ảnh 2 · Xác nhận đặt lượt

> Sau khi xác nhận, khách nhận được **uketsuke bangō**, tức mã tiếp nhận. Trên vé điện tử, khách có thể xem còn bao nhiêu người phía trước và dự kiến chờ bao lâu.

### Ảnh 3 · Nhận thông báo qua LINE

> Khi đến lượt, khách nhận được tin nhắn LINE báo đã đến lúc quay lại quầy. Khách có thể mở lại vé ngay từ tin nhắn.

### Ảnh 4 · Hoàn thành đơn

> Sau khi nhân viên phục vụ xong, vé chuyển sang trạng thái **Hoàn thành** và khách có thể xem lại đơn của mình.
>
> Từ lúc quét QR đến lúc hoàn thành, khách có thể theo dõi lượt của mình ngay trong LINE. Cửa hàng cũng dễ quản lý lượt và phục vụ khách hơn ạ.

## Slide 4 · Các chức năng chính và giao diện vận hành

*Khoảng 1 phút*

*[Chỉ vào các ô bên trái.]*

> Vừa rồi, mọi người đã thấy khách đặt lượt qua LINE. Bây giờ, em xin giới thiệu những chức năng mà hệ thống hỗ trợ để cửa hàng vận hành quy trình đó.
>
> Khi khách xác nhận đặt lượt, hệ thống gắn **uketsuke bangō**, tức mã tiếp nhận, với đơn hàng và giữ số lượng món đã đặt. Nhân viên xử lý lượt tại quầy, còn khách có thể theo dõi trạng thái trên điện thoại và nhận tin nhắn qua LINE khi đến lượt. Hệ thống cũng hỗ trợ thanh toán demo và giao diện tiếng Nhật, tiếng Việt, tiếng Anh.

*[Bấm vào ảnh bên phải và lướt qua các trang.]*

> Đây là một số màn hình thực tế. Chủ doanh nghiệp xem kết quả theo chi nhánh và quản lý danh mục món. Quản lý chi nhánh theo dõi hoạt động và quản lý mã QR dùng để khách bắt đầu đặt lượt. Còn trên màn hình nhân viên, khi mở một mã tiếp nhận, nhân viên thấy ngay khách đã đặt món gì và lượt đang ở trạng thái nào.

## Slide 5 · Kiến trúc hệ thống

*Khoảng 1 phút*

*[Đi theo sơ đồ từ giao diện xuống backend, rồi sang nhánh gửi thông báo LINE.]*

> Hệ thống được tổ chức thành ba phần chính: **giao diện người dùng, xử lý nghiệp vụ và gửi thông báo**.
>
> Giao diện dùng **React**. Khách truy cập qua LINE LIFF, còn nhân viên và quản lý sử dụng trên trình duyệt. Các giao diện dùng chung một backend **Express viết bằng TypeScript**. Backend được chia thành các module nghiệp vụ như tiếp nhận, đơn hàng, tồn kho và thanh toán.
>
> **PostgreSQL** là nơi lưu trạng thái chính thức của hệ thống. Khi một lượt thay đổi, giao diện nhận tín hiệu qua **SSE**, rồi gọi lại **REST API** để lấy trạng thái mới nhất.
>
> Riêng với thông báo LINE, yêu cầu gửi được lưu cùng thay đổi nghiệp vụ trong PostgreSQL. Sau khi dữ liệu được lưu thành công, **Redis và BullMQ** điều phối công việc cho một tiến trình riêng để gửi tin nhắn qua LINE. Vì vậy, việc gửi tin có thể diễn ra sau mà quá trình xử lý tại quầy vẫn tiếp tục.
>
> Từ kiến trúc này, em xin chuyển sang ba bài toán kỹ thuật mà em tập trung giải quyết.

## Slide 6 · Ba bài toán kỹ thuật chính

*Khoảng 1 phút 30 giây*

*[Chỉ lần lượt vào ba khối trên slide.]*

> **Bài toán thứ nhất là tính nhất quán của dữ liệu.** Khi khách xác nhận đặt lượt, hệ thống cấp **uketsuke bangō**, tạo đơn và giữ tồn kho trong cùng một giao dịch. Ví dụ, nếu hai khách cùng đặt món cuối cùng, hệ thống kiểm tra lại tồn kho để chỉ một người đặt thành công. Yêu cầu còn lại sẽ không để lại mã tiếp nhận hay đơn hàng dở dang.
>
> **Bài toán thứ hai là phân quyền theo phạm vi.** Khi nhân viên thao tác trên một lượt, backend kiểm tra người đó thuộc doanh nghiệp, chi nhánh và quầy tiếp nhận nào. Thao tác chỉ được thực hiện nếu lượt đó nằm trong phạm vi được giao.
>
> **Bài toán thứ ba là độ tin cậy của thông báo.** Nếu LINE gặp lỗi tạm thời, yêu cầu gửi tin đã được lưu trong **outbox** nên hệ thống có thể thử gửi lại. Mỗi sự kiện có một mã riêng để tránh tạo trùng yêu cầu thông báo. Trong thời gian đó, nhân viên vẫn có thể tiếp tục phục vụ tại quầy.

## Slide 7 · Hệ thống vận hành thế nào khi có sự cố?

*Khoảng 1 phút*

> Ở slide này, em xin nói ngắn về những gì khách và nhân viên sẽ thấy khi có sự cố.
>
> Nếu kết nối cập nhật trực tiếp bị gián đoạn, ứng dụng sẽ định kỳ lấy lại trạng thái mới nhất từ máy chủ. Khách vẫn có thể mở vé điện tử để kiểm tra mình đang ở đâu trong hàng chờ.
>
> Nếu tin nhắn LINE đến chậm, nhân viên vẫn có thể tiếp tục phục vụ tại quầy. Trạng thái của lượt đã được lưu, nên khách có thể xem ngay trên vé điện tử. Với thanh toán, hệ thống chỉ ghi nhận đã trả khi máy chủ xác minh kết quả.
>
> Em cũng đã kiểm thử các tình huống như hai khách đặt cùng lúc và tiến trình gửi tin khởi động lại. Bây giờ, em xin mời mọi người trực tiếp trải nghiệm phần tiếp nhận trên điện thoại ạ.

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
