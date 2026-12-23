/* LINE Smart Queue Assistant — Presentation Configuration (日本語) */

window.PRESENTATION_CONFIG_JA = {
  meta: {
    lang: "ja",
    title: "LINE Smart Queue Assistant — プレゼンテーション",
    controls: {
      dashboardBtn: "🏠 ダッシュボード",
      prevBtnTitle: "前のスライド (←)",
      nextBtnTitle: "次のスライド (→)",
      notesBtnTitle: "発表者ノート (P)",
      fullscreenBtnTitle: "全画面表示 (F)",
      switchLangBtn: "🇻🇳 VI",
      switchLangTarget: "vi",
      switchLangTitle: "ベトナム語に切り替え"
    },
    notesDrawerTitle: "発表者ノート",
    notesEmpty: "このスライドには発表者ノートがありません。",
    footprintsLabel: "スライド番号"
  },
  journeyModal: {
    title: "受付から注文完了まで",
    closeBtn: "✕ 閉じる (Esc)",
    steps: [
      { title: "ステップ1: QR読取・商品選択", img: "../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" },
      { title: "ステップ2: 受付・予約確定", img: "../images/slide/slide-03/Xac-Nhan-Dat-Cho.png" },
      { title: "ステップ3: LINE呼出通知", img: "../images/slide/slide-03/Nhan-thong-bao-tren-line.png" },
      { title: "ステップ4: 注文・対応完了", img: "../images/slide/slide-03/Hoan-thanh.png" }
    ]
  },
  problemGallery: {
    title: "🚶‍♂️ 現場の順番待ち・待機課題ギャラリー",
    closeBtn: "✕ 閉じる (Esc)",
    images: [
      { title: "1. 店頭・待合スペースでの拘束 (長時間待機)", img: "../images/slide/slide-02/waiting.jpg" },
      { title: "2. 待ち時間・進捗の不透明さ (混雑と不安)", img: "../images/slide/slide-02/waiting-2.jpg" },
      { title: "3. 呼出し待ち・周辺待機のストレス (機会損失)", img: "../images/slide/slide-02/waiting-3.jpg" }
    ]
  },
  languageGallery: {
    "title": "日本語",
    "closeBtn": "✕ 閉じる (Esc)",
    "images": [
      { "title": "言語選択", "img": "../images/slide/tech/language-menu.png" },
      {
        "title": "日本語",
        "img": "../images/slide/tech/locale-ja.png"
      },
      {
        "title": "Tiếng Việt",
        "img": "../images/slide/tech/locale-vi.png"
      },
      {
        "title": "English",
        "img": "../images/slide/tech/locale-en.png"
      }
    ]
  },
  scopeGallery: {
    "title": "店舗一覧",
    "closeBtn": "✕ 閉じる (Esc)",
    "images": [
      { "title": "支店管理", "img": "../images/slide/tech/branch-management.png" },
      {
        "title": "店舗一覧",
        "img": "../images/guide/15-owner-branches.png"
      },
      {
        "title": "受付窓口",
        "img": "../images/guide/22-queue-list.png"
      },
      {
        "title": "窓口別のサービス",
        "img": "../images/guide/24-queue-product-assignment.png"
      }
    ]
  },
  slides: [
    {
      id: "slide-1",
      tag: "表紙",
      headerBadge: "LINE エコシステム",
      title: "LINE Smart Queue Assistant",
      subtitle: "LINE連携スマート順番待ち＆現場運用プラットフォーム",
      bodyHtml: `
        <div class="content-text" style="gap: 14px;">
          <!-- Dedicated Website Link Card (Separated) -->
          <div style="display: inline-flex; align-items: center; background: #ffffff; border: 1.5px solid #c2eed3; border-radius: 999px; padding: 6px 16px; box-shadow: 0 4px 14px rgba(6,199,85,0.08); font-family: var(--font-family-code); font-size: 13px; font-weight: 700; width: fit-content;">
            <span style="color: #475569; margin-right: 6px;">🌐 Website:</span>
            <a href="https://smartqueue.io.vn/" target="_blank" style="color: #08713d; text-decoration: underline; letter-spacing: 0.01em;">https://smartqueue.io.vn/</a>
          </div>

          <!-- System Design & Live Demo Card -->
          <div style="background: linear-gradient(135deg, rgb(233 250 240 / 0.95), rgb(255 255 255 / 0.8)); border: 1.5px solid var(--line-green); border-radius: 16px; padding: 16px 20px; box-shadow: var(--shadow-sm);">
            <div style="display: inline-block; padding: 2px 8px; border-radius: 6px; background: var(--line-green); color: #062b19; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">
              System Design &amp; Live Demo
            </div>
            <div style="font-weight: 750; font-size: 17px; color: var(--brand-deep); line-height: 1.4;">
              “待ち時間を、あなたの時間へ。”
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: var(--line-green);">
              <div style="font-size: 16px;">📱</div>
              <h3 style="font-size: 13px; color: var(--brand-ink);">LINE完結の受付体験</h3>
              <p style="font-size: 11.5px; line-height: 1.4;">支店QRスキャンでLIFF即時起動。専用アプリ不要。</p>
            </div>
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: #3B82F6;">
              <div style="font-size: 16px;">🐘</div>
              <h3 style="font-size: 13px; color: #1e3a8a;">PostgreSQL (確定データ)</h3>
              <p style="font-size: 11.5px; line-height: 1.4;">ACIDトランザクション＆Outboxで二重受付を完全防止。</p>
            </div>
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: #8B5CF6;">
              <div style="font-size: 16px;">🔔</div>
              <h3 style="font-size: 13px; color: #4c1d95;">高信頼プッシュ配信</h3>
              <p style="font-size: 11.5px; line-height: 1.4;">呼出・対応・完了時にMessaging APIでリアルタイム通知。</p>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="browser-frame">
            <div class="browser-content">
              <img src="../images/slide/01-landing-page.png" alt="公開トップページ">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：35秒（00:00〜00:35）</strong></p>
        <p class="cue"><em>[Trước khi bắt đầu, mở sẵn tab nhân viên và kiểm tra quầy demo đang nhận lượt.]</em></p>
        <p class="cue"><em>[Gửi liên kết website vào khung chat.]</em></p>
        <p class="speech">皆 (みな)さん、こんにちは。ギアです。今日 (きょう)は、ライン・スマート・キュー・アシスタントをご紹介 (しょうかい)します。ラインで受付 (うけつけ)を済 (す)ませると、お店 (みせ)を離 (はな)れても、順番 (じゅんばん)が来 (き)たときにお知 (し)らせが届 (とど)きます。</p>
        <p class="speech">テーマは「待 (ま)ち時間 (じかん)を、あなたの時間 (じかん)へ」です。チャットにリンクを送 (おく)りました。ぜひご覧 (らん)ください。</p>
        <details><summary>要点</summary><ul>
          <li>挨拶と自己紹介</li>
          <li>LINEで順番待ちができるシステムを紹介</li>
          <li>チャットでWebサイトのリンクを共有</li>
        </ul></details>
      `
    },
    {
      id: "slide-2",
      tag: "お客様の視点",
      headerBadge: "CUSTOMER",
      title: "自分の順番はいつ来る？",
      subtitle: "待ち時間がわからないと、呼び出しが気になってその場を離れられません。",
      bodyHtml: `
        <div class="waiting-scenes">
          <figure>
            <img src="../images/slide/slide-02-context/obihiro-waiting.jpg" alt="帯広市休日夜間急病センター">
            <figcaption><strong>帯広市休日夜間急病センター</strong>番号札を取ったけど、少し外に出ても大丈夫かな？</figcaption>
            <a class="photo-source" href="https://oishasan-net.com/tp_detail.php?id=90" target="_blank" rel="noopener noreferrer">お医者さんネット ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/qb-house-line.jpg" alt="QBハウス">
            <figcaption><strong>QBハウス</strong>あと何人待てばいいのかな？</figcaption>
            <a class="photo-source" href="https://ameblo.jp/kabigonbe/entry-12602591506.html" target="_blank" rel="noopener noreferrer">Amebaブログ・カビゴン ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/udon-shin-dfd.jpg" alt="うどん慎・東京">
            <figcaption><strong>うどん慎・東京</strong>今から並んで、昼休みが終わるまでに食べられるかな？</figcaption>
            <a class="photo-source" href="https://danielfooddiary.com/2025/10/12/udonshin/" target="_blank" rel="noopener noreferrer">DanielFoodDiary ↗</a>
          </figure>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：50秒（00:35〜01:25）</strong></p>
        <p class="cue"><em>[Chỉ lần lượt ba ảnh từ trái sang phải.]</em></p>
        <p class="speech">病院 (びょういん)で番号札 (ばんごうふだ)を取 (と)ったあと、飲 (の)み物 (もの)を買 (か)いに行 (い)きたい。でも、その間 (あいだ)に呼 (よ)ばれたらどうしよう。そんな経験 (けいけん)はありませんか。</p>
        <p class="speech">髪 (かみ)を切 (き)りに行 (い)くと、あと何人 (なんにん)かなと気 (き)になります。右 (みぎ)の写真 (しゃしん)のように、お昼 (ひる)に行列 (ぎょうれつ)を見 (み)ると、昼休 (ひるやす)みの間 (あいだ)に食 (た)べ終 (お)わるか心配 (しんぱい)です。</p>
        <p class="speech">あと10分 (じゅっぷん)とわかれば待 (ま)ちます。でも、いつになるかわからないと、別 (べつ)のお店 (みせ)に行 (い)くかもしれません。</p>
        <details><summary>要点</summary><ul>
          <li>病院で番号札を取った後、席を離れられるか</li>
          <li>理髪店では、あと何人待つのか</li>
          <li>飲食店では、昼休み中に食べ終わるか</li>
          <li>待ち時間が読めないと、別の店を選ぶことも</li>
        </ul></details>
      `
    },
    {
      id: "slide-3",
      tag: "お店の視点",
      headerBadge: "BUSINESS",
      title: "行列が長くなると、お店は何を失う？",
      subtitle: "お客様が店に入る前から、行列は売上に影響することがあります。",
      bodyHtml: `
        <div class="queue-impact">
          <figure>
            <img src="../images/slide/slide-02-context/ramen-nagasaki-nbc.jpg" alt="長崎のラーメン店前の歩道に並ぶ人たち">
            <figcaption>長崎のラーメン店前の歩道に並ぶ人たち · <a class="photo-source" href="https://newsdig.tbs.co.jp/articles/-/1899065?page=6" target="_blank" rel="noopener noreferrer">NBC / TBS NEWS DIG ↗</a></figcaption>
          </figure>
          <div>
            <section><h2>お客様が別の店へ</h2><p>長い行列を見て、並ばずにほかの店へ行く方もいます。</p></section>
            <section><h2>列の整理にも人手が必要</h2><p>混雑時に案内のスタッフを増やすと、人件費もかかります。</p></section>
            <section><h2>接客に使える時間が減る</h2><p>何度も番号を呼んだり、待ち時間の質問に答えたりするたびに、接客の手が止まります。</p></section>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：45秒（01:25〜02:10）</strong></p>
        <p class="cue"><em>[Chỉ vào dây phân luồng trước quán ramen.]</em></p>
        <p class="speech">では、お店 (みせ)の側 (がわ)はどうでしょうか。ここは長崎 (ながさき)のラーメン店 (てん)です。歩道 (ほどう)が狭 (せま)いので、通 (とお)る人 (ひと)のために、写真 (しゃしん)のように仕切 (しき)りを置 (お)いています。</p>
        <p class="speech">列 (れつ)が長 (なが)くなると、お店 (みせ)はお客様 (きゃくさま)に、ほかのお店 (みせ)をすすめることもあります。案内 (あんない)のスタッフを増 (ふ)やせば、人件費 (じんけんひ)がかかります。接客中 (せっきゃくちゅう)のスタッフが列 (れつ)を整理 (せいり)すると、その間 (あいだ)、接客 (せっきゃく)の手 (て)が止 (と)まります。</p>
        <details><summary>要点</summary><ul>
          <li>長崎のラーメン店の写真に注目</li>
          <li>歩道をふさがないように仕切りを設置</li>
          <li>行列が長すぎると、他店を案内することも</li>
          <li>列の整理に人手がかかり、接客の時間も減る</li>
        </ul></details>
      `
    },
    {
      id: "slide-4",
      tag: "解決策",
      headerBadge: "SOLUTION",
      title: "LINE Smart Queue Assistant",
      subtitle: "",
      bodyHtml: `
        <div class="queue-solution">
          <div><h2>店頭の行列を<br><em>オンラインの順番待ちへ</em></h2>
            <ol><li>QRコードを読み取り、LINE内のLIFFで受付。</li><li>電子チケットで順番を確認。</li><li>LINEで呼び出しとリマインドを受信。</li></ol>
          </div>
          <button type="button" id="journey-phone-trigger" class="queue-preview" aria-haspopup="dialog">
            <span><img src="../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" alt="窓口とメニューの選択"><img src="../images/slide/slide-03/Nhan-thong-bao-tren-line.png" alt="LINE通知"></span><strong>アプリの4画面を開く ↗</strong>
          </button>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分30秒（02:10〜03:40）</strong></p>
        <p class="speech">では、お店 (みせ)の前 (まえ)で待 (ま)たずに、順番 (じゅんばん)が来 (き)たら戻 (もど)れるようにするには、どうすればいいでしょうか。そこで、ラインで順番 (じゅんばん)を取 (と)れるようにしました。実際 (じっさい)の画面 (がめん)を見 (み)てみましょう。</p>
        <p class="cue"><em>[Bấm vào ảnh điện thoại. Màn hình 1 hiện ra.]</em></p>
        <p class="speech">お店 (みせ)のキューアールコードを読 (よ)み取 (と)ると、ラインの中 (なか)で窓口 (まどぐち)とメニューを選 (えら)べます。何人 (なんにん)待 (ま)っているかもわかります。</p>
        <p class="cue"><em>[Nhấn → để hiện màn hình 2.]</em></p>
        <p class="speech">注文 (ちゅうもん)するものと数 (かず)を確 (たし)かめて、受付 (うけつけ)を済 (す)ませます。すると、受付番号 (うけつけばんごう)がついた電子 (でんし)チケットがもらえます。</p>
        <p class="cue"><em>[Nhấn → để hiện màn hình 3. Chỉ vào mã PB-019.]</em></p>
        <p class="speech">こちらはラインに届 (とど)いたメッセージです。この番号 (ばんごう)を覚 (おぼ)えておいてください。メッセージからチケットを開 (ひら)けます。順番 (じゅんばん)が来 (き)たら、ラインでお知 (し)らせします。</p>
        <p class="cue"><em>[Nhấn → để hiện màn hình 4.]</em></p>
        <p class="speech">お店 (みせ)での対応 (たいおう)が終 (お)わると、チケットに「完了 (かんりょう)」と出 (で)ます。番号 (ばんごう)は、先 (さき)ほどのメッセージと同 (おな)じです。</p>
        <p class="cue"><em>[Nhấn Esc để đóng ảnh rồi chuyển slide.]</em></p>
        <details><summary>要点</summary><ul>
          <li>店頭の行列をオンラインの順番待ちに変える</li>
          <li>画像をクリックし、右矢印キーで順に4画面を表示</li>
          <li>QRコードからLIFFを開き、窓口とメニューを選択</li>
          <li>受付を確定し、電子チケットを受け取る</li>
          <li>LINEの通知からチケットを開き、注文完了を確認。Escで戻る</li>
        </ul></details>
      `
    },
    {
      id: "slide-5",
      tag: "ご利用の流れ",
      headerBadge: "JOURNEY",
      title: "QRコードを読み取ってから、お店に戻るまで",
      subtitle: "AIによるイメージ",
      bodyHtml: `
        <figure class="queue-story">
          <img src="../images/slide/queue-journey.png" alt="店頭のQRを読み取る · LIFFで受付 · 近くで写真を撮る · LINEの通知で店に戻る">
          <figcaption><div><h3><b>1</b>店頭のQRを読み取る</h3><p>待ち人数と待ち時間を確認。</p></div><div><h3><b>2</b>LIFFで受付</h3><p>電子チケットを受け取る。</p></div><div><h3><b>3</b>近くで写真を撮る</h3><p>店を離れてもスマホで順番を確認。</p></div><div><h3><b>4</b>LINEの通知で店に戻る</h3><p>通知からチケットを開く。</p></div></figcaption>
        </figure>
      `,
      notes: `
        <p><strong>⏱ 所要時間：45秒（03:40〜04:25）</strong></p>
        <p class="cue"><em>[Chỉ bốn cảnh theo thứ tự, từ cửa quán đến lúc quay lại.]</em></p>
        <p class="speech">今度 (こんど)は、このお客様 (きゃくさま)になったつもりで見 (み)てみましょう。うどん屋 (や)さんの入口 (いりぐち)でコードを読 (よ)み取 (と)ると、前 (まえ)に五人 (ごにん)。待 (ま)ち時間 (じかん)は、およそ二十分 (にじゅっぷん)です。</p>
        <p class="speech">二十分 (にじゅっぷん)あれば、少 (すこ)し散歩 (さんぽ)ができますね。受付 (うけつけ)を済 (す)ませて、近 (ちか)くで写真 (しゃしん)を撮 (と)ります。途中 (とちゅう)でチケットを見 (み)れば、あと何人 (なんにん)かわかります。ラインで呼 (よ)ばれたら、お店 (みせ)に戻 (もど)ってチケットを見 (み)せます。</p>
        <details><summary>要点</summary><ul>
          <li>うどん店の入口でQRコードを読み取る</li>
          <li>例として、前に5人、待ち時間は約20分</li>
          <li>受付を済ませ、近くで写真を撮る</li>
          <li>LINEで呼び出しを受け、お店に戻ってチケットを提示</li>
        </ul></details>
      `
    },
    {
      id: "slide-6",
      tag: "導入のメリット",
      headerBadge: "BENEFITS",
      title: "お客様は自由に、スタッフは接客に集中",
      subtitle: "",
      bodyHtml: `
        <figure class="queue-story queue-value">
          <div class="benefit-photos">
            <img src="../images/slide/cherry-blossom-family.png" alt="桜の下で写真を撮る家族">
            <img src="../images/slide/menya-ueda.jpg" alt="麺家うえだのカウンターでラーメンを提供する様子">
          </div>
          <figcaption><div><strong>お客様</strong><h3>待ち時間に好きなことができる</h3><p>店先で待たなくても、戻るタイミングがわかります。</p></div><div><strong>お店</strong><h3>目の前のお客様に集中できる</h3><p>店先の混雑が和らぎ、何度も呼び出す手間が減ります。</p></div></figcaption>
        </figure>
      `,
      notes: `
        <p><strong>⏱ 所要時間：35秒（04:25〜05:00）</strong></p>
        <p class="cue"><em>[Chỉ ảnh gia đình ngắm hoa rồi chuyển sang ảnh nhân viên phục vụ mì.]</em></p>
        <p class="speech">同 (おな)じ二十分 (にじゅっぷん)でも、家族 (かぞく)と桜 (さくら)を見 (み)たり、写真 (しゃしん)を撮 (と)ったりできます。戻 (もど)るタイミングはラインでわかります。</p>
        <p class="speech">お店 (みせ)の入口 (いりぐち)も混 (こ)みにくくなります。スタッフは何度 (なんど)も番号 (ばんごう)を呼 (よ)ぶ手間 (てま)が減 (へ)り、目 (め)の前 (まえ)のお客様 (きゃくさま)に集中 (しゅうちゅう)できます。</p>
        <details><summary>要点</summary><ul>
          <li>お客様は待ち時間に散歩やお花見を楽しめる</li>
          <li>店先の混雑や呼び出しの手間を減らせる</li>
          <li>スタッフは目の前のお客様に集中できる</li>
        </ul></details>
      `
    },
    {
      id: "slide-7",
      tag: "画面の仕組み",
      headerBadge: "FRONTEND",
      title: "LINE Smart Queue Assistant の仕組み",
      subtitle: "",
      bodyHtml: `
        <div class="tech-view">
          <ul>
            <li><img src="../images/slide/tech/line.svg" alt=""><div><h2>LINE LIFF</h2><p>QRコードからLINE内でアプリを開きます。</p></div></li>
            <li><img src="../images/slide/tech/react.svg" alt=""><div><h2>React</h2><p>お客様とスタッフの画面を作ります。</p></div></li>
            <li><img src="../images/slide/tech/typescript.svg" alt=""><div><h2>TypeScript</h2><p>画面とサーバーで共通の開発言語です。</p></div></li>
          </ul>
          <div class="tech-shots tech-phones"><button type="button" class="screen-zoom"><img src="../images/guide/31-customer-catalog-mobile.png" alt="メニュー選択"></button><button type="button" class="screen-zoom"><img src="../images/slide/slide-03/Nhan-thong-bao-tren-line.png" alt="LINE通知"></button></div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：40秒（05:00〜05:40）</strong></p>
        <p class="speech">では、どんな技術 (ぎじゅつ)を使 (つか)っているのでしょうか。右 (みぎ)の画面 (がめん)をご覧 (らん)ください。コードを読 (よ)み取 (と)ると、ラインの中 (なか)でメニューを選 (えら)べます。これがリフの役割 (やくわり)です。別 (べつ)のアプリを入 (い)れる必要 (ひつよう)はありません。</p>
        <p class="speech">お客様 (きゃくさま)とスタッフの画面 (がめん)は、リアクトで作 (つく)りました。画面 (がめん)とサーバーのプログラムは、どちらもタイプスクリプトで書 (か)きました。</p>
        <details><summary>要点</summary><ul>
          <li>LIFFで、別のアプリを入れずにLINEから受付</li>
          <li>Reactでお客様とスタッフの画面を作成</li>
          <li>TypeScriptを画面とサーバーの両方で使用</li>
        </ul></details>
      `
    },
    {
      id: "slide-8",
      tag: "サーバーとデータ",
      headerBadge: "BACKEND",
      title: "受付後、システムはどう動く？",
      subtitle: "",
      bodyHtml: `
        <div class="tech-view">
          <ul>
            <li><img src="../images/slide/tech/express.svg" alt=""><div><h2>Node.js + Express</h2><p>Node.js上でExpressが受付リクエストを処理します。</p></div></li>
            <li><img src="../images/slide/tech/postgresql.svg" alt=""><div><h2>PostgreSQL</h2><p>発券・注文・在庫をまとめて管理するデータベースです。</p></div></li>
            <li><img src="../images/slide/tech/redis.svg" alt=""><div><h2>Redis + BullMQ</h2><p>LINE通知を別処理で送り、一時的なエラーなら再送します。</p></div></li>
          </ul>
          <div class="tech-shots tech-desktop"><button type="button" class="screen-zoom"><img src="../images/guide/42-ticket-called.png" alt="スタッフの呼び出し画面"></button></div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：55秒（05:40〜06:35）</strong></p>
        <p class="speech">うどんがあと一杯 (いっぱい)だけのときに、二人 (ふたり)が同時 (どうじ)に注文 (ちゅうもん)したら、どうなるでしょうか。</p>
        <p class="speech">ノードジェイエスとエクスプレスで注文 (ちゅうもん)を確認 (かくにん)します。ポストグレスキューエルで、発券 (はっけん)と注文 (ちゅうもん)の記録 (きろく)、在庫 (ざいこ)の更新 (こうしん)をまとめて行 (おこな)います。だから、最後 (さいご)の一杯 (いっぱい)を買 (か)えるのは一人 (ひとり)だけです。</p>
        <p class="speech">通知 (つうち)はレディスとブルエムキューを使 (つか)って別 (べつ)に送 (おく)ります。一時的 (いちじてき)に送 (おく)れなくても、あとでまた試 (ため)します。その間 (あいだ)も接客 (せっきゃく)を続 (つづ)けられます。</p>
        <details><summary>要点</summary><ul>
          <li>Node.jsとExpressで受付内容を確認</li>
          <li>PostgreSQLで発券・注文・在庫確保をまとめて処理</li>
          <li>最後の一杯を二人が同時に注文しても、受け付けるのは一人だけ</li>
          <li>RedisとBullMQでLINE通知を別処理にし、一時的な失敗時は再送</li>
        </ul></details>
      `
    },
    {
      id: "slide-9",
      tag: "運用機能",
      headerBadge: "FEATURES",
      title: "店舗の運営を支える3つの機能",
      subtitle: "画像をクリックすると、各画面を確認できます。",
      bodyHtml: `
        <div class="feature-shots">
          <button type="button" data-shots="languageGallery" data-first="0">
            <span><img src="../images/slide/tech/language-menu.png" alt=""></span>
            <strong>多言語対応 <i>↗</i></strong><small>日本語・ベトナム語・英語を選べます。</small>
          </button>
          <button type="button" data-shots="scopeGallery" data-first="0">
            <span><img src="../images/slide/tech/branch-management.png" alt=""></span>
            <strong>店舗・窓口別のサービス <i>↗</i></strong><small>店舗ごとに窓口を設け、窓口ごとにサービスを設定できます。</small>
          </button>
          <button type="button" class="screen-zoom">
            <span><img src="../images/slide/tech/business-hours.png" alt="営業時間と休業日"></span>
            <strong>営業時間と休業日 <i>↗</i></strong><small>営業時間と休業日を設定し、時間外はオンライン受付を自動で停止します。</small>
          </button>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：55秒（06:35〜07:30）</strong></p>
        <p class="cue"><em>[Mở từng ảnh từ trái sang phải. Ở ảnh giữa, nhấn → để xem các quầy và dịch vụ. Nhấn Esc để đóng từng ảnh.]</em></p>
        <p class="speech">ほかにも三 (みっ)つの機能 (きのう)があります。まず、ここで日本語 (にほんご)、ベトナム語 (ご)、英語 (えいご)を選 (えら)べます。</p>
        <p class="speech">次 (つぎ)に、お店 (みせ)ごとに窓口 (まどぐち)を分 (わ)けて、それぞれのサービスを決 (き)められます。</p>
        <p class="speech">最後 (さいご)に、営業時間 (えいぎょうじかん)と休 (やす)みを設定 (せってい)できます。たとえば、月曜日 (げつようび)が休 (やす)みなら、その日 (ひ)はオンライン受付 (うけつけ)もお休 (やす)みです。では、スマートフォンをご用意 (ようい)ください。</p>
        <details><summary>要点</summary><ul>
          <li>画像を開き、日本語・ベトナム語・英語の切り替えを紹介</li>
          <li>店舗ごとに窓口とサービスを設定</li>
          <li>営業時間と休業日に合わせてオンライン受付を停止</li>
          <li>スマートフォンの準備をお願いする</li>
        </ul></details>
      `
    },
    {
      id: "slide-10",
      tag: "体験デモ",
      headerBadge: "LIVE DEMO",
      title: "QRコードを読み取ってLINEで受付",
      subtitle: "うどん慎 · 東京本店",
      bodyHtml: `
        <div class="demo-join">
          <button type="button" id="qr-card-trigger"><img src="../images/slide/live-demo-qr.svg" alt="LINE QR"><span>QRコードを拡大 ↗</span></button>
          <div><ol><li>QRコードを読み取り、LINEを開く。</li><li>窓口とメニューを選んで受付。</li><li>チケットを開いてLINEの通知を待つ。</li></ol>
            <p>デモ決済のため、実際の請求はありません。</p>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：4分30秒（07:30〜12:00）</strong></p>
        <p><strong>07:30–08:10 · Quét mã</strong></p>
        <p class="cue"><em>[Bấm phóng to QR, giữ mã trên màn hình trong lúc mọi người lấy số.]</em></p>
        <p class="speech">ラインを開 (ひら)いて、画面 (がめん)のキューアールコードを読 (よ)み取 (と)ってください。ログインの画面 (がめん)が出 (で)たら、ラインでログインしてください。</p>
        <p><strong>08:10–09:30 · Lấy số</strong></p>
        <p class="speech">受付窓口 (うけつけまどぐち)を選 (えら)んで、うどんを一 (ひと)つ選 (えら)んでください。内容 (ないよう)を確認 (かくにん)して、受付 (うけつけ)を済 (す)ませます。今日 (きょう)はデモなので、お金 (かね)はかかりません。</p>
        <p class="speech">受付番号 (うけつけばんごう)が出 (で)たら、チケットを開 (ひら)いたままにしてください。では、皆 (みな)さん、やってみてください。</p>
        <p class="cue"><em>[Chờ khoảng 40 giây. Đến 09:30, chuyển sang tab nhân viên đã đăng nhập.]</em></p>
        <p><strong>09:30–10:35 · Gọi khách</strong></p>
        <p class="cue"><em>[Mở lượt đang được gọi trước khi chỉ vào mã. Nếu chưa có lượt, dùng ảnh ở slide 4 và 8 để minh họa, bỏ qua phần hỏi người giữ vé.]</em></p>
        <p class="speech">こちらがスタッフの画面 (がめん)です。今 (いま)、この番号 (ばんごう)の方 (かた)をお呼 (よ)びしています。スタッフはここで、受付番号 (うけつけばんごう)と注文 (ちゅうもん)したメニューを確認 (かくにん)できます。</p>
        <p class="cue"><em>[Đọc mã thực tế trên màn hình. Chỉ hỏi người có mã đó.]</em></p>
        <p class="speech">窓口 (まどぐち)の準備 (じゅんび)ができると、次 (つぎ)の方 (かた)が自動 (じどう)で呼 (よ)ばれます。この番号 (ばんごう)の方 (かた)、ラインの通知 (つうち)は届 (とど)きましたか。</p>
        <p class="cue"><em>[Chờ trả lời. Nếu tin đến chậm, mời khách xem trạng thái trên vé rồi tiếp tục.]</em></p>
        <p><strong>10:35–11:30 · Phục vụ và hoàn tất</strong></p>
        <p class="speech">この方 (かた)がお店 (みせ)に戻 (もど)ってきたとします。「対応開始 (たいおうかいし)」を押 (お)して、デモの支払 (しはら)いを確認 (かくにん)し、注文 (ちゅうもん)を完了 (かんりょう)します。先 (さき)ほどの番号 (ばんごう)の方 (かた)、チケットも「完了 (かんりょう)」に変 (か)わりましたか。</p>
        <p class="cue"><em>[Thao tác trên một đơn. Đến 11:30 chuyển sang lời kết.]</em></p>
        <p><strong>11:30–12:00 · Lời kết</strong></p>
        <p class="speech">お客様 (きゃくさま)は待 (ま)ち時間 (じかん)を自由 (じゆう)に使 (つか)える。スタッフは接客 (せっきゃく)に集中 (しゅうちゅう)できる。それが、このシステムで目指 (めざ)したことです。支 (ささ)えてくださったやまださん、おおむらさん、そしてデモに参加 (さんか)してくださった皆 (みな)さん、ありがとうございました。</p>
        <details><summary>要点</summary><ul>
          <li>07:30–08:10　QRコードを拡大し、LINEでの受付を案内</li>
          <li>08:10–09:30　窓口とメニューを選び、受付番号が出るまで待つ。決済はデモのみ</li>
          <li>09:30–10:35　スタッフ画面で番号と注文を照合し、呼び出しとLINE通知を確認</li>
          <li>10:35–11:30　接客開始、デモ決済、注文完了を実演</li>
          <li>11:30–12:00　待ち時間を自由に使える点を振り返り、協力者と参加者にお礼</li>
        </ul></details>
      `
    }
  ]
};
