# Tổng kết dự án LINE Smart Queue Assistant

*Mỗi bản khoảng 7 phút khi trình bày. Các dòng in nghiêng trong ngoặc vuông là chỉ dẫn thao tác.*

## Bản tiếng Việt

### 1. Nhìn lại câu hỏi ban đầu

*00:00–00:50*

> Sau phần demo, em muốn chia sẻ những gì em học được khi làm dự án này. Câu hỏi ban đầu của em khá đơn giản. Nếu đã đến quán, tại sao khách vẫn phải đứng ngay trước cửa để giữ lượt?
>
> Em muốn thay đổi cách khách sử dụng thời gian chờ. Khi thấy còn bao nhiêu người phía trước và biết lúc nào nên quay lại, họ có thể chủ động hơn. Từ đó, em học được cách đặt mục tiêu cho một tính năng bằng việc mô tả người dùng sẽ làm được gì sau khi có nó.

### 2. Nhìn cùng một lượt từ hai phía

*00:50–02:05*

> Từ phía khách, em thử đi theo từng bước. Khách quét mã QR, chọn quầy và món, rồi nhận mã tiếp nhận. Sau khi rời quầy, thứ họ cần xem ngay là mình còn phải chờ bao lâu. Vì vậy, trên vé điện tử, số người phía trước và thời gian chờ ước tính phải dễ thấy. Đến lượt, khách có thể mở lại vé từ tin nhắn LINE.
>
> Ở phía nhân viên, câu hỏi lại khác. Khách nào đang được gọi? Họ đặt món gì? Mình cần bấm gì khi khách quay lại? Mã tiếp nhận giúp hai bên nói về cùng một lượt, còn mỗi màn hình ưu tiên thông tin phù hợp với người đang dùng.
>
> Bài học của em là phải đi hết một hành trình bằng cả hai vai. Nếu chỉ thử đến lúc khách nhận vé, em sẽ bỏ qua bước nhân viên thực sự gọi khách và phục vụ tại quầy.

### 3. Giữ dữ liệu nhất quán khi có nhiều người cùng thao tác

*02:05–03:20*

> Phần kỹ thuật giúp em hiểu rõ hơn về tính nhất quán của dữ liệu. Ví dụ, quán chỉ còn một phần udon. Hai khách có thể cùng nhìn thấy món đó trên điện thoại và bấm đặt gần như đồng thời.
>
> Lúc nhận yêu cầu, máy chủ phải kiểm tra lại tồn kho. Việc cấp mã tiếp nhận, tạo đơn và giữ phần udon được thực hiện trong cùng một giao dịch. Một khách đặt thành công. Với khách còn lại, hệ thống hủy giao dịch và báo hết hàng.
>
> Em cũng học được cách kiểm tra quyền ngay trên máy chủ. Nhân viên chỉ được xử lý lượt ở chi nhánh và quầy được giao. Khi gặp một thao tác quan trọng như đặt món hay xử lý lượt, em đã quen tự hỏi hai câu. Ai được phép làm việc này? Nếu có hai yêu cầu đến cùng lúc thì sao?

### 4. Tính trước trường hợp một phần hệ thống gặp lỗi

*03:20–04:30*

> Đến phần thông báo, em học được cách tính trước chuyện dịch vụ bên ngoài có thể chậm hoặc tạm thời gặp lỗi. Ví dụ, hệ thống đã gọi một lượt, nhưng LINE chưa gửi được tin. Quầy vẫn cần tiếp tục phục vụ. Khách cũng cần xem được trạng thái mới trên vé.
>
> Cách xử lý là lưu yêu cầu gửi tin cùng lúc với trạng thái lượt. Một tiến trình riêng sẽ gửi tin và thử lại nếu gặp lỗi tạm thời. Nhờ vậy, hệ thống có thể xử lý lỗi gửi tin mà vẫn giữ kết quả đã lưu tại quầy.
>
> Sau bài học này, khi thiết kế một tính năng, em muốn trả lời trước ba câu. Khi có lỗi, việc nào vẫn tiếp tục được? Dữ liệu nào cần được giữ lại? Phần nào có thể thử lại sau?

### 5. Biết một bài kiểm thử chứng minh được gì

*04:30–05:45*

> Em học được rằng một lần demo chạy trơn tru chỉ cho thấy luồng đó hoạt động trong điều kiện demo. Vì vậy, ngoài luồng thông thường, em cần kiểm tra cả những tình huống như hai người cùng đặt món cuối hoặc tiến trình gửi tin khởi động lại. Với mỗi tình huống, em cần mô tả trước kết quả mong đợi để biết mình đang kiểm tra điều gì.
>
> Em cũng hiểu rõ hơn giới hạn của môi trường kiểm thử. Thanh toán demo giúp kiểm tra luồng đặt món và cách hệ thống cập nhật trạng thái. Thanh toán hay hoàn tiền thật cần được xác nhận với nhà cung cấp. Tương tự, thông báo LINE cần được kiểm tra trên điện thoại thật để biết người dùng nhận và mở tin như thế nào.
>
> Sau dự án này, khi nói một tính năng đã được kiểm tra, em sẽ nói rõ mình đã thử tình huống nào và trong môi trường nào.

### 6. Điều em sẽ mang sang dự án tiếp theo

*05:45–07:00*

*[Dừng một nhịp trước lời kết.]*

> Nếu bắt đầu một dự án khác, em sẽ dành thời gian viết ra một hành trình ngắn trước. Ai bắt đầu? Họ muốn làm gì? Họ biết mình đã hoàn thành bằng cách nào? Em sẽ dùng hành trình đó để chọn màn hình cần làm trước và tình huống nào cần kiểm thử.
>
> Nếu có dịp tiếp tục phát triển Smart Queue, em muốn quan sát khách quét mã và đặt lượt trên điện thoại của họ. Em muốn xem sau khi lấy số, họ tìm thông tin nào đầu tiên. Em cũng muốn biết nhân viên có thể nhìn màn hình và gọi đúng khách trong lúc quầy đang bận hay không. Những quan sát đó sẽ giúp em quyết định nên sửa phần nào trước.
>
> Qua dự án này, em đã học cách nối một quyết định kỹ thuật với một việc cụ thể mà người dùng cần làm. Em xin cảm ơn anh Yamada và anh Omura đã hỗ trợ em trong quá trình thực hiện. Em cảm ơn mọi người đã lắng nghe ạ.

## Bản tiếng Nhật

*Cách đọc bằng hiragana nằm ngay sau từng chữ kanji, ví dụ **学 (まな)ぶ** và **受 (うけ)付 (つけ)番 (ばん)号 (ごう)**.*

### 1. Nhìn lại câu hỏi ban đầu

*00:00–00:50*

> デモに続 (つづ)いて、このプロジェクトで学 (まな)んだことをお話 (はな)しします。
>
> 最 (さい)初 (しょ)の疑 (ぎ)問 (もん)はシンプルでした。順 (じゅん)番 (ばん)を待 (ま)つために、なぜお客 (きゃく)様 (さま)は店 (みせ)の前 (まえ)にいなければならないのでしょうか。
>
> このシステムで変 (か)えたかったのは、待 (ま)ち時 (じ)間 (かん)の使 (つか)い方 (かた)です。あと何 (なん)人 (にん)いるか、いつ戻 (もど)ればいいかが分 (わ)かれば、お客 (きゃく)様 (さま)はその時 (じ)間 (かん)を自 (じ)由 (ゆう)に使 (つか)えます。機 (き)能 (のう)を考 (かんが)えるときは、使 (つか)う人 (ひと)が何 (なに)をできるようになるかを先 (さき)に考 (かんが)えるようになりました。

### 2. Nhìn cùng một lượt từ hai phía

*00:50–02:05*

> 次 (つぎ)に、お客 (きゃく)様 (さま)とスタッフ、両 (りょう)方 (ほう)の立 (たち)場 (ば)で、同 (おな)じ受 (うけ)付 (つけ)を見 (み)ました。
>
> お客 (きゃく)様 (さま)は、キューアールコードを読 (よ)み取 (と)ります。受 (うけ)付 (つけ)窓 (まど)口 (ぐち)と商 (しょう)品 (ひん)を選 (えら)び、受 (うけ)付 (つけ)番 (ばん)号 (ごう)を受 (う)け取 (と)ります。店 (みせ)を離 (はな)れたあとに知 (し)りたいのは、あとどのくらい待 (ま)つかです。そこで、前 (まえ)にいる人 (にん)数 (ずう)と待 (ま)ち時 (じ)間 (かん)の目 (め)安 (やす)を、チケットで見 (み)やすくしました。順 (じゅん)番 (ばん)が来 (き)たら、ラインの通 (つう)知 (ち)からチケットを開 (ひら)けます。
>
> スタッフが知 (し)りたいことは別 (べつ)です。今 (いま)、誰 (だれ)を呼 (よ)んでいるか。何 (なに)を注 (ちゅう)文 (もん)したか。戻 (もど)ってきたら、どのボタンを押 (お)すか。同 (おな)じ番 (ばん)号 (ごう)を使 (つか)いながら、画 (が)面 (めん)にはそれぞれの人 (ひと)に必 (ひつ)要 (よう)な情 (じょう)報 (ほう)を出 (だ)します。お客 (きゃく)様 (さま)がチケットを受 (う)け取 (と)るところから、スタッフが対 (たい)応 (おう)を終 (お)えるところまで確 (かく)認 (にん)する大 (たい)切 (せつ)さを学 (まな)びました。

### 3. Giữ dữ liệu nhất quán khi có nhiều người cùng thao tác

*02:05–03:20*

> 次 (つぎ)は、データの整 (せい)合 (ごう)性 (せい)です。たとえば、うどんが残 (のこ)り一 (いっ)食 (しょく)だとします。二 (ふた)人 (り)のお客 (きゃく)様 (さま)が、ほぼ同 (どう)時 (じ)に注 (ちゅう)文 (もん)することがあります。
>
> サーバーは、注 (ちゅう)文 (もん)を受 (う)けたときに在 (ざい)庫 (こ)をもう一 (いち)度 (ど)確 (かく)認 (にん)します。番 (ばん)号 (ごう)の発 (はっ)行 (こう)、注 (ちゅう)文 (もん)の登 (とう)録 (ろく)、在 (ざい)庫 (こ)の確 (かく)保 (ほ)は、一 (ひと)つのトランザクションで行 (おこな)います。一 (ひと)人 (り)だけが注 (ちゅう)文 (もん)できます。もう一 (ひと)人 (り)の処 (しょ)理 (り)は取 (と)り消 (け)し、売 (う)り切 (き)れと伝 (つた)えます。
>
> 操 (そう)作 (さ)できる範 (はん)囲 (い)もサーバーで確 (かく)認 (にん)します。スタッフが扱 (あつか)えるのは、担 (たん)当 (とう)の店 (てん)舗 (ぽ)と窓 (まど)口 (ぐち)の受 (うけ)付 (つけ)だけです。大 (たい)切 (せつ)な処 (しょ)理 (り)を作 (つく)るときは、誰 (だれ)が使 (つか)えるか、二 (ふた)つのリクエストが同 (どう)時 (じ)に来 (き)たらどうなるかを考 (かんが)えるようになりました。

### 4. Tính trước trường hợp một phần hệ thống gặp lỗi

*03:20–04:30*

> ライン通 (つう)知 (ち)では、外 (がい)部 (ぶ)サービスの遅 (おく)れやエラーを考 (かんが)えることを学 (まな)びました。たとえば、お客 (きゃく)様 (さま)を呼 (よ)んだのに、ラインのメッセージがまだ届 (とど)かないことがあります。それでも、スタッフは窓 (まど)口 (ぐち)で対 (たい)応 (おう)を続 (つづ)けます。お客 (きゃく)様 (さま)はチケットで最 (さい)新 (しん)の状 (じょう)況 (きょう)を確 (かく)認 (にん)できます。
>
> システムは、受 (うけ)付 (つけ)の状 (じょう)態 (たい)と一 (いっ)緒 (しょ)に、通 (つう)知 (ち)の送 (そう)信 (しん)依 (い)頼 (らい)を保 (ほ)存 (ぞん)します。送 (そう)信 (しん)は別 (べつ)のプロセスが行 (おこな)います。一 (いち)時 (じ)的 (てき)なエラーなら、あとで送 (おく)り直 (なお)せます。
>
> この経 (けい)験 (けん)から、エラーが起 (お)きたときに三 (みっ)つのことを考 (かんが)えるようになりました。何 (なに)を続 (つづ)けられるか。どのデータを残 (のこ)すか。あとで何 (なに)をやり直 (なお)せるかです。

### 5. Biết một bài kiểm thử chứng minh được gì

*04:30–05:45*

> テストについても学 (まな)びました。デモで動 (うご)いたら、まず、その条 (じょう)件 (けん)では動 (うご)くと分 (わ)かります。ほかの条 (じょう)件 (けん)も確 (かく)認 (にん)します。たとえば、二 (ふた)人 (り)が最 (さい)後 (ご)の一 (いっ)食 (しょく)を同 (どう)時 (じ)に注 (ちゅう)文 (もん)する場 (ば)合 (あい)や、通 (つう)知 (ち)を送 (おく)るプロセスが再 (さい)起 (き)動 (どう)する場 (ば)合 (あい)です。テストの前 (まえ)に、どんな結 (けっ)果 (か)なら正 (ただ)しいかを決 (き)めておきます。
>
> デモ決 (けっ)済 (さい)では、注 (ちゅう)文 (もん)の流 (なが)れと支 (し)払 (はら)い状 (じょう)態 (たい)の変 (へん)化 (か)を確 (かく)認 (にん)できます。実 (じっ)際 (さい)の決 (けっ)済 (さい)や返 (へん)金 (きん)は、決 (けっ)済 (さい)サービスで別 (べつ)に確 (かく)認 (にん)する必 (ひつ)要 (よう)があります。ラインの通 (つう)知 (ち)も、実 (じっ)際 (さい)のスマートフォンで受 (う)け取 (と)り方 (かた)や開 (ひら)き方 (かた)を見 (み)たいです。
>
> これからテストの結 (けっ)果 (か)を伝 (つた)えるときは、どの場 (ば)面 (めん)を、どんな環 (かん)境 (きょう)で確 (かく)認 (にん)したかも伝 (つた)えたいです。

### 6. Điều em sẽ mang sang dự án tiếp theo

*05:45–07:00*

*[Dừng một nhịp trước lời kết.]*

> 次 (つぎ)のプロジェクトでは、使 (つか)う人 (ひと)が何 (なに)をするかを最 (さい)初 (しょ)に書 (か)き出 (だ)します。その流 (なが)れをもとに、先 (さき)に作 (つく)る画 (が)面 (めん)と、テストする場 (ば)面 (めん)を決 (き)めます。
>
> このプロジェクトを続 (つづ)けるなら、お客 (きゃく)様 (さま)が受 (うけ)付 (つけ)のあとに何 (なに)を探 (さが)すかを見 (み)たいです。忙 (いそが)しいときに、スタッフがすぐに次 (つぎ)の方 (かた)を呼 (よ)べるかも確 (かく)認 (にん)します。その様 (よう)子 (す)を見 (み)て、どこから改 (かい)善 (ぜん)するかを決 (き)めます。
>
> 今 (こん)回 (かい)のプロジェクトで、技 (ぎ)術 (じゅつ)の選 (せん)択 (たく)が、使 (つか)う人 (ひと)のどんな行 (こう)動 (どう)を支 (ささ)えるかを考 (かんが)えるようになりました。サポートしてくださったやまださん、おおむらさん、ありがとうございました。皆 (みな)さん、最 (さい)後 (ご)まで聞 (き)いてくださり、ありがとうございました。
