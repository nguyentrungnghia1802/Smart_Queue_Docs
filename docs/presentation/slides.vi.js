/* LINE Smart Queue Assistant — Presentation Configuration (Tiếng Việt) */

window.PRESENTATION_CONFIG_VI = {
  meta: {
    lang: "vi",
    title: "LINE Smart Queue Assistant — Bài Thuyết Trình",
    controls: {
      dashboardBtn: "🏠 Dashboard",
      prevBtnTitle: "Slide trước (←)",
      nextBtnTitle: "Slide tiếp (→)",
      notesBtnTitle: "Mở Speaker Notes (P)",
      fullscreenBtnTitle: "Toàn màn hình (F)",
      switchLangBtn: "🇯🇵 JP",
      switchLangTarget: "ja",
      switchLangTitle: "Chuyển sang Tiếng Nhật"
    },
    notesDrawerTitle: "Speaker Notes",
    notesEmpty: "Slide này chưa có speaker notes.",
    footprintsLabel: "Số trang slide"
  },
  journeyModal: {
    title: "📱 Luồng trải nghiệm LINE LIFF (1 - 4 bước)",
    closeBtn: "✕ Đóng (Esc)",
    steps: [
      { title: "Bước 1: Quét QR chọn sản phẩm", img: "../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" },
      { title: "Bước 2: Xác nhận đặt chỗ", img: "../images/slide/slide-03/Xac-Nhan-Dat-Cho.png" },
      { title: "Bước 3: Nhận thông báo qua LINE", img: "../images/slide/slide-03/Nhan-thong-bao-tren-line.png" },
      { title: "Bước 4: Hoàn thành đơn hàng", img: "../images/slide/slide-03/Hoan-thanh.png" }
    ]
  },
  problemGallery: {
    title: "🚶‍♂️ Bộ ảnh thực tế: Bối cảnh & Nỗi đau khi chờ đợi",
    closeBtn: "✕ Đóng (Esc)",
    images: [
      { title: "1. Bị giữ chân tại sảnh chờ (Chờ đợi thụ động)", img: "../images/slide/slide-02/waiting.jpg" },
      { title: "2. Không rõ thời gian chờ & tiến độ (Ùn ứ, bất an)", img: "../images/slide/slide-02/waiting-2.jpg" },
      { title: "3. Khó khăn khi gọi số & quản lý hàng dài (Áp lực vận hành)", img: "../images/slide/slide-02/waiting-3.jpg" }
    ]
  },
  scopeGallery: {
    title: "🖥️ Bộ ảnh giao diện & Quản trị hệ thống",
    closeBtn: "✕ Đóng (Esc)",
    images: [
      { title: "1. Trang chủ hệ thống (Landing Page)", img: "../images/slide/01-landing-page.png" },
      { title: "2. Danh mục sản phẩm & Dịch vụ (Owner Catalog)", img: "../images/slide/slide-04/13-owner-product-catalog.png" },
      { title: "3. Quản lý Chi nhánh & Hàng đợi (Branch Manager)", img: "../images/slide/slide-04/19-branch-manager-dashboard.png" },
      { title: "4. Quản lý Tồn kho & Đặt trước (Stock Management)", img: "../images/slide/slide-04/QR-Code.png" },
      { title: "5. Không gian làm việc của nhân viên (Staff Workspace)", img: "../images/slide/slide-04/40-staff-workspace-desktop.png" }
    ]
  },
  slides: [
    {
      id: "slide-1",
      tag: "Trang bìa",
      headerBadge: "LINE Ecosystem",
      title: "LINE Smart Queue Assistant",
      subtitle: "Trải nghiệm xếp hàng thông minh & số hóa vận hành dịch vụ qua LINE",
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
              “Biến thời gian chờ thành thời gian của bạn.”
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: var(--line-green);">
              <div style="font-size: 16px;">📱</div>
              <h3 style="font-size: 13px; color: var(--brand-ink);">LINE-First Flow</h3>
              <p style="font-size: 11.5px; line-height: 1.4; color: var(--text-muted);">Quét QR mở ngay LIFF, không cần cài đặt thêm ứng dụng ngoài.</p>
            </div>
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: #3B82F6;">
              <div style="font-size: 16px;">🐘</div>
              <h3 style="font-size: 13px; color: #1e3a8a;">PostgreSQL ACID</h3>
              <p style="font-size: 11.5px; line-height: 1.4; color: var(--text-muted);">Authoritative state, Durable Outbox &amp; chống overbooking.</p>
            </div>
            <div class="feature-card accent-top" style="padding: 14px; gap: 4px; --card-accent: #8B5CF6;">
              <div style="font-size: 16px;">🔔</div>
              <h3 style="font-size: 13px; color: #4c1d95;">Reliable Delivery</h3>
              <p style="font-size: 11.5px; line-height: 1.4; color: var(--text-muted);">Thông báo gọi số, phục vụ &amp; hoàn tất tự động qua Messaging API.</p>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="browser-frame">
            <div class="browser-content">
              <img src="../images/slide/01-landing-page.png" alt="Trang chủ hệ thống">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 00 giây (00:00–01:00)</strong></p>
        <ul>
          <li>Chào hỏi và giới thiệu bản thân</li>
          <li>Tổng quan LINE Smart Queue Assistant &amp; thông điệp sản phẩm</li>
          <li>Chia sẻ link website</li>
        </ul>
      `
    },
    {
      id: "slide-2",
      tag: "Đối tượng &amp; Vấn đề",
      headerBadge: "TARGET &amp; PAIN POINTS",
      title: "Bài toán xếp hàng chung của dịch vụ “Walk-in trong ngày”",
      subtitle: "Áp dụng cho mọi dịch vụ khách đến lấy số xử lý linh hoạt trong ngày thay vì đặt lịch trước (B2B2C)",
      bodyHtml: `
        <div class="content-text" style="gap: 8px;">
          <!-- Tier 1: 4 Target Sectors -->
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
            <div style="background: #eaf8ef; border: 1px solid #bbf0d0; border-radius: 10px; padding: 7px 6px; text-align: center;">
              <div style="font-size: 15px;">🏥</div>
              <div style="font-size: 11px; font-weight: 800; color: var(--brand-ink); margin-top: 2px;">Y tế · Phòng khám</div>
            </div>
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 7px 6px; text-align: center;">
              <div style="font-size: 15px;">🏛️</div>
              <div style="font-size: 11px; font-weight: 800; color: #1e3a8a; margin-top: 2px;">Hành chính · Ngân hàng</div>
            </div>
            <div style="background: #f3e8ff; border: 1px solid #e9d5ff; border-radius: 10px; padding: 7px 6px; text-align: center;">
              <div style="font-size: 15px;">✂️</div>
              <div style="font-size: 11px; font-weight: 800; color: #581c87; margin-top: 2px;">Salon · Bán lẻ</div>
            </div>
            <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 10px; padding: 7px 6px; text-align: center;">
              <div style="font-size: 15px;">🍜</div>
              <div style="font-size: 11px; font-weight: 800; color: #92400e; margin-top: 2px;">Nhà hàng · Café</div>
            </div>
          </div>

          <!-- Connector Arrow -->
          <div style="text-align: center; font-size: 10.5px; font-weight: 800; color: var(--brand-deep); letter-spacing: 0.02em;">
            ↓ Nỗi đau tại điểm chờ của 2 nhóm đối tượng (Mô hình B2B2C) ↓
          </div>

          <!-- Tier 2: B2B vs End-User Pain Points -->
          <div class="feature-card accent-left" style="--card-accent: #EF4444; padding: 11px 16px 11px 18px; gap: 5px;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <h3 style="color: #DC2626; font-size: 13.5px;">🏢 Cơ sở vận hành: Bệnh viện, Quầy công, Cửa hàng (B2B)</h3>
              <span class="badge" style="background: #fef2f2; color: #b91c1c; border-color: #fecaca; font-size: 10px;">Bên mua dịch vụ</span>
            </div>
            <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: var(--ink-soft); line-height: 1.45; display: flex; flex-direction: column; gap: 2px;">
              <li>Tốn <strong>chi phí &amp; nhân sự</strong> điều phối hàng dài, gọi số thủ công</li>
              <li>Ùn ứ sảnh chờ / vỉa hè, khách nản bỏ về (<strong>mất doanh thu</strong>)</li>
              <li><strong>Thiếu dữ liệu thực tế</strong> về thời gian chờ và tỷ lệ bỏ lượt</li>
            </ul>
          </div>

          <div class="feature-card accent-left" style="--card-accent: #F59E0B; padding: 11px 16px 11px 18px; gap: 5px;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <h3 style="color: #D97706; font-size: 13.5px;">🧳 Người dùng cuối: Khách hàng &amp; Du khách (End-User)</h3>
              <span class="badge" style="background: #fffbeb; color: #b45309; border-color: #fde68a; font-size: 10px;">Hưởng lợi miễn phí</span>
            </div>
            <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: var(--ink-soft); line-height: 1.45; display: flex; flex-direction: column; gap: 2px;">
              <li>Không biết ETA, bị <strong>chôn chân tại chỗ</strong> không dám rời đi</li>
              <li>Du khách / người bận rộn <strong>lãng phí quỹ thời gian</strong> ít ỏi</li>
              <li><strong>Rào cản ngôn ngữ</strong> khi đọc phiếu giấy hoặc nghe gọi tên</li>
            </ul>
          </div>
        </div>

        <!-- Right: 2x2 Real Japanese Multi-Sector Photos -->
        <div class="media-container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-content: center;">
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 4px;">
            <img src="../images/slide/slide-02-context/waiting-hospital-jp.jpg" alt="Sảnh chờ bệnh viện tại Nhật" style="width: 100%; height: 146px; object-fit: cover; border-radius: 10px;">
            <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Y tế · Phòng khám: Ngồi chờ tại sảnh</div>
          </div>
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 4px;">
            <img src="../images/slide/slide-02-context/waiting-counter-jp.jpg" alt="Quầy chờ hành chính công tại Nhật" style="width: 100%; height: 146px; object-fit: cover; border-radius: 10px;">
            <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Hành chính · Ngân hàng: Chờ lấy số quầy</div>
          </div>
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 4px;">
            <img src="../images/slide/slide-02-context/queue-salon-qb.jpg" alt="Khách ngồi chờ cắt tóc tại Nhật" style="width: 100%; height: 146px; object-fit: cover; border-radius: 10px;">
            <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Salon · Dịch vụ: Ngồi chờ cố định tại tiệm</div>
          </div>
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 4px;">
            <img src="../images/slide/slide-02-context/queue-ginza-staff.jpg" alt="Xếp hàng dài và nhân sự điều phối tại Tokyo" style="width: 100%; height: 146px; object-fit: cover; border-radius: 10px;">
            <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Bán lẻ · Tokyo: Nhân sự đứng điều phối</div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 30 giây (01:00–02:30)</strong></p>
        <ul>
          <li>Áp dụng đa ngành Walk-in trong ngày: Y tế, Hành chính, Ngân hàng, Salon, Nhà hàng (B2B2C)</li>
          <li>Vấn đề của Cơ sở (chi phí điều phối, mất khách, thiếu dữ liệu) &amp; Khách/Du khách (chôn chân, tốn thời gian)</li>
        </ul>
      `
    },
    {
      id: "slide-3",
      tag: "Giải pháp &amp; Lợi ích",
      headerBadge: "SOLUTION &amp; BENEFITS",
      title: "1 mã QR giải phóng thời gian chờ — Lợi ích cho cả 2 phía",
      subtitle: "Mở LINE LIFF không cần cài app, hiển thị ETA và điều phối quầy giúp tối ưu cho cả cơ sở và khách hàng",
      bodyHtml: `
        <!-- Top: Concise 3-Step Bridge Diagram -->
        <div style="display: grid; grid-template-columns: 1fr auto 1.15fr auto 1.35fr; align-items: center; gap: 10px; background: #f3faf6; border: 1.5px solid #c2eed3; border-radius: 16px; padding: 12px 16px;">
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 12px; padding: 9px 12px; text-align: center;">
            <div style="font-size: 16px;">📷</div>
            <div style="font-size: 12.5px; font-weight: 800; color: var(--brand-ink); margin-top: 2px;">1 Mã QR tại quầy</div>
            <div style="font-size: 10.5px; color: var(--text-muted);">Cố định cho chi nhánh</div>
          </div>
          <div style="color: var(--line-green); font-size: 18px; font-weight: 800;">➔</div>
          <div style="background: #fff; border: 1px solid #dce8df; border-radius: 12px; padding: 9px 12px; text-align: center;">
            <div style="font-size: 16px;">💬</div>
            <div style="font-size: 12.5px; font-weight: 800; color: var(--brand-ink); margin-top: 2px;">Mở LINE LIFF</div>
            <div style="font-size: 10.5px; color: var(--text-muted);">0 cài app · Đa ngôn ngữ JA/VI/EN</div>
          </div>
          <div style="color: var(--line-green); font-size: 18px; font-weight: 800;">➔</div>
          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 9px 12px; text-align: center;">
            <div style="font-size: 16px;">🎟️ 🖥️</div>
            <div style="font-size: 12.5px; font-weight: 800; color: #1e3a8a; margin-top: 2px;">Vé + ETA + Nhắc LINE &amp; Điều phối</div>
            <div style="font-size: 10.5px; color: #2563eb;">Thông báo tự động kết nối Staff Workspace</div>
          </div>
        </div>

        <!-- Bottom: 2 Symmetric Benefit Branches + After Photos -->
        <div style="display: grid; grid-template-columns: 1fr 1fr 0.95fr; gap: 14px; align-items: stretch;">
          <!-- Business Benefits -->
          <div class="feature-card accent-top" style="--card-accent: #3B82F6; padding: 16px 18px; justify-content: space-between; gap: 10px;">
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge" style="background: #e0f2fe; color: #0369a1; border-color: #bae6fd;">Lợi ích Cơ sở (B2B)</span>
                <span style="font-size: 16px;">🏢</span>
              </div>
              <h3 style="font-size: 15px; color: #1e3a8a;">Cơ sở vận hành nhận được</h3>
              <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: var(--ink-soft); line-height: 1.55; display: flex; flex-direction: column; gap: 7px;">
                <li><strong>Giảm chi phí nhân sự:</strong> Tự động hóa khâu phát số &amp; gọi lượt</li>
                <li><strong>Giảm tỷ lệ bỏ về:</strong> Giữ khách từ xa, giải tỏa ùn ứ sảnh chờ</li>
                <li><strong>Vận hành bằng dữ liệu:</strong> Điều phối đa quầy &amp; có số liệu thực tế</li>
              </ul>
            </div>
            <div style="background: #eff6ff; border-radius: 8px; padding: 7px 10px; font-size: 11.5px; font-weight: 700; color: #1d4ed8; text-align: center;">
              Tiết kiệm nhân sự &amp; Giữ chân khách hàng
            </div>
          </div>

          <!-- Customer / Tourist Benefits -->
          <div class="feature-card accent-top" style="--card-accent: var(--line-green); padding: 16px 18px; justify-content: space-between; gap: 10px;">
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge badge-green">Lợi ích Khách hàng (End-User)</span>
                <span style="font-size: 16px;">🧳</span>
              </div>
              <h3 style="font-size: 15px; color: var(--brand-ink);">Khách hàng &amp; Du khách nhận được</h3>
              <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: var(--ink-soft); line-height: 1.55; display: flex; flex-direction: column; gap: 7px;">
                <li><strong>Tự do thời gian chờ:</strong> Thoải mái tham quan, mua sắm, ngồi café</li>
                <li><strong>Minh bạch ETA · Không lỡ lượt:</strong> Xem số chờ trực tiếp &amp; nhận tin LINE</li>
                <li><strong>Không rào cản:</strong> Dùng ngay LINE quen thuộc (3 ngôn ngữ)</li>
              </ul>
            </div>
            <div style="background: #eaf8ef; border-radius: 8px; padding: 7px 10px; font-size: 11.5px; font-weight: 700; color: var(--brand-deep); text-align: center;">
              Chủ động thời gian · Trải nghiệm trọn vẹn
            </div>
          </div>

          <!-- Real Japanese Photos: After adopting Smart Queue -->
          <div class="media-container" style="flex-direction: column; gap: 10px; height: auto; justify-content: space-between;">
            <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); width: 100%; display: flex; flex-direction: column; gap: 5px;">
              <img src="../images/slide/slide-02-context/benefit-tourist-kyoto.jpg" alt="Du khách tham quan tại Kyoto" style="width: 100%; height: 148px; object-fit: cover; border-radius: 10px;">
              <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Sau khi dùng: Tự do tham quan lúc chờ (Kyoto)</div>
            </div>
            <div style="background: #fff; border: 1px solid #dce8df; border-radius: 14px; padding: 6px; box-shadow: var(--shadow-sm); width: 100%; display: flex; flex-direction: column; gap: 5px;">
              <img src="../images/slide/slide-02-context/benefit-cafe-tokyo.jpg" alt="Khách thư giãn ở quán café Tokyo" style="width: 100%; height: 148px; object-fit: cover; border-radius: 10px;">
              <div style="font-size: 10.5px; font-weight: 700; color: var(--brand-ink); text-align: center;">Sau khi dùng: Ngồi café chờ tin nhắn LINE (Tokyo)</div>
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 30 giây (02:30–04:00)</strong></p>
        <ul>
          <li>Cơ chế giải pháp: 1 QR → LINE LIFF → Vé + ETA + Nhắc LINE &amp; Điều phối</li>
          <li>Lợi ích 1-đối-1 cho Cơ sở (giảm chi phí, giữ khách, dữ liệu) &amp; Khách/Du khách (tự do di chuyển)</li>
        </ul>
      `
    },
    {
      id: "slide-4",
      tag: "Hành trình khách hàng · Demo Scenario",
      headerBadge: "END-TO-END FLOW",
      title: "Hành trình tinh gọn từ quét QR đến hoàn tất",
      subtitle: "Minh họa luồng vận hành thực tế qua kịch bản quán Udon Shin — áp dụng tương tự cho phòng khám, salon, quầy dịch vụ",
      bodyHtml: `
        <div class="content-text" style="gap: 14px;">
          <!-- Main visual flow banner (compact single line) -->
          <div style="display: flex; align-items: center; justify-content: space-between; background: #0b4b2d; color: white; padding: 9px 14px; border-radius: 12px; font-weight: 700; font-size: 11px; white-space: nowrap; letter-spacing: 0.01em;">
            <span>📱 QR</span>
            <span style="color: #4ade80;">→</span>
            <span>💬 LINE/LIFF</span>
            <span style="color: #4ade80;">→</span>
            <span>📋 Chọn Queue</span>
            <span style="color: #4ade80;">→</span>
            <span>🛍️ Order</span>
            <span style="color: #4ade80;">→</span>
            <span>🎟️ Ticket</span>
            <span style="color: #4ade80;">→</span>
            <span>🔔 LINE Notify</span>
          </div>

          <!-- 2 Swimlanes -->
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <!-- Lane 1: Customer -->
            <div class="feature-card accent-left" style="--card-accent: var(--line-green); padding: 12px 16px 12px 18px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="badge badge-green" style="font-size: 11px;">Customer Lane</span>
                <strong style="color: var(--brand-ink); font-size: 14px;">Trải nghiệm khách hàng trên LINE</strong>
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">1. Quét QR & Chọn món</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Menu / Dịch vụ</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">2. Xác nhận đặt chỗ</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Cấp Ticket điện tử</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">3. Nhận tin qua LINE</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Tin nhắn gọi số</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(6,199,85,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: var(--brand-deep);">4. Hoàn thành</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Hoàn tất đơn hàng</div>
                </div>
              </div>
            </div>

            <!-- Lane 2: Staff -->
            <div class="feature-card accent-left" style="--card-accent: #3B82F6; padding: 12px 16px 12px 18px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                <span class="badge" style="background: #e0f2fe; color: #0369a1; border-color: rgba(3,105,161,0.2); font-size: 11px;">Staff Lane</span>
                <strong style="color: #0369a1; font-size: 14px;">Vận hành quầy tại Staff Workspace</strong>
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">1. See Queue</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Xem danh sách</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">2. Call</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Gọi khách (Push)</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">3. Serve</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Đang phục vụ</div>
                </div>
                <div style="background: rgba(255,255,255,0.7); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid rgba(59,130,246,0.15);">
                  <div style="font-weight: 800; font-size: 13px; color: #1d4ed8;">4. Complete</div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Hoàn tất lượt</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="phone-mockup interactive-trigger" id="journey-phone-trigger" title="Bấm để phóng to luồng ảnh">
            <div class="phone-header-notch"></div>
            <div class="phone-screen">
              <img src="../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" alt="Màn hình quét QR chọn sản phẩm trên LINE">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 30 giây (04:00–05:30)</strong></p>
        <ul>
          <li>Luồng End-to-End kết nối khách hàng và nhân viên quầy</li>
          <li>Minh họa 4 màn hình LIFF qua kịch bản đại diện Udon Shin</li>
        </ul>
      `
    },
    {
      id: "slide-5",
      tag: "Phạm vi sản phẩm",
      headerBadge: "Domain Scope",
      title: "Không chỉ là một màn hình lấy số",
      subtitle: "Một customer flow đơn giản kéo theo nhiều domain phía sau",
      bodyHtml: `
        <div class="content-text" style="gap: 12px;">
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">👤 LINE / LIFF Identity</h3>
              <p style="font-size: 11px; line-height: 1.35;">Xác thực danh tính &amp; mapping profile</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🏢 Multi-tenant Org</h3>
              <p style="font-size: 11px; line-height: 1.35;">Phân tách dữ liệu doanh nghiệp an toàn</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">📍 Branch &amp; Multi-Queue</h3>
              <p style="font-size: 11px; line-height: 1.35;">1 QR chi nhánh, nhiều hàng đợi song song</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">📦 Orders &amp; Booking</h3>
              <p style="font-size: 11px; line-height: 1.35;">Gắn kết Ticket với giỏ hàng &amp; dịch vụ</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🏷️ Inventory &amp; Stock</h3>
              <p style="font-size: 11px; line-height: 1.35;">Khóa &amp; reserve finite stock trong transaction</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">💳 Demo Payment</h3>
              <p style="font-size: 11px; line-height: 1.35;">Mô phỏng checkout, webhook &amp; refund</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🧑‍💼 Staff Operations</h3>
              <p style="font-size: 11px; line-height: 1.35;">Call / Serve / Complete scoped theo Queue</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">💬 LINE Messaging</h3>
              <p style="font-size: 11px; line-height: 1.35;">Tự động gửi push notifications &amp; rich template</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">⚡ Realtime Updates</h3>
              <p style="font-size: 11px; line-height: 1.35;">SSE invalidation kết hợp REST snapshot</p>
            </div>
            <div class="feature-card" style="padding: 9px 12px; gap: 2px;">
              <h3 style="font-size: 13px; color: var(--brand-deep);">🌐 JA / VI / EN</h3>
              <p style="font-size: 11px; line-height: 1.35;">Đa ngôn ngữ xuyên suốt các giao diện</p>
            </div>
          </div>
        </div>
        <div class="media-container">
          <div class="browser-frame interactive-trigger" id="scope-gallery-trigger" title="Bấm để xem 5 ảnh giao diện quản trị">
            <div class="browser-content">
              <img src="../images/slide/slide-04/owner-organization-dashboard.png" alt="Tổng quan hệ thống">
            </div>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 15 giây (05:30–06:45)</strong></p>
        <ul>
          <li>10 domain nghiệp vụ phía sau (đặt món, giữ tồn kho, thanh toán demo, 3 ngôn ngữ...)</li>
          <li>Các màn hình quản trị &amp; vận hành (Owner / Branch Manager / Staff)</li>
        </ul>
      `
    },
    {
      id: "slide-6",
      tag: "Kiến trúc hệ thống",
      headerBadge: "System Architecture",
      title: "Simple product flow, serious backend boundaries",
      subtitle: "TypeScript Modular Monolith kết hợp PostgreSQL Authoritative State và Asynchronous Outbox Delivery",
      bodyHtml: `
        <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; width: 100%; align-items: stretch;">
          
          <!-- Left: Structure & Pipeline Cards -->
          <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px;">
            <!-- Tier 1: Client -->
            <div class="feature-card accent-left" style="padding: 14px 18px 14px 20px; gap: 4px; --card-accent: #38bdf8;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <strong style="color: var(--brand-ink); font-size: 14px;">📱 💻 Client Tier (React SPA)</strong>
                <span class="badge" style="font-size: 10px;">Client Tier</span>
              </div>
              <p style="font-size: 12px; color: var(--ink-soft); line-height: 1.4;">LINE LIFF (Mobile) ＋ Web App (Desktop)</p>
            </div>

            <!-- Connector 1 -->
            <div style="text-align: center; color: var(--brand-deep); font-size: 11px; font-family: var(--font-family-code); font-weight: 700;">
              ↓ HTTPS (REST APIs ＋ Server-Sent Events / SSE) ↓
            </div>

            <!-- Tier 2: Monolith API -->
            <div class="feature-card accent-left" style="padding: 14px 18px 14px 20px; gap: 4px; --card-accent: var(--line-green);">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <strong style="color: var(--brand-deep); font-size: 14px;">⚙️ Express API (Modular Monolith)</strong>
                <span class="badge badge-green" style="font-size: 10px;">Backend Core</span>
              </div>
              <p style="font-size: 12px; color: var(--ink-soft); line-height: 1.4;">ACID Transaction • Auth Guards • Durable Outbox Writer</p>
            </div>

            <!-- Connector 2 -->
            <div style="text-align: center; color: var(--brand-deep); font-size: 11px; font-family: var(--font-family-code); font-weight: 700;">
              ↓ Commit Database &amp; Outbox Intent ｜ Async Dispatch ↓
            </div>

            <!-- Tier 3: Storage & Delivery -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="feature-card accent-left" style="padding: 12px 14px 12px 16px; gap: 4px; --card-accent: #6366f1;">
                <strong style="color: #3730a3; font-size: 13px;">🐘 PostgreSQL</strong>
                <p style="font-size: 11px; color: #4338ca; line-height: 1.35;">Source of Truth (Queues, Orders, Outbox)</p>
              </div>
              <div class="feature-card accent-left" style="padding: 12px 14px 12px 16px; gap: 4px; --card-accent: #10b981;">
                <strong style="color: #065f46; font-size: 13px;">⚡ LINE Worker</strong>
                <p style="font-size: 11px; color: #047857; line-height: 1.35;">BullMQ ➔ LINE Messaging API</p>
              </div>
            </div>
          </div>

          <!-- Right: Architecture Geometric Shape Diagram & Principles -->
          <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 8px;">
            <!-- Shape Illustration Block -->
            <div class="architecture-diagram">
              <img src="../images/slide/05-arch-shapes.svg" alt="Sơ đồ gồm Web, LIFF, Express API, PostgreSQL và LINE Worker">
            </div>

            <!-- Redis Coordination Card -->
            <div class="feature-card accent-left" style="padding: 10px 14px 10px 16px; gap: 2px; --card-accent: #ef4444;">
              <strong style="color: #b91c1c; font-size: 12.5px;">🔴 Redis Coordination Layer</strong>
              <p style="font-size: 11px; color: var(--ink-soft); line-height: 1.35;">BullMQ Job Queue • SSE Pub/Sub • Short Cache</p>
            </div>

            <!-- Principle 1 -->
            <div style="background: #eaf8ef; border: 1px solid #bbf7d0; border-radius: 10px; padding: 8px 12px;">
              <div style="font-size: 9px; font-weight: 800; color: #08713d; text-transform: uppercase;">Source of Truth</div>
              <div style="font-size: 12px; font-weight: 700; color: var(--brand-ink); margin-top: 1px;">PostgreSQL = Dữ liệu nghiệp vụ tin cậy</div>
            </div>

            <!-- Principle 2 -->
            <div style="background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 10px; padding: 8px 12px;">
              <div style="font-size: 9px; font-weight: 800; color: #475569; text-transform: uppercase;">Coordination Layer</div>
              <div style="font-size: 12px; font-weight: 700; color: #1e293b; margin-top: 1px;">Redis / BullMQ / SSE = Điều phối &amp; gửi async</div>
            </div>
          </div>

        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 15 giây (06:45–08:00)</strong></p>
        <ul>
          <li>Tầng Client (React SPA: LINE LIFF + Web quản trị)</li>
          <li>Tầng Backend &amp; dữ liệu chuẩn (Express TypeScript + PostgreSQL)</li>
          <li>Tầng điều phối &amp; gửi thông báo async (Redis + BullMQ + LINE Worker)</li>
        </ul>
      `
    },
    {
      id: "slide-7",
      tag: "3 Bài toán kỹ thuật",
      headerBadge: "Core Engineering",
      title: "3 bài toán kỹ thuật em tập trung nhất",
      subtitle: "Đảm bảo tính toàn vẹn dữ liệu, ranh giới phân quyền và độ tin cậy khi gửi tin nhắn",
      bodyHtml: `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; width: 100%; height: 100%;">
          
          <!-- Card 1: Transactional Correctness -->
          <div class="feature-card accent-top" style="--card-accent: var(--line-green); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge badge-green" style="font-size: 11px;">Challenge 01</span>
                <span style="font-size: 18px;">🔒</span>
              </div>
              <h3 style="font-size: 15px; color: var(--brand-ink); line-height: 1.35;">1. Transactional Correctness</h3>
              <div style="font-size: 12px; font-weight: 700; color: var(--brand-deep);">Order + Ticket + Stock + Payment</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                Gom nhóm quá trình cấp Ticket, Order Items và Stock Reservation trong một Atomic Transaction duy nhất.
              </p>
            </div>

            <!-- Shape Illustration 1 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #e2eee7; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-transaction.svg" alt="Transactional Correctness" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(6, 199, 85, 0.08); border: 1px dashed rgba(6, 199, 85, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: var(--brand-ink); text-align: center;">
              Atomic Transaction • Row Locks • Constraints
            </div>
          </div>

          <!-- Card 2: Authorization Boundaries -->
          <div class="feature-card accent-top" style="--card-accent: #3B82F6; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge" style="background: #e0f2fe; color: #0369a1; border-color: rgba(3,105,161,0.2); font-size: 11px;">Challenge 02</span>
                <span style="font-size: 18px;">🛡️</span>
              </div>
              <h3 style="font-size: 15px; color: #1e3a8a; line-height: 1.35;">2. Authorization Boundaries</h3>
              <div style="font-size: 12px; font-weight: 700; color: #1d4ed8;">Org ➔ Branch ➔ Queue Scope</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                Backend độc lập derive quyền từ session identity và database. Staff chỉ thao tác đúng Queue được gán.
              </p>
            </div>

            <!-- Shape Illustration 2 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #dbeafe; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-auth-en.svg" alt="Authorization Boundaries" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(59, 130, 246, 0.08); border: 1px dashed rgba(59, 130, 246, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: #1e40af; text-align: center;">
              Browser IDs are selectors, never authority
            </div>
          </div>

          <!-- Card 3: Reliable Async Delivery -->
          <div class="feature-card accent-top" style="--card-accent: #8B5CF6; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <span class="badge" style="background: #f3e8ff; color: #6b21a8; border-color: rgba(107,33,168,0.2); font-size: 11px;">Challenge 03</span>
                <span style="font-size: 18px;">📬</span>
              </div>
              <h3 style="font-size: 15px; color: #4c1d95; line-height: 1.35;">3. Reliable Async Delivery</h3>
              <div style="font-size: 12px; font-weight: 700; color: #6d28d9;">PostgreSQL Outbox ➔ Worker ➔ LINE</div>
              <p style="font-size: 12.5px; color: var(--ink-soft); line-height: 1.5;">
                Tách biệt commit nghiệp vụ và gửi notification. Outbox intent được lưu durable, retry tự động với idempotent key.
              </p>
            </div>

            <!-- Shape Illustration 3 -->
            <div style="flex: 1; min-height: 130px; max-height: 185px; width: 100%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 1px solid #ede9fe; border-radius: 12px; padding: 12px;">
              <img src="../images/slide/06-shape-outbox-en.svg" alt="Reliable Async Delivery" style="width: 100%; height: 100%; object-fit: contain;">
            </div>

            <div style="background: rgba(139, 92, 246, 0.08); border: 1px dashed rgba(139, 92, 246, 0.35); border-radius: 8px; padding: 7px 10px; font-size: 11px; font-family: var(--font-family-code); color: #5b21b6; text-align: center;">
              Durable Outbox &amp; Idempotent Event Delivery
            </div>
          </div>

        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 45 giây (08:00–09:45)</strong></p>
        <ul>
          <li>Transactional Correctness (gom cấp mã, đơn hàng &amp; tồn kho trong 1 ACID transaction)</li>
          <li>Authorization Boundaries (server tự kiểm tra phân quyền Org → Branch → Queue)</li>
          <li>Reliable Async Delivery (Outbox bền vững + retry theo idempotent key)</li>
        </ul>
      `
    },
    {
      id: "slide-8",
      tag: "Độ tin cậy & An toàn",
      headerBadge: "Failure Safety",
      title: "Không chỉ chạy được happy path",
      subtitle: "Thiết kế hệ thống suy thoái êm ái (graceful degradation) khi có sự cố",
      bodyHtml: `
        <div class="content-text" style="gap: 12px;">
          <!-- Core Statement Highlight -->
          <div style="background: linear-gradient(135deg, #0b4b2d, #08713d); color: #ffffff; border-radius: 12px; padding: 12px 18px; box-shadow: var(--shadow-sm); font-size: 14px; font-weight: 750;">
            “Failure should degrade features — not corrupt business state.”
          </div>

          <!-- 6 Spacious Bullet Cards Grid (2 columns x 3 rows) -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🐘 PostgreSQL (ACID Authority)</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Trạng thái nghiệp vụ được bảo vệ bởi ACID DB</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">⚡ SSE Invalidation Hint</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Client nhận event chỉ để kích hoạt REST refetch</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🔄 REST Polling Fallback</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Tự động chuyển sang polling khi SSE gián đoạn</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">📬 LINE Failure Isolation</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Lỗi 3rd-party không rollback queue tại quầy</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🔒 Server Payment Verification</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Browser không thể tự khai báo paid thành công</p>
            </div>
            <div class="feature-card" style="padding: 10px 14px; gap: 3px;">
              <div style="font-weight: 750; font-size: 12.5px; color: var(--brand-deep);">🧪 CI / E2E / Migration / Backup</div>
              <p style="font-size: 11.5px; color: var(--ink-soft); line-height: 1.4;">Bộ test tự động và diễn tập phục hồi dữ liệu</p>
            </div>
          </div>
        </div>
        <div class="media-container" style="flex-direction: column; align-items: center;">
          <div class="browser-frame">
            <div class="browser-content">
              <img src="../images/slide/07-reliability-monitoring.png" alt="Staff Workspace vận hành hàng đợi">
            </div>
          </div>
          <div style="margin-top: 8px; font-size: 11px; color: var(--text-muted); text-align: center;">
            ※ Giao diện vận hành với cơ chế realtime SSE, fallback polling và cách ly lỗi
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 1 phút 15 giây (09:45–11:00)</strong></p>
        <ul>
          <li>Nguyên tắc suy thoái êm ái (Graceful Degradation), bảo vệ dữ liệu nghiệp vụ</li>
          <li>Fallback sang REST polling khi mất SSE &amp; cách ly lỗi LINE API</li>
          <li>Xác minh thanh toán phía server và quy trình kiểm thử CI/E2E</li>
        </ul>
      `
    },
    {
      id: "slide-9",
      tag: "Live Demo",
      headerBadge: "LIVE DEMO",
      title: "SCAN TO JOIN",
      subtitle: "Quét mã bằng camera hoặc LINE để tham gia hàng đợi thực tế ngay trên điện thoại",
      bodyHtml: `
        <!-- Giant Clean QR Card (Left Side) -->
        <div class="interactive-trigger" id="qr-card-trigger" title="Bấm để phóng to mã QR toàn màn hình" style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: #ffffff; border: 2px solid var(--line-green); border-radius: 22px; padding: 18px 24px; width: fit-content; margin: 0 auto; box-shadow: var(--shadow-md); cursor: pointer;">
          <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 16px; margin-bottom: 10px;">
            <span style="font-weight: 800; font-size: 13px; color: #08713d; text-transform: uppercase; letter-spacing: 0.04em;">📍 うどん慎</span>
            <span class="badge badge-green" style="font-size: 10px;">🔍 Phóng to QR</span>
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
              5 Bước trải nghiệm Live Flow
            </div>
            <ol style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--ink-soft); line-height: 1.4;">
              <li><strong>Scan QR:</strong> Dùng Camera điện thoại hoặc Quét mã LINE</li>
              <li><strong>Open in LINE:</strong> Mở ứng dụng LIFF và đăng nhập</li>
              <li><strong>Select Queue:</strong> Chọn Hàng đợi và sản phẩm/dịch vụ demo</li>
              <li><strong>Submit Booking:</strong> Xác nhận đặt lịch và nhận Ticket điện tử</li>
              <li><strong>Chờ thông báo tới lượt:</strong> Nhận tin nhắn gọi số qua LINE</li>
            </ol>
          </div>

          <!-- Flow badge -->
          <div style="background: #0b4b2d; color: #86efac; border-radius: 10px; padding: 8px 12px; font-size: 11px; font-weight: 700; text-align: center; font-family: var(--font-family-code);">
            QR → LIFF → Booking → Staff → LINE Notification
          </div>

          <!-- Real money disclaimer -->
          <div style="background: #fef2f2; border: 1px solid #fca5a5; border-radius: 10px; padding: 7px 12px; font-size: 11px; color: #991b1b; text-align: center; font-weight: 600;">
            💡 Demo không thực hiện thanh toán tiền thật. (No real money charged)
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng: 4 phút 00 giây (11:00–15:00)</strong></p>
        <ul>
          <li>Mọi người quét QR và trải nghiệm đặt lượt trên LINE LIFF</li>
          <li>Thực hành gọi số, phục vụ, hoàn tất trên màn hình nhân viên &amp; nhận tin nhắn LINE</li>
          <li>Lời cảm ơn anh Yamada, anh Omura, bài học rút ra và kết thúc</li>
        </ul>
      `
    }
  ]
};
