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
    title: "📱 LINE LIFF 操作フロー (1〜4画面)",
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
        <p><strong>⏱ 所要時間：1分30秒（00:00〜01:30）｜ 全体構成：スライド＋デモ 計15分</strong></p>
        <ul>
          <li><strong>挨拶・自己紹介（0:30）：</strong>ギアの自己紹介と本日の発表への感謝。</li>
          <li><strong>システム概要（0:45）：</strong>LINE Smart Queue Assistant の目的（「待ち時間を、あなたの時間へ。」）、LINE LIFF連携によりアプリ不要・QRスキャンで即受付できる点を紹介。</li>
          <li><strong>案内（0:15）：</strong>Webサイトリンクの共有と、次の「開発背景」への導入。</li>
        </ul>
      `
    },
    {
      id: "slide-2",
      tag: "課題と背景",
      headerBadge: "現状の課題",
      title: "LINE Smart Queue Assistant",
      subtitle: "受付付近での待機から、LINEによるデジタル順番待ち体験へ",
      bodyHtml: `
        <div class="content-text" style="gap: 14px;">
          <div class="feature-card accent-left" style="--card-accent: #EF4444; padding: 14px 18px 14px 20px;">
            <h3 style="color: #DC2626; font-size: 15px; margin-bottom: 2px;">🚶‍♂️ 受付付近での拘束</h3>
            <p style="font-size: 13px; color: var(--ink-soft); line-height: 1.45;">発券後に待合エリア待機を余儀なくされ、自由な行動や買い回りが制限される。</p>
          </div>
          <div class="feature-card accent-left" style="--card-accent: #F59E0B; padding: 14px 18px 14px 20px;">
            <h3 style="color: #D97706; font-size: 15px; margin-bottom: 2px;">⏳ 待ち時間・順序の不透明さ</h3>
            <p style="font-size: 13px; color: var(--ink-soft); line-height: 1.45;">目安待ち時間（ETA）や前方人数の情報がなく、呼出し時期が読めない不安。</p>
          </div>
          <div class="feature-card accent-left" style="--card-accent: #3B82F6; padding: 14px 18px 14px 20px;">
            <h3 style="color: #2563EB; font-size: 15px; margin-bottom: 2px;">店舗が顧客を失うリスクが高まる</h3>
            <p style="font-size: 13px; color: var(--ink-soft); line-height: 1.45;">待ちくたびれたお客様が、順番が来る前に帰ってしまう。</p>
          </div>
          <div style="background: linear-gradient(135deg, rgb(233 250 240 / 0.95), rgb(255 255 255 / 0.8)); border: 1.5px solid var(--line-green); border-radius: 14px; padding: 12px 18px; text-align: center; font-weight: 700; font-size: 15px; color: var(--brand-deep); box-shadow: var(--shadow-sm);">
            “お客様が知りたいのは「順番」ではなく「いつ戻ればいいか」”
          </div>
        </div>
        <div class="media-container">
          <div class="browser-frame interactive-trigger" id="problem-gallery-trigger" title="クリックで3枚の現場写真を拡大表示">
            <div class="browser-content photo-cover">
              <img src="../images/slide/slide-02/waiting.jpg" alt="店舗での順番待ち課題">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：1分30秒（01:30〜03:00）</strong></p>
        <ul>
          <li><strong>現場の実例（0:30）：</strong>東京「うどん慎」の写真を示し、悪天候でも店頭に行列ができる現状を説明。</li>
          <li><strong>調査データ（0:30）：</strong>ぐるなび調査（全国1,291人）：通常時でも82.1%が「30分超は待てない」、気温30℃以上では50%が「行列店に行かない」と回答。</li>
          <li><strong>課題と着眼点（0:30）：</strong>拘束感・待ち時間の不透明さによる途中離脱（機会損失）を挙げ、「いつ戻ればいいか」をスマホで通知する設計方針を提示。</li>
        </ul>
      `
    },
    {
      id: "slide-3",
      tag: "カスタマージャーニー",
      headerBadge: "エンドツーエンドフロー",
      title: "極めて短い顧客ジャーニー",
      subtitle: "無駄を排したLINE-first受付と現場オペレーションの直結",
      bodyHtml: `
        <div class="content-text" style="gap: 14px;">
          <!-- Main visual flow banner (compact single line) -->
          <div style="display: flex; align-items: center; justify-content: space-between; background: #0b4b2d; color: white; padding: 9px 14px; border-radius: 12px; font-weight: 700; font-size: 11px; white-space: nowrap; letter-spacing: 0.01em;">
            <span>📱 QR</span>
            <span style="color: #4ade80;">→</span>
            <span>💬 LINE/LIFF</span>
            <span style="color: #4ade80;">→</span>
            <span>📋 受付番号選択</span>
            <span style="color: #4ade80;">→</span>
            <span>🛍️ 注文</span>
            <span style="color: #4ade80;">→</span>
            <span>🎟️ チケット</span>
            <span style="color: #4ade80;">→</span>
            <span>🔔 LINE通知</span>
          </div>

          <!-- 2 Swimlanes -->
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <!-- Lane 1: Customer -->
            <div class="feature-card accent-left" style="--card-accent: var(--line-green); padding: 12px 16px 12px 18px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="badge badge-green" style="font-size: 11px;">顧客レーン (Customer)</span>
                <strong style="color: var(--brand-ink); font-size: 14px;">LINE上の顧客体験</strong>
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">1. QR・商品選択</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">支店QR・商品選択</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">2. 受付・予約確定</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">発券・注文確定</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">3. LINE呼出通知</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Pushメッセージ</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">4. 注文完了</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">サービス完了</div>
                </div>
              </div>
            </div>

            <!-- Lane 2: Staff -->
            <div class="feature-card accent-left" style="--card-accent: #3B82F6; padding: 12px 16px 12px 18px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="badge" style="background: #e0f2fe; color: #0369a1; border-color: rgba(3,105,161,0.2); font-size: 11px;">店舗レーン (Staff)</span>
                <strong style="color: #0369a1; font-size: 14px;">現場スタッフの受付管理</strong>
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">1. 行列確認</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">一覧表示</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">2. 呼出</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Push通知送信</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">3. 対応中</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">接客・決済</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">4. 完了</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">処理完了</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="phone-mockup interactive-trigger" id="journey-phone-trigger" title="クリックで拡大表示">
            <div class="phone-header-notch"></div>
            <div class="phone-screen">
              <img src="../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" alt="LINE上でのQR読取・商品選択画面">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ 所要時間：2分00秒（03:00〜05:00）</strong></p>
        <ul>
          <li><strong>全体フロー説明（0:30）：</strong>顧客レーンと店舗スタッフレーンが直結するエンドツーエンドの流れを紹介。</li>
          <li><strong>LIFF 4画面実演解説（1:30）：</strong>右側のスマホ画面を拡大表示し、うどん屋を例に4ステップを順に説明：①QR読取・商品選択 → ②受付確定・チケット＆ETA表示 → ③LINE呼出通知の受信 → ④対応完了・注文内容確認。</li>
        </ul>
      `
    },
    {
      id: "slide-4",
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
        <p><strong>⏱ 所要時間：1分30秒（05:00〜06:30）</strong></p>
        <ul>
          <li><strong>バックエンド10ドメイン（0:45）：</strong>単なる発券だけでなく、マルチテナント分離、注文連携、在庫引当、デモ決済、3言語（日/越/英）対応などを網羅している点を説明。</li>
          <li><strong>管理・運用画面（0:45）：</strong>右側のギャラリーを切り替えながら紹介：オーナー管理（実績・メニュー設定）→ 支店責任者（状況確認・QR管理）→ スタッフ受付画面（注文・状態確認）。</li>
        </ul>
      `
    },
    {
      id: "slide-5",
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
        <p><strong>⏱ 所要時間：1分30秒（06:30〜08:00）</strong></p>
        <ul>
          <li><strong>クライアント層（0:25）：</strong>React SPA（顧客はLINE LIFF、スタッフ・管理者はWebブラウザ）。</li>
          <li><strong>API・確定データ層（0:35）：</strong>Express（TypeScript Modular Monolith）＋ REST/SSE通信。PostgreSQLを「唯一の信頼できる情報源（Source of Truth）」として採用。</li>
          <li><strong>協調・非同期配信層（0:30）：</strong>Redis（Pub/Sub・キャッシュ）とBullMQにより、LINE通知処理を別ワーカーへ非同期委譲し、店頭処理をブロックしない構成を説明。</li>
        </ul>
      `
    },
    {
      id: "slide-6",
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
        <p><strong>⏱ 所要時間：2分00秒（08:00〜10:00）</strong></p>
        <ul>
          <li><strong>① トランザクション整合性（0:40）：</strong>発券・注文・在庫引当を単一ACIDトランザクション＋行ロックで処理し、最後の1食の二重注文を防止。</li>
          <li><strong>② 認可境界とスコープ分離（0:40）：</strong>ブラウザ送信IDを信用せずサーバー側でOrg→店舗→担当キュー権限を再検証。</li>
          <li><strong>③ 高信頼な非同期配信（0:40）：</strong>永続化Outbox＋BullMQ＋冪等キーによる指数バックオフリトライで通知漏れ・重複を防止。</li>
        </ul>
      `
    },
    {
      id: "slide-7",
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
        <p><strong>⏱ 所要時間：1分00秒（10:00〜11:00）</strong></p>
        <ul>
          <li><strong>基本方針（0:15）：</strong>「障害時は機能縮退（Graceful Degradation）にとどめ、業務データを絶対に壊さない」。</li>
          <li><strong>通信・外部API障害対策（0:25）：</strong>SSE切断時はREST短周期ポーリングへ自動切替。LINE API障害時も店頭の受付・発券を止めない隔離設計。</li>
          <li><strong>決済安全性と検証体制（0:20）：</strong>サーバー側での決済検証、およびCI/E2E/復旧リハーサル体制を紹介し、次スライドの実演へ移行。</li>
        </ul>
      `
    },
    {
      id: "slide-8",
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
          <div style="background: #ffffff; padding: 6px; border-radius: 14px; width: 300px; height: 300px; display: flex; align-items: center; justify-content: center;">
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
        <p><strong>⏱ 所要時間：4分00秒（11:00〜15:00）｜ ライブデモ＋まとめ</strong></p>
        <ul>
          <li><strong>① QRスキャン＆受付体験（1:30）：</strong>QRコードを拡大表示し、参加者にスマホ／LINEで読取・窓口とメニュー選択・発券まで体験してもらう（デモ決済のため課金なし、チケット画面を開いたまま待機）。</li>
          <li><strong>② スタッフ画面での実演（1:45）：</strong>スタッフ用タブに切り替え、受付番号・注文表示を確認。「対応開始」→ デモ決済確認 →「完了」まで操作し、参加者のLINEに呼出通知が届いたか確認。</li>
          <li><strong>③ 謝辞・振り返り・結び（0:45）：</strong>山田さん・大村さんへの感謝、顧客・スタッフ双方の視点で設計する学び、および閉会の挨拶。</li>
        </ul>
      `
    }
  ]
};
