# Kịch bản thuyết trình LINE Smart Queue Assistant

*Bản tiếng Nhật · Khoảng 15 phút*

Cách đọc được ghi bên cạnh từ tiếng Nhật bằng romaji, ví dụ **日本語 (nihongo)**. **受付番号 (uketsuke bangou)** là mã tiếp nhận. **受付窓口 (uketsuke madoguchi)** là quầy tiếp nhận.

Các dòng in nghiêng trong ngoặc vuông là chỉ dẫn thao tác.

## Slide 1 · Giới thiệu hệ thống

*00:00–01:30*

> 皆さん (minasan)、こんにちは。ギアです。こうして皆さん (minasan)にお会い (oai)できてうれしいです。
>
> 本日 (honjitsu)は、**LINE Smart Queue Assistant** というシステムをご紹介 (goshoukai)します。
>
> このシステムを使う (tsukau)と、お客様 (okyakusama)はオンラインで受付 (uketsuke)を済ませ (sumase)、店 (mise)の前 (mae)で待つ (matsu)時間 (jikan)を減 (he)らせます。お店 (omise)にとっても、待ち時間 (machijikan)が長 (naga)くて帰 (kae)ってしまうお客様 (okyakusama)を減らす (herasu)ことにつながります。この製品 (seihin)のキャッチコピーは、<strong>「待ち時間 (machijikan)を、あなたの時間 (jikan)へ。」</strong>です。
>
> 手軽 (tegaru)に使 (tsuka)っていただけるよう、LIFFを使 (tsuka)ってLINEの中 (naka)でアプリを開ける (hirakeru)ようにしました。お客様 (okyakusama)はQRコードを読み取る (yomitoru)と、LINEでそのまま受付 (uketsuke)を始め (hajime)られます。
>
> Webサイトのリンクはチャットにお送り (ookuri)しました。よろしければ、ご覧 (goran)ください。
>
> 次に (tsugini)、このシステムを開発 (kaihatsu)しようと思 (omo)った理由 (riyuu)をお話し (ohanashi)します。

## Slide 2 · Vấn đề khi chờ tại cửa hàng

*Khoảng 1 phút 30 giây*

*[Chỉ vào ảnh quán udon Shin.]*

> 日本 (nihon)では、お店 (omise)や飲食店 (inshokuten)、サービスの窓口 (madoguchi)の前 (mae)で、長い (nagai)行列 (gyouretsu)をよく見かけ (mikake)ます。この写真 (shashin)は、東京 (toukyou)で有名 (yuumei)な「うどん慎 (shin)」というお店 (omise)です。雨 (ame)の日 (hi)でも、お客様 (okyakusama)はお店 (omise)の前 (mae)に並び (narabi)ます。雨 (ame)の中 (naka)で待つ (matsu)のは、とても大変 (taihen)ですよね。
>
> ぐるなびが全国 (zenkoku)の1,291人 (sen nihyaku kyuujuu ichi nin)を対象 (taishou)に行 (okona)った調査 (chousa)では、通常 (tsuujou)の天気 (tenki)でも **82.1％ (hachijuu ni ten ichi paasento)** の人 (hito)が「30分 (sanjuppun)を超える (koeru)と待 (ma)てない」と答え (kotae)、気温 (kion)が30度以上 (sanjuu do ijou)のときは **50％ (gojuppaasento)** の人 (hito)が「行列 (gyouretsu)のできる飲食店 (inshokuten)には行 (i)かない」と答え (kotae)ました。
>
> お客様 (okyakusama)にとって困る (komaru)のは、あとどのくらいで順番 (junban)が来る (kuru)か分 (wa)からないことです。待つ (matsu)時間 (jikan)が長 (naga)くなると、途中 (tochuu)で帰 (kae)ってしまう方 (kata)もいます。お店 (omise)にとっては、せっかく来 (ki)てくださったお客様 (okyakusama)にサービスを提供 (teikyou)する機会 (kikai)を失う (ushinau)ことになります。
>
> これが、**LINE Smart Queue Assistant** を開発 (kaihatsu)した理由 (riyuu)です。お客様 (okyakusama)が受付 (uketsuke)を済ませ (sumase)たあと、待ち時間 (machijikan)を自由 (jiyuu)に使い (tsukai)、いつ戻 (modo)ればいいかをスマートフォンで確認 (kakunin)できるようにしたいと考え (kangae)ました。**「待つ (matsu)場所 (basho)にとらわれず、いつ戻 (modo)ればいいかが分かる (wakaru)」**。それが、このシステムの目標 (mokuhyou)です。

## Slide 3 · Hành trình của khách qua bốn màn hình

*Khoảng 2–3 phút*

*[Mở bộ bốn ảnh và chỉ vào từng màn hình khi nói.]*

> 流れ (nagare)が分 (wa)かりやすいように、うどん屋 (ya)に来 (ki)て、受付 (uketsuke)をする場面 (bamen)を例 (rei)にご紹介 (goshoukai)します。

### Ảnh 1 · Quét QR và chọn món

> まず、お客様 (okyakusama)はQRコードを読み取って (yomitotte)、LINEで受付画面 (uketsuke gamen)を開き (hiraki)ます。そのあと、利用 (riyou)する窓口 (madoguchi)と、注文 (chuumon)したい商品 (shouhin)を選び (erabi)ます。

### Ảnh 2 · Xác nhận đặt lượt

> 受付 (uketsuke)を確定 (kakutei)すると、お客様 (okyakusama)に **受付番号 (uketsuke bangou)** が発行 (hakkou)されます。デジタルチケットでは、自分 (jibun)の前 (mae)にあと何人 (nannin)いるか、どれくらい待つ (matsu)かの目安 (meyasu)が分 (wa)かります。

### Ảnh 3 · Nhận thông báo qua LINE

> 順番 (junban)が来る (kuru)と、お客様 (okyakusama)のLINEに、お店 (omise)に戻る (modoru)タイミングを伝える (tsutaeru)メッセージが届 (todo)きます。メッセージから、そのままチケットを開 (hira)けます。

### Ảnh 4 · Hoàn thành đơn

> スタッフの対応 (taiou)が終わる (owaru)と、チケットの表示 (hyouji)が **「完了 (kanryou)」** に変わり (kawari)ます。お客様 (okyakusama)は、その画面 (gamen)で注文 (chuumon)を確認 (kakunin)できます。
>
> QRコードを読み取って (yomitotte)から対応 (taiou)が終わる (owaru)まで、お客様 (okyakusama)はLINEで自分 (jibun)の受付状況 (uketsuke joukyou)を確認 (kakunin)できます。お店 (omise)でも、受付 (uketsuke)を管理 (kanri)し、お客様 (okyakusama)に対応 (taiou)しやすくなります。

## Slide 4 · Các chức năng chính và giao diện vận hành

*Khoảng 1 phút*

*[Chỉ vào các ô bên trái.]*

> ここまで、LINEでの受付 (uketsuke)をお客様 (okyakusama)の視点 (shiten)からご覧 (goran)いただきました。次に (tsugini)、お店 (omise)がこの流れ (nagare)を運用 (un’you)するための機能 (kinou)をご紹介 (goshoukai)します。
>
> お客様 (okyakusama)が受付 (uketsuke)を確定 (kakutei)すると、システムは **受付番号 (uketsuke bangou)** と注文 (chuumon)をつなぎ、注文 (chuumon)された分 (bun)の在庫 (zaiko)を確保 (kakuho)します。スタッフは窓口 (madoguchi)で対応 (taiou)し、お客様 (okyakusama)はスマートフォンで状況 (joukyou)を見 (mi)たり、順番 (junban)が来 (ki)たときにLINEでお知らせ (oshirase)を受け (uke)取 (to)ったりできます。デモ決済 (kessai)にも対応 (taiou)しており、画面 (gamen)は日本語 (nihongo)、ベトナム語 (go)、英語 (eigo)で使 (tsuka)えます。

*[Bấm vào ảnh bên phải và lướt qua các trang.]*

> こちらは実際 (jissai)の画面 (gamen)です。オーナーは店舗 (tenpo)ごとの実績 (jisseki)を確認 (kakunin)し、メニューを管理 (kanri)できます。店舗 (tenpo)の責任者 (sekininsha)は、お店 (omise)の状況 (joukyou)を確認 (kakunin)し、お客様 (okyakusama)が受付 (uketsuke)を始める (hajimeru)ためのQRコードを管理 (kanri)します。スタッフは、受付番号 (uketsuke bangou)を選ぶ (erabu)と、注文内容 (chuumonnaiyou)と現在 (genzai)の状況 (joukyou)をすぐに確認 (kakunin)できます。

## Slide 5 · Kiến trúc hệ thống

*Khoảng 1 phút*

*[Đi theo sơ đồ từ giao diện xuống backend, rồi sang nhánh gửi thông báo LINE.]*

> システムは、<strong>利用者 (riyousha)が使う (tsukau)画面 (gamen)、受付 (uketsuke)や注文 (chuumon)などの処理 (shori)、通知 (tsuuchi)の送信 (soushin)</strong>の三つ (mittsu)に分かれ (wakare)ています。
>
> 画面 (gamen)は **React** で作 (tsuku)っています。お客様 (okyakusama)はLINE LIFFから開き (hiraki)、スタッフと管理者 (kanrisha)はブラウザーで使い (tsukai)ます。どの画面 (gamen)も、**TypeScriptで書 (ka)いたExpressのバックエンド**を使い (tsukai)ます。バックエンドは、受付 (uketsuke)、注文 (chuumon)、在庫 (zaiko)、決済 (kessai)などの機能 (kinou)ごとに分け (wake)ています。
>
> 確定 (kakutei)した情報 (jouhou)は **PostgreSQL** に保存 (hozon)します。受付 (uketsuke)の状況 (joukyou)が変わる (kawaru)と、画面 (gamen)は **SSE** で合図 (aizu)を受 (u)け取り (tori)、**REST API** を使 (tsuka)って最新 (saishin)の情報 (jouhou)を取得 (shutoku)します。
>
> LINE通知 (tsuuchi)を送る (okuru)ための情報 (jouhou)も、受付 (uketsuke)や注文 (chuumon)の変更 (henkou)と一緒 (issho)にPostgreSQLに保存 (hozon)します。そのあと、**RedisとBullMQ** を使 (tsuka)って、別 (betsu)のプロセスに送信 (soushin)の仕事 (shigoto)を渡し (watashi)ます。こうすることで、お店 (omise)ではLINE通知 (tsuuchi)の送信 (soushin)を待 (ma)たずに対応 (taiou)を続 (tsuzu)けられます。
>
> 次に (tsugini)、この構成 (kousei)の中 (naka)で特に (tokuni)力 (chikara)を入れ (ire)た、三つ (mittsu)の技術的 (gijutsuteki)な課題 (kadai)についてお話し (ohanashi)します。

## Slide 6 · Ba bài toán kỹ thuật chính

*Khoảng 1 phút 30 giây*

*[Chỉ lần lượt vào ba khối trên slide.]*

> **一つ (hitotsu)目 (me)は、データに矛盾 (mujun)が出 (de)ないようにすることです。** お客様 (okyakusama)が受付 (uketsuke)を確定 (kakutei)すると、システムは **受付番号 (uketsuke bangou)** の発行 (hakkou)、注文 (chuumon)の作成 (sakusei)、在庫 (zaiko)の確保 (kakuho)を一つ (hitotsu)のトランザクションで行い (okonai)ます。例えば (tatoeba)、二人 (futari)が残り (nokori)一食 (isshoku)を同時に (doujini)注文 (chuumon)しても、システムが在庫 (zaiko)を確認 (kakunin)し、一人 (hitori)だけが注文 (chuumon)できます。もう一人 (hitori)の受付番号 (uketsuke bangou)や注文 (chuumon)が中途半端 (chuutohanpa)な状態 (joutai)で残る (nokoru)ことはありません。
>
> **二つ (futatsu)目 (me)は、スタッフの操作権限 (sousakengen)です。** スタッフが受付 (uketsuke)を操作 (sousa)するたびに、バックエンドが所属 (shozoku)している企業 (kigyou)、店舗 (tenpo)、担当 (tantou)する受付窓口 (uketsuke madoguchi)を確認 (kakunin)します。スタッフが操作 (sousa)できるのは、担当 (tantou)の範囲 (han’i)にある受付 (uketsuke)だけです。
>
> **三つ (mittsu)目 (me)は、通知 (tsuuchi)を確実 (kakujitsu)に送る (okuru)ための仕組み (shikumi)です。** LINEで一時的 (ichijiteki)なエラーが起 (o)きても、送信 (soushin)する情報 (jouhou)は **アウトボックス** に保存 (hozon)されているので、送り (okuri)直す (naosu)ことができます。それぞれのイベントに別々 (betsubetsu)のIDを付け (tsuke)、同じ (onaji)通知 (tsuuchi)の送信依頼 (soushin’irai)を二重 (nijuu)に作 (tsuku)らないようにしています。その間 (sonoaida)も、スタッフは窓口 (madoguchi)での対応 (taiou)を続 (tsuzu)けられます。

## Slide 7 · Hệ thống vận hành thế nào khi có sự cố?

*Khoảng 1 phút*

> このスライドでは、トラブルが起 (o)きたときに、お客様 (okyakusama)とスタッフが何 (nani)を確認 (kakunin)できるかについて簡単 (kantan)にお話し (ohanashi)します。
>
> リアルタイムの更新 (koushin)が止 (to)まった場合 (baai)は、アプリが一定 (ittei)の間隔 (kankaku)でサーバーに最新 (saishin)の情報 (jouhou)を取り (tori)に行き (iki)ます。お客様 (okyakusama)はデジタルチケットを開 (hira)いて、自分 (jibun)の順番 (junban)を確認 (kakunin)できます。
>
> LINEのメッセージが遅れ (okure)ても、スタッフは窓口 (madoguchi)で対応 (taiou)を続 (tsuzu)けられます。受付 (uketsuke)の状況 (joukyou)は保存 (hozon)されているので、お客様 (okyakusama)もデジタルチケットで確認 (kakunin)できます。また、お支払い (oshiharai)は、サーバーが結果 (kekka)を確認 (kakunin)してから、支払い (shiharai)済み (zumi)として記録 (kiroku)します。
>
> 二人 (futari)のお客様 (okyakusama)が同時に (doujini)注文 (chuumon)する場合 (baai)や、通知 (tsuuchi)を送る (okuru)プロセスが再起動 (saikidou)する場合 (baai)もテストしました。それでは、皆さん (minasan)にもお手元 (temoto)のスマートフォンで、受付 (uketsuke)を体験 (taiken)していただきます。

## Slide 8 · Demo trực tiếp

*Khoảng 4 phút*

### 1. Mời mọi người quét QR và đặt lượt · 1 phút 30 giây

*[Phóng to mã QR và giữ trên màn hình trong lúc mọi người thao tác.]*

> システムの使 (tsuka)い方 (kata)を体験 (taiken)していただくために、LINEのQRリーダーで、画面 (gamen)のQRコードを読み取って (yomitotte)いただけますか。
>
> 画面 (gamen)が開き (hiraki)ましたら、必要 (hitsuyou)に応 (ou)じてLINEにログインしてください。次に (tsugini)、受付窓口 (uketsuke madoguchi)を選び (erabi)、デモ用 (you)の商品 (shouhin)を一つ (hitotsu)選 (era)んで、受付 (uketsuke)を確定 (kakutei)してください。支払い (shiharai)の画面 (gamen)が出 (de)た場合 (baai)も、デモ決済 (kessai)ですので、実際 (jissai)に料金 (ryoukin)はかかりません。
>
> **受付番号 (uketsuke bangou)** が表示 (hyouji)されたら、デジタルチケットの画面 (gamen)を開 (hira)いたままにしてください。順番 (junban)が来 (ki)たときに、システムがLINEでメッセージを送り (okuri)ます。操作 (sousa)のため、少し (sukoshi)お時間 (jikan)を取り (tori)ます。
>
> デモには「うどん慎 (shin)」のメニューを使 (tsuka)いました。本当に (hontouni)おいしそうですよね。近い (chikai)うちに、日本 (nihon)でうどんを食 (ta)べてみたいです。

*[Dừng nói khoảng 45–60 giây. Khi đã có lượt để minh họa, chuyển sang tab Staff đã đăng nhập sẵn.]*

### 2. Thao tác trên màn hình nhân viên · 2 phút

> それでは、スタッフ用 (you)の画面 (gamen)に切り替え (kirikae)ます。

*[Mở lượt đang ở trạng thái **Đang gọi**.]*

> こちらが、スタッフが窓口 (madoguchi)で使う (tsukau)画面 (gamen)です。お客様 (okyakusama)のスマートフォンに表示 (hyouji)された受付番号 (uketsuke bangou)と、注文 (chuumon)した商品 (shouhin)、受付 (uketsuke)の状況 (joukyou)が、ここに表示 (hyouji)されます。
>
> 窓口 (madoguchi)で次 (tsugi)のお客様 (okyakusama)に対応 (taiou)できるようになると、システムが自動 (jidou)で次 (tsugi)の方 (kata)をお呼び (oyobi)します。この受付 (uketsuke)は、すでに呼び出し中 (yobidashichuu)です。お客様 (okyakusama)がお店 (omise)に戻って (modotte)きた場面 (bamen)として、**「対応開始 (taioukaishi)」** を押し (oshi)ます。そのあと、デモの支払い (shiharai)を確認 (kakunin)し、注文 (chuumon)を完了 (kanryou)します。

*[Thao tác lần lượt rồi hỏi người đang trải nghiệm.]*

> ［お名前 (namae)］さん、LINEの通知 (tsuuchi)は届 (todo)きましたか。

*[Chờ anh trả lời.]*

> ありがとうございます。引き続き (hikitsuzuki)、皆さん (minasan)のデモ注文 (chuumon)にも、順番 (junban)に対応 (taiou)します。

### Lời kết · Khoảng 30–40 giây

> 最後 (saigo)に、やまださんとおおむらさんに、お礼 (orei)を申し上げ (moushiage)ます。このシステムを完成 (kansei)させるまで、お二人 (futari)にはたくさんサポートしていただきました。本当に (hontouni)ありがとうございます。
>
> 今回 (konkai)のプロジェクトを通して (otooshite)、一つ (hitotsu)の課題 (kadai)をお客様 (okyakusama)と窓口 (madoguchi)のスタッフ、両方 (ryouhou)の立場 (tachiba)から考える (kangaeru)ことを学び (manabi)ました。機能 (kinou)を作る (tsukuru)ときは、使う (tsukau)人 (hito)の作業 (sagyou)が本当に (hontouni)楽に (rakuni)なるかを考える (kangaeru)ことが大切 (taisetsu)だと気づき (kizuki)ました。これからも皆さん (minasan)のご意見 (iken)から学び (manabi)、学んだ (mananda)ことを次 (tsugi)のプロジェクトに生 (i)かしていきたいです。
>
> そして皆さん (minasan)、本日 (honjitsu)はお時間 (jikan)をいただき、**LINE Smart Queue Assistant** の発表 (happyou)を聞 (ki)いてくださり、デモにもご参加 (sanka)いただき、ありがとうございました。
