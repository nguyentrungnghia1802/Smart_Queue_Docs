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
        <ul>
          <li>挨拶と自己紹介</li>
          <li>LINEで順番待ちができるシステムを紹介</li>
          <li>チャットでWebサイトのリンクを共有</li>
        </ul>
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
            <img src="../images/slide/slide-02-context/kitakyushu-waiting.png" alt="病院・北九州市">
            <figcaption><strong>病院・北九州市</strong>番号札を取ったけど、少し外に出ても大丈夫かな？</figcaption>
            <a class="photo-source" href="https://www.city.kitakyushu.lg.jp/files/001149077.pdf#page=3" target="_blank" rel="noopener noreferrer">北九州市資料・15頁 ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/qb-tokyo-nikkan.jpg" alt="QBハウス・東京">
            <figcaption><strong>QBハウス・東京</strong>あと何人待てばいいのかな？</figcaption>
            <a class="photo-source" href="https://www.nikkansports.com/general/nikkan/news/202004070000385.html" target="_blank" rel="noopener noreferrer">日刊スポーツ・2020年4月 ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/udon-shin-dfd.jpg" alt="うどん慎・東京">
            <figcaption><strong>うどん慎・東京</strong>今から並んで、昼休みが終わるまでに食べられるかな？</figcaption>
            <a class="photo-source" href="https://danielfooddiary.com/2025/10/12/udonshin/" target="_blank" rel="noopener noreferrer">DanielFoodDiary ↗</a>
          </figure>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分05秒（00:35〜01:40）</strong></p>
        <ul>
          <li>病院で番号札を取った後、席を離れられるか</li>
          <li>理髪店では、あと何人待つのか</li>
          <li>飲食店では、昼休み中に食べ終わるか</li>
          <li>待ち時間が読めないと、別の店を選ぶことも</li>
        </ul>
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
        <p><strong>⏱ 所要時間：1分05秒（01:40〜02:45）</strong></p>
        <ul>
          <li>長崎のラーメン店の写真に注目</li>
          <li>歩道をふさがないように仕切りを設置</li>
          <li>行列が長すぎると、他店を案内することも</li>
          <li>列の整理に人手がかかり、接客の時間も減る</li>
        </ul>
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
        <p><strong>⏱ 所要時間：1分40秒（02:45〜04:25）</strong></p>
        <ul>
          <li>店頭の行列をオンラインの順番待ちに変える</li>
          <li>画像をクリックし、右矢印キーで順に4画面を表示</li>
          <li>QRコードからLIFFを開き、窓口とメニューを選択</li>
          <li>受付を確定し、電子チケットを受け取る</li>
          <li>LINEの通知からチケットを開き、注文完了を確認。Escで戻る</li>
        </ul>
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
        <p><strong>⏱ 所要時間：1分10秒（04:25〜05:35）</strong></p>
        <ul>
          <li>うどん店の入口でQRコードを読み取る</li>
          <li>例として、前に5人、待ち時間は約20分</li>
          <li>受付を済ませ、近くで写真を撮る</li>
          <li>LINEで呼び出しを受け、お店に戻ってチケットを提示</li>
        </ul>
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
        <p><strong>⏱ 所要時間：50秒（05:35〜06:25）</strong></p>
        <ul>
          <li>お客様は待ち時間に散歩やお花見を楽しめる</li>
          <li>店先の混雑や呼び出しの手間を減らせる</li>
          <li>スタッフは目の前のお客様に集中できる</li>
        </ul>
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
        <p><strong>⏱ 所要時間：1分00秒（06:25〜07:25）</strong></p>
        <ul>
          <li>LIFFで、別のアプリを入れずにLINEから受付</li>
          <li>Reactでお客様とスタッフの画面を作成</li>
          <li>TypeScriptを画面とサーバーの両方で使用</li>
        </ul>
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
        <p><strong>⏱ 所要時間：1分15秒（07:25〜08:40）</strong></p>
        <ul>
          <li>Node.jsとExpressで受付内容を確認</li>
          <li>PostgreSQLで発券・注文・在庫確保をまとめて処理</li>
          <li>最後の一杯を同時に注文できるのは一人だけ</li>
          <li>RedisとBullMQでLINE通知を別処理にし、一時的な失敗時は再送</li>
        </ul>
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
        <p><strong>⏱ 所要時間：50秒（08:40〜09:30）</strong></p>
        <ul>
          <li>画像を開き、日本語・ベトナム語・英語の切り替えを紹介</li>
          <li>店舗ごとに窓口とサービスを設定</li>
          <li>営業時間と休業日に合わせてオンライン受付を停止</li>
          <li>スマートフォンの準備をお願いする</li>
        </ul>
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
        <p><strong>⏱ 所要時間：5分30秒（09:30〜15:00）</strong></p>
        <ul>
          <li>09:30–10:30　QRコードを拡大し、LINEでの受付を案内</li>
          <li>10:30–12:00　窓口とメニューを選び、受付番号が出るまで待つ。決済はデモのみ</li>
          <li>12:00–13:30　スタッフ画面で番号と注文を照合し、呼び出しとLINE通知を確認</li>
          <li>13:30–14:30　接客開始、デモ決済、注文完了を実演</li>
          <li>14:30–15:00　待ち時間を自由に使える点を振り返り、協力者と参加者にお礼</li>
        </ul>
      `
    }
  ]
};
