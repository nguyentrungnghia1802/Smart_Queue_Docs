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
  scopeGallery: {
    title: "🖥️ 管理画面・運用UIギャラリー",
    closeBtn: "✕ 閉じる (Esc)",
    images: [
      { title: "1. オーナー管理画面", img: "../images/slide/slide-04/owner-organization-dashboard.png" },
      { title: "2. 商品・メニューカタログ設定 (Owner Catalog)", img: "../images/slide/slide-04/13-owner-product-catalog.png" },
      { title: "3. 支店・キュー管理ダッシュボード (Branch Manager)", img: "../images/slide/slide-04/19-branch-manager-dashboard.png" },
      { title: "4. 在庫・引当管理 (Stock Management)", img: "../images/slide/slide-04/QR-Code.png" },
      { title: "5. 店舗スタッフ受付ワークスペース (Staff Workspace)", img: "../images/slide/slide-04/40-staff-workspace-desktop.png" }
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
        <p><strong>⏱ 所要時間：1分00秒（00:00〜01:00）</strong></p>
        <ul>
          <li>自己紹介と挨拶</li>
          <li>LINE Smart Queue Assistant の概要・コンセプト紹介</li>
          <li>Webサイトリンク共有</li>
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
        <p>病院で番号札を取ったあと、飲み物を買いに行きたくても、呼ばれるのが心配で、席を離れられません。髪を切りに行くと、あと何人かなと気になります。お昼に長い行列を見たら、別のお店に行くかもしれません。</p>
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
        <p>長崎のラーメン店では、行列で歩道がふさがらないように、仕切りを設けました。列が長すぎると、ほかのお店を案内することもあります。案内のスタッフを増やせば、人件費もかかります。では、お客様に戻るタイミングをどう伝えればいいでしょうか。</p>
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
      notes: `<p>そこで開発したのが、ライン・スマート・キュー・アシスタントです。店頭の行列を、オンラインの順番待ちに変えます。実際の画面をご覧ください。キューアールコードを読み取り、リフで窓口とメニューを選んで受付を済ませると、電子チケットが発行されます。順番が来ると、ラインに通知が届きます。メッセージからチケットを開き、注文の状況も確認できます。</p>`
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
      notes: `<p>うどん屋さんに来たとします。入口のキューアールコードを読み取ると、あと五人、待ち時間はおよそ二十分とわかります。そこで受付を済ませ、近くで写真を撮ります。ラインで呼び出しの通知が届いたら、お店に戻ってチケットを見せます。</p>`
    },
    {
      id: "slide-6",
      tag: "導入のメリット",
      headerBadge: "BENEFITS",
      title: "お客様は自由に、スタッフは接客に集中",
      subtitle: "AIによるイメージ",
      bodyHtml: `
        <figure class="queue-story queue-value">
          <img src="../images/slide/queue-benefits.png" alt="待ち時間にコーヒーを楽しむお客様と、料理を提供するスタッフ">
          <figcaption><div><strong>お客様</strong><h3>待ち時間に好きなことができる</h3><p>店先で待たなくても、戻るタイミングがわかります。</p></div><div><strong>お店</strong><h3>目の前のお客様に集中できる</h3><p>店先の混雑が和らぎ、何度も呼び出す手間が減ります。</p></div></figcaption>
        </figure>
      `,
      notes: `<p>お客様は、その二十分を散歩やコーヒーの時間に使えます。店先の混雑が和らぎ、スタッフも何度も番号を呼ぶ手間が減ります。その分、目の前のお客様に集中できます。</p>`
    },
    {
      id: "slide-7",
      tag: "プロダクトスコープ",
      headerBadge: "ドメインスコープ",
      title: "単なる「発券画面」を超えた設計",
      subtitle: "受付フローを支える10のバックエンドドメイン",
      bodyHtml: `
        <div class="content-text" style="gap: 12px;">
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">👤 LINE / LIFF 認証</h3>
              <p style="font-size: 11px; line-height: 1.35;">プロファイル連携・セッション管理</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🏢 マルチテナント組織</h3>
              <p style="font-size: 11px; line-height: 1.35;">企業ごとの安全なデータ分離</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">📍 支店・マルチキュー</h3>
              <p style="font-size: 11px; line-height: 1.35;">1固定QRで複数キューを並行管理</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">📦 注文・受付連携</h3>
              <p style="font-size: 11px; line-height: 1.35;">チケットと商品注文の不可分統合</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🏷️ 在庫管理・引当</h3>
              <p style="font-size: 11px; line-height: 1.35;">トランザクション内での確実な在庫ロック</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">💳 決済境界 (Demo)</h3>
              <p style="font-size: 11px; line-height: 1.35;">Webhook・突合・返金フロー検証</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🧑‍💼 スタッフ受付画面</h3>
              <p style="font-size: 11px; line-height: 1.35;">担当キュー限定の呼出・対応画面</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">💬 LINE メッセージング</h3>
              <p style="font-size: 11px; line-height: 1.35;">自動プッシュ配信＆リッチ通知</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">⚡ リアルタイム更新</h3>
              <p style="font-size: 11px; line-height: 1.35;">SSE無効化通知 ＋ REST再取得</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🌐 3言語対応 (i18n)</h3>
              <p style="font-size: 11px; line-height: 1.35;">日本語・ベトナム語・英語</p>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="browser-frame interactive-trigger" id="scope-gallery-trigger" title="クリックで5枚の管理画面を拡大表示">
            <div class="browser-content">
              <img src="../images/slide/slide-04/owner-organization-dashboard.png" alt="プロダクト管理画面">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分15秒（05:30〜06:45）</strong></p>
        <ul>
          <li>受付の裏側を支える10の業務ドメイン（注文・在庫引当・デモ決済・3言語対応など）</li>
          <li>管理画面紹介（オーナー／支店責任者／スタッフ受付画面）</li>
        </ul>
      `
    },
    {
      id: "slide-8",
      tag: "システムアーキテクチャ",
      headerBadge: "アーキテクチャ",
      title: "シンプルな顧客体験、堅牢なバックエンド設計",
      subtitle: "TypeScript Modular Monolith、PostgreSQLによる確実な状態管理、非同期Outbox配信",
      bodyHtml: `
        <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; width: 100%; align-items: stretch;">
          
          <!-- Left: Structure & Pipeline Cards -->
          <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px;">
            <!-- Tier 1: Client -->
            <div class="feature-card accent-left" style="padding: 14px 18px 14px 20px; gap: 4px; --card-accent: #38bdf8;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <strong style="color: var(--brand-ink); font-size: 14px;">📱 💻 クライアント層 (Client Tier)</strong>
                <span class="badge" style="font-size: 10px;">React SPA</span>
              </div>
              <p style="font-size: 12px; color: var(--ink-soft); line-height: 1.4;">LINE LIFF (モバイル) ＋ Web (デスクトップ)</p>
            </div>

            <!-- Connector 1 -->
            <div style="text-align: center; color: var(--brand-deep); font-size: 11px; font-family: var(--font-family-code); font-weight: 700;">
              ↓ HTTPS (REST APIs ＋ Server-Sent Events / SSE) ↓
            </div>

            <!-- Tier 2: Monolith API -->
            <div class="feature-card accent-left" style="padding: 14px 18px 14px 20px; gap: 4px; --card-accent: var(--line-green);">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <strong style="color: var(--brand-deep); font-size: 14px;">⚙️ バックエンドAPI (Express Monolith)</strong>
                <span class="badge badge-green" style="font-size: 10px;">Core Backend</span>
              </div>
              <p style="font-size: 12px; color: var(--ink-soft); line-height: 1.4;">ACIDトランザクション • 認可ガード • Durable Outbox生成</p>
            </div>

            <!-- Connector 2 -->
            <div style="text-align: center; color: var(--brand-deep); font-size: 11px; font-family: var(--font-family-code); font-weight: 700;">
              ↓ DBコミット＆Outbox書込 ｜ 非同期ディスパッチ ↓
            </div>

            <!-- Tier 3: Storage & Delivery -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="feature-card accent-left" style="padding: 12px 14px 12px 16px; gap: 4px; --card-accent: #6366f1;">
                <strong style="color: #3730a3; font-size: 13px;">🐘 PostgreSQL</strong>
                <p style="font-size: 11px; color: #4338ca; line-height: 1.35;">唯一の確定データ (Queues, Orders, Outbox)</p>
              </div>
              <div class="feature-card accent-left" style="padding: 12px 14px 12px 16px; gap: 4px; --card-accent: #10b981;">
                <strong style="color: #065f46; font-size: 13px;">⚡ LINEワーカー</strong>
                <p style="font-size: 11px; color: #047857; line-height: 1.35;">BullMQ ➔ LINE Messaging API</p>
              </div>
            </div>
          </div>

          <!-- Right: Architecture Geometric Shape Diagram & Principles -->
          <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px;">
            <!-- Shape Illustration Block -->
            <div class="architecture-diagram">
              <img src="../images/slide/05-arch-shapes.svg" alt="Web・LIFF、Express API、PostgreSQL、LINEワーカーの構成図">
            </div>

            <!-- Redis Coordination Card -->
            <div class="feature-card accent-left" style="padding: 10px 14px 10px 16px; gap: 2px; --card-accent: #ef4444;">
              <strong style="color: #b91c1c; font-size: 12.5px;">🔴 Redis 協調レイヤー</strong>
              <p style="font-size: 11px; color: var(--ink-soft); line-height: 1.35;">BullMQジョブキュー • SSE用Pub/Sub • 短期キャッシュ</p>
            </div>

            <!-- Principle 1 -->
            <div style="background: #eaf8ef; border: 1px solid #bbf7d0; border-radius: 10px; padding: 8px 12px;">
              <div style="font-size: 9px; font-weight: 800; color: #08713d; text-transform: uppercase;">Source of Truth</div>
              <div style="font-size: 12px; font-weight: 700; color: var(--brand-ink); margin-top: 1px;">PostgreSQL = 信頼できる唯一の情報源</div>
            </div>

            <!-- Principle 2 -->
            <div style="background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 10px; padding: 8px 12px;">
              <div style="font-size: 9px; font-weight: 800; color: #475569; text-transform: uppercase;">Coordination Layer</div>
              <div style="font-size: 12px; font-weight: 700; color: #1e293b; margin-top: 1px;">Redis / BullMQ / SSE = 協調・非同期配信</div>
            </div>
          </div>

        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分15秒（06:45〜08:00）</strong></p>
        <ul>
          <li>クライアント層（React：LINE LIFF ＋ 管理用Web）</li>
          <li>API・確定データ層（Express TypeScript ＋ PostgreSQL）</li>
          <li>非同期配信層（Redis ＋ BullMQ ＋ LINE通知ワーカー）</li>
        </ul>
      `
    },
    {
      id: "slide-9",
      tag: "コアエンジニアリング",
      headerBadge: "技術的挑戦",
      title: "注力した3つの技術課題",
      subtitle: "データ整合性、認可境界、高信頼な非同期配信",
      bodyHtml: `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; width: 100%; height: 100%;">
          
          <!-- Card 1: Transactional Correctness -->
          <div class="feature-card accent-top" style="--card-accent: var(--line-green); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge badge-green" style="font-size: 11px;">技術課題 01</span>
                <span style="font-size: 18px;">🔒</span>
              </div>
              <h3 style="font-size: 15px; color: var(--brand-ink); line-height: 1.35;">1. トランザクション整合性</h3>
              <div style="font-size: 12px; font-weight: 700; color: var(--brand-deep);">発券 ＋ 注文 ＋ 在庫引当 ＋ 決済連動</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                チケット発行・注文明細・在庫引当を単一のACIDトランザクション内で不可分に処理。行ロックで過剰引当を防止。
              </p>
            </div>
            
            <!-- Shape Illustration 1 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #e2eee7; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-transaction.svg" alt="トランザクション図" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(6, 199, 85, 0.08); border: 1px dashed rgba(6, 199, 85, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: var(--brand-ink); text-align: center;">
              ACIDトランザクション • 行ロック • 制約
            </div>
          </div>

          <!-- Card 2: Authorization Boundaries -->
          <div class="feature-card accent-top" style="--card-accent: #3B82F6; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge" style="background: #e0f2fe; color: #0369a1; border-color: rgba(3,105,161,0.2); font-size: 11px;">技術課題 02</span>
                <span style="font-size: 18px;">🛡️</span>
              </div>
              <h3 style="font-size: 15px; color: #1e3a8a; line-height: 1.35;">2. 認可境界とスコープ分離</h3>
              <div style="font-size: 12px; font-weight: 700; color: #1d4ed8;">事業者 (Org) ➔ 店舗 ➔ 担当キュー</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                ブラウザからのIDを過信せず、認証セッションとDBから権限スコープを再導出。スタッフは担当キューのみ操作。
              </p>
            </div>

            <!-- Shape Illustration 2 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #dbeafe; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-auth.svg" alt="認可境界図" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(59, 130, 246, 0.08); border: 1px dashed rgba(59, 130, 246, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: #1e40af; text-align: center;">
              ブラウザIDは選択肢、権限はサーバー判定
            </div>
          </div>

          <!-- Card 3: Reliable Async Delivery -->
          <div class="feature-card accent-top" style="--card-accent: #8B5CF6; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge" style="background: #f3e8ff; color: #6b21a8; border-color: rgba(107,33,168,0.2); font-size: 11px;">技術課題 03</span>
                <span style="font-size: 18px;">📬</span>
              </div>
              <h3 style="font-size: 15px; color: #4c1d95; line-height: 1.35;">3. 高信頼な非同期配信</h3>
              <div style="font-size: 12px; font-weight: 700; color: #6d28d9;">永続化Outbox ➔ BullMQ ➔ LINE API</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                業務確定と通知送信を分離。Outbox意図を永続化し、冪等キーを用いた指数バックオフ付きリトライにより安全に配信。
              </p>
            </div>

            <!-- Shape Illustration 3 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #ede9fe; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-outbox.svg" alt="非同期配信図" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(139, 92, 246, 0.08); border: 1px dashed rgba(139, 92, 246, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: #5b21b6; text-align: center;">
              業務確定後の安全なリトライ＆重複防止
            </div>
          </div>

        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分45秒（08:00〜09:45）</strong></p>
        <ul>
          <li>トランザクション整合性（発券・注文・在庫引当のACID保証）</li>
          <li>認可境界とスコープ分離（サーバー側での権限検証）</li>
          <li>高信頼な非同期配信（永続化Outbox ＋ リトライ制御）</li>
        </ul>
      `
    },
    {
      id: "slide-10",
      tag: "障害耐性と信頼性",
      headerBadge: "障害耐性",
      title: "ハッピーパスだけでは終わらせない設計",
      subtitle: "障害発生時にも業務状態を守り、安全に機能縮退（Graceful Degradation）する仕組み",
      bodyHtml: `
        <div class="content-text" style="gap: 12px;">
          <!-- Core Statement Highlight -->
          <div style="background: linear-gradient(135deg, #0b4b2d, #08713d); color: #ffffff; border-radius: 12px; padding: 12px 18px; box-shadow: var(--shadow-sm); font-size: 14px; font-weight: 750;">
            “障害時は機能縮退にとどめ、業務データを絶対に破壊しない”
          </div>

          <!-- 6 Spacious Bullet Cards Grid (2 columns x 3 rows) -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🐘 PostgreSQL (ACID保証)</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">業務状態の唯一の確定元として厳格保護</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">⚡ SSE リアルタイム無効化</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">更新トリガー通知 ＋ REST最新取得</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🔄 REST自動フォールバック</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">SSE切断時は短周期ポーリングへ自動移行</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">📬 LINE通信障害の隔離</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">外部APIエラーで店頭の受付・発券を止めない設計</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🔒 サーバー決済検証</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">クライアント単独の決済完了宣言不許可</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🧪 自動検証＆リハーサル</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">CI / E2E / マイグレーション / 復旧検証</p>
            </div>
          </div>
        </div>
        <div class="media-container" style="flex-direction: column; align-items: center;">
          <div class="browser-frame">
            <div class="browser-content">
              <img src="../images/slide/07-reliability-monitoring.png" alt="スタッフ受付ワークスペース">
            </div>
          </div>
          <div style="margin-top: 8px; font-size: 11px; color: var(--text-muted); text-align: center;">
            ※ リアルタイム更新・自動ポーリング復旧・障害分離の運用画面
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分15秒（09:45〜11:00）</strong></p>
        <ul>
          <li>障害時は機能縮退にとどめ、業務データを保護</li>
          <li>SSE切断時のREST自動ポーリング＆LINE通信障害の隔離</li>
          <li>サーバー側決済検証とCI／E2E／復旧検証体制</li>
        </ul>
      `
    },
    {
      id: "slide-11",
      tag: "ライブデモ",
      headerBadge: "ライブデモ",
      title: "SCAN TO JOIN",
      subtitle: "スマホのカメラまたはLINEでQRコードを読み取り、実際の順番待ちに参加してください",
      bodyHtml: `
        <!-- Giant Clean QR Card (Left Side) -->
        <div class="interactive-trigger" id="qr-card-trigger" title="クリックでQRコードを最大化表示" style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: #ffffff; border: 2px solid var(--line-green); border-radius: 22px; padding: 18px 24px; width: fit-content; margin: 0 auto; box-shadow: var(--shadow-md); cursor: pointer;">
          <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 16px; margin-bottom: 10px;">
            <span style="font-weight: 800; font-size: 13px; color: #08713d; text-transform: uppercase; letter-spacing: 0.04em;">📍 東京本店 (うどん慎)</span>
            <span class="badge badge-green" style="font-size: 10px;">🔍 拡大表示</span>
          </div>
          
          <!-- Crisp High-Contrast Vector QR SVG -->
          <div style="background: #FFFFFF; padding: 16px; border-radius: 16px; width: 312px; height: 312px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 0 1px #e2e8f0;">
            <img src="../images/slide/live-demo-qr.svg" alt="Live Demo QR Code" style="width: 100%; height: 100%; object-fit: contain;">
          </div>
        </div>

        <!-- 5 Steps & Live Instructions (Right Side) -->
        <div class="content-text" style="gap: 12px;">
          <div class="feature-card accent-left" style="--card-accent: var(--line-green); padding: 16px 20px 16px 22px; gap: 8px;">
            <div style="font-weight: 800; font-size: 13px; color: var(--brand-ink); text-transform: uppercase; letter-spacing: 0.04em;">
              5ステップ体験フロー
            </div>
            <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--ink-soft); line-height: 1.4;">
              <li><strong>QRスキャン:</strong> スマホカメラまたはLINEのQRリーダーで読取</li>
              <li><strong>LINEで開く:</strong> LIFFアプリを開き、LINEログイン</li>
              <li><strong>受付番号選択:</strong> 受付（窓口）および体験用メニューを選択</li>
              <li><strong>受付確定:</strong> 受付を確定し、デジタルチケットを発行</li>
              <li><strong>呼出通知待機:</strong> LINEで呼出メッセージを受信</li>
            </ol>
          </div>

          <!-- Flow badge -->
          <div style="background: #0b4b2d; color: #86efac; border-radius: 10px; padding: 8px 12px; font-size: 11px; font-weight: 700; text-align: center; font-family: var(--font-family-code);">
            QR → LIFF → 受付 → 呼出 → LINE通知
          </div>

          <!-- Real money disclaimer -->
          <div style="background: #fef2f2; border: 1px solid #fca5a5; border-radius: 10px; padding: 7px 12px; font-size: 11px; color: #991b1b; text-align: center; font-weight: 600;">
            💡 本デモでは実際の金銭請求は一切発生しません。
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：4分00秒（11:00〜15:00）</strong></p>
        <ul>
          <li>参加者によるQRスキャン・LIFF受付の体験</li>
          <li>スタッフ画面での呼出・対応・完了とLINE通知の実演</li>
          <li>山田さん・大村さんへの謝辞、振り返りと結び</li>
        </ul>
      `
    }
  ]
};
