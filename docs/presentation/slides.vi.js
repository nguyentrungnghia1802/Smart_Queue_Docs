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
    title: "Từ lúc lấy số đến khi hoàn tất đơn",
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
  languageGallery: {
    "title": "日本語",
    "closeBtn": "✕ Đóng (Esc)",
    "images": [
      { "title": "Chọn ngôn ngữ", "img": "../images/slide/tech/language-menu.png" },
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
    "title": "Chi nhánh",
    "closeBtn": "✕ Đóng (Esc)",
    "images": [
      { "title": "Quản lý chi nhánh", "img": "../images/slide/tech/branch-management.png" },
      {
        "title": "Chi nhánh",
        "img": "../images/guide/15-owner-branches.png"
      },
      {
        "title": "Quầy tiếp nhận",
        "img": "../images/guide/22-queue-list.png"
      },
      {
        "title": "Dịch vụ theo quầy",
        "img": "../images/guide/24-queue-product-assignment.png"
      }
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
        <p><strong>⏱ Thời lượng 35 giây (00:00–00:35)</strong></p>
        <ul>
          <li>Chào và giới thiệu tên.</li>
          <li>Giới thiệu LINE Smart Queue Assistant trong một câu.</li>
          <li>Chia sẻ liên kết website qua khung chat.</li>
        </ul>
      `
    },
    {
      id: "slide-2",
      tag: "Góc nhìn khách hàng",
      headerBadge: "CUSTOMER",
      title: "Bao giờ mới đến lượt mình?",
      subtitle: "Khi chưa biết phải chờ bao lâu, khách ngại rời chỗ vì sợ lỡ lượt.",
      bodyHtml: `
        <div class="waiting-scenes">
          <figure>
            <img src="../images/slide/slide-02-context/kitakyushu-waiting.png" alt="Bệnh viện · Kitakyushu">
            <figcaption><strong>Bệnh viện · Kitakyushu</strong>Lấy số rồi, mình có thể ra ngoài một lát không?</figcaption>
            <a class="photo-source" href="https://www.city.kitakyushu.lg.jp/files/001149077.pdf#page=3" target="_blank" rel="noopener noreferrer">TP. Kitakyushu · tr. 15 ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/qb-tokyo-nikkan.jpg" alt="Tiệm cắt tóc QB House · Tokyo">
            <figcaption><strong>Tiệm cắt tóc QB House · Tokyo</strong>Còn mấy người nữa mới đến lượt mình?</figcaption>
            <a class="photo-source" href="https://www.nikkansports.com/general/nikkan/news/202004070000385.html" target="_blank" rel="noopener noreferrer">Nikkan Sports · 04/2020 ↗</a>
          </figure>
          <figure>
            <img src="../images/slide/slide-02-context/udon-shin-dfd.jpg" alt="Udon Shin · Tokyo">
            <figcaption><strong>Udon Shin · Tokyo</strong>Nếu xếp hàng bây giờ, mình có kịp ăn trưa không?</figcaption>
            <a class="photo-source" href="https://danielfooddiary.com/2025/10/12/udonshin/" target="_blank" rel="noopener noreferrer">DanielFoodDiary ↗</a>
          </figure>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút 5 giây (00:35–01:40)</strong></p>
        <ul>
          <li>Bệnh viện — Lấy số rồi có dám rời chỗ không?</li>
          <li>Tiệm cắt tóc — Còn bao nhiêu người phía trước?</li>
          <li>Quán ăn — Liệu có kịp ăn trong giờ nghỉ trưa?</li>
          <li>Nếu không biết phải chờ bao lâu, khách có thể đổi quán.</li>
        </ul>
      `
    },
    {
      id: "slide-3",
      tag: "Góc nhìn doanh nghiệp",
      headerBadge: "BUSINESS",
      title: "Hàng dài khiến quán mất gì?",
      subtitle: "Ngay cả khi khách chưa bước vào quán, hàng chờ đã có thể ảnh hưởng đến doanh thu.",
      bodyHtml: `
        <div class="queue-impact">
          <figure>
            <img src="../images/slide/slide-02-context/ramen-nagasaki-nbc.jpg" alt="Khách xếp hàng trên vỉa hè trước quán ramen ở Nagasaki">
            <figcaption>Khách xếp hàng trên vỉa hè trước quán ramen ở Nagasaki · <a class="photo-source" href="https://newsdig.tbs.co.jp/articles/-/1899065?page=6" target="_blank" rel="noopener noreferrer">NBC / TBS NEWS DIG ↗</a></figcaption>
          </figure>
          <div>
            <section><h2>Khách bỏ đi</h2><p>Thấy hàng dài, khách có thể chọn quán khác ngay từ cửa.</p></section>
            <section><h2>Chi phí điều phối có thể tăng</h2><p>Giờ cao điểm, quán có thể phải bố trí thêm người hướng dẫn khách xếp hàng.</p></section>
            <section><h2>Ít thời gian phục vụ</h2><p>Mỗi lần gọi lại số hoặc trả lời “Còn bao lâu nữa?” là một lần nhân viên phải dừng việc đang làm.</p></section>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút 5 giây (01:40–02:45)</strong></p>
        <ul>
          <li>Chỉ vào ảnh hàng chờ trước quán ramen ở Nagasaki.</li>
          <li>Quán phải căng dây phân luồng để giữ lối đi.</li>
          <li>Hàng quá dài, quán có thể phải giới thiệu khách sang nơi khác.</li>
          <li>Điều phối cần thêm người và làm giảm thời gian phục vụ.</li>
        </ul>
      `
    },
    {
      id: "slide-4",
      tag: "Giải pháp",
      headerBadge: "SOLUTION",
      title: "LINE Smart Queue Assistant",
      subtitle: "",
      bodyHtml: `
        <div class="queue-solution">
          <div><h2>Từ hàng người trước cửa<br>đến <em>hàng đợi trực tuyến</em></h2>
            <ol><li>Quét QR để lấy số qua LIFF ngay trong LINE.</li><li>Theo dõi lượt trên vé điện tử.</li><li>Nhận thông báo và lời nhắc qua LINE.</li></ol>
          </div>
          <button type="button" id="journey-phone-trigger" class="queue-preview" aria-haspopup="dialog">
            <span><img src="../images/slide/slide-03/Quet-QR-Chon-San-Pham.png" alt="Chọn quầy và món"><img src="../images/slide/slide-03/Nhan-thong-bao-tren-line.png" alt="Tin nhắn LINE"></span><strong>Mở 4 màn hình ứng dụng ↗</strong>
          </button>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút 40 giây (02:45–04:25)</strong></p>
        <ul>
          <li>Chuyển hàng người trước cửa thành hàng đợi trực tuyến.</li>
          <li>Bấm vào ảnh, dùng phím → để hiện lần lượt bốn màn hình.</li>
          <li>Quét QR mở LIFF, chọn quầy và món.</li>
          <li>Xác nhận lấy số và nhận vé điện tử.</li>
          <li>Mở vé từ tin LINE, xem đơn hoàn tất rồi nhấn Esc.</li>
        </ul>
      `
    },
    {
      id: "slide-5",
      tag: "Hành trình khách hàng",
      headerBadge: "JOURNEY",
      title: "Từ lúc quét mã đến khi quay lại quầy",
      subtitle: "Minh họa bằng AI",
      bodyHtml: `
        <figure class="queue-story">
          <img src="../images/slide/queue-journey.png" alt="Quét QR tại quầy · Lấy số trên LIFF · Đi chụp ảnh gần quán · LINE báo đến lượt">
          <figcaption><div><h3><b>1</b>Quét QR tại quầy</h3><p>Xem số người phía trước và thời gian chờ dự kiến.</p></div><div><h3><b>2</b>Lấy số trên LIFF</h3><p>Xác nhận tham gia hàng đợi và nhận vé điện tử.</p></div><div><h3><b>3</b>Đi chụp ảnh gần quán</h3><p>Vẫn theo dõi được lượt trên điện thoại.</p></div><div><h3><b>4</b>LINE báo đến lượt</h3><p>Quay lại quầy và mở vé từ tin nhắn.</p></div></figcaption>
        </figure>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút 10 giây (04:25–05:35)</strong></p>
        <ul>
          <li>Đến quán udon, quét QR ở cửa.</li>
          <li>Ví dụ còn 5 người phía trước, dự kiến chờ 20 phút.</li>
          <li>Lấy số rồi đi chụp ảnh gần quán.</li>
          <li>LINE báo đến lượt, quay lại quầy và xuất trình vé.</li>
        </ul>
      `
    },
    {
      id: "slide-6",
      tag: "Lợi ích",
      headerBadge: "BENEFITS",
      title: "Khách chủ động hơn, quán bớt việc điều phối",
      subtitle: "",
      bodyHtml: `
        <figure class="queue-story queue-value">
          <div class="benefit-photos">
            <img src="../images/slide/cherry-blossom-family.png" alt="Gia đình chụp ảnh dưới tán hoa anh đào">
            <img src="../images/slide/menya-ueda.jpg" alt="Phục vụ mì ramen tại quầy ở Menya Ueda">
          </div>
          <figcaption><div><strong>Khách hàng</strong><h3>Dùng thời gian chờ theo ý mình</h3><p>Biết khi nào cần quay lại mà không phải đứng trước cửa.</p></div><div><strong>Cửa hàng</strong><h3>Dành thêm thời gian cho khách tại quầy</h3><p>Lối vào bớt đông, nhân viên đỡ phải gọi số nhiều lần.</p></div></figcaption>
        </figure>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 50 giây (05:35–06:25)</strong></p>
        <ul>
          <li>Khách có thể đi dạo, ngắm hoa trong lúc chờ.</li>
          <li>Quán bớt đông ở cửa, nhân viên đỡ phải gọi số nhiều lần.</li>
          <li>Nhân viên có thêm thời gian phục vụ khách tại quầy.</li>
        </ul>
      `
    },
    {
      id: "slide-7",
      tag: "Giao diện",
      headerBadge: "FRONTEND",
      title: "Bên trong LINE Smart Queue Assistant có gì?",
      subtitle: "",
      bodyHtml: `
        <div class="tech-view">
          <ul>
            <li><img src="../images/slide/tech/line.svg" alt=""><div><h2>LINE LIFF</h2><p>Mở ứng dụng ngay trong LINE sau khi quét QR.</p></div></li>
            <li><img src="../images/slide/tech/react.svg" alt=""><div><h2>React</h2><p>Thư viện tạo giao diện cho khách và nhân viên.</p></div></li>
            <li><img src="../images/slide/tech/typescript.svg" alt=""><div><h2>TypeScript</h2><p>Ngôn ngữ dùng cho cả giao diện và máy chủ.</p></div></li>
          </ul>
          <div class="tech-shots tech-phones"><button type="button" class="screen-zoom"><img src="../images/guide/31-customer-catalog-mobile.png" alt="Chọn món"></button><button type="button" class="screen-zoom"><img src="../images/slide/slide-03/Nhan-thong-bao-tren-line.png" alt="Thông báo LINE"></button></div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút (06:25–07:25)</strong></p>
        <ul>
          <li>LIFF mở ứng dụng trong LINE, khách không cần cài thêm.</li>
          <li>React tạo giao diện cho khách và nhân viên.</li>
          <li>TypeScript dùng chung cho giao diện và máy chủ.</li>
        </ul>
      `
    },
    {
      id: "slide-8",
      tag: "Máy chủ và dữ liệu",
      headerBadge: "BACKEND",
      title: "Khi khách lấy số, hệ thống xử lý thế nào?",
      subtitle: "",
      bodyHtml: `
        <div class="tech-view">
          <ul>
            <li><img src="../images/slide/tech/express.svg" alt=""><div><h2>Node.js + Express</h2><p>Express là framework xử lý yêu cầu lấy số trên Node.js.</p></div></li>
            <li><img src="../images/slide/tech/postgresql.svg" alt=""><div><h2>PostgreSQL</h2><p>Cơ sở dữ liệu lưu vé, đơn và tồn kho cùng lúc.</p></div></li>
            <li><img src="../images/slide/tech/redis.svg" alt=""><div><h2>Redis + BullMQ</h2><p>Gửi tin LINE và thử lại nếu gặp lỗi tạm thời.</p></div></li>
          </ul>
          <div class="tech-shots tech-desktop"><button type="button" class="screen-zoom"><img src="../images/guide/42-ticket-called.png" alt="Nhân viên xem lượt đang gọi"></button></div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 1 phút 15 giây (07:25–08:40)</strong></p>
        <ul>
          <li>Node.js và Express kiểm tra yêu cầu lấy số.</li>
          <li>PostgreSQL lưu vé, đơn hàng và giữ món trong một giao dịch.</li>
          <li>Ví dụ hai khách đặt phần udon cuối, chỉ một người đặt được.</li>
          <li>Redis và BullMQ xử lý gửi tin LINE riêng, thử lại khi lỗi tạm thời.</li>
        </ul>
      `
    },
    {
      id: "slide-9",
      tag: "Tính năng bổ sung",
      headerBadge: "FEATURES",
      title: "Ba tính năng hỗ trợ vận hành",
      subtitle: "Bấm vào ảnh để xem từng màn hình.",
      bodyHtml: `
        <div class="feature-shots">
          <button type="button" data-shots="languageGallery" data-first="0">
            <span><img src="../images/slide/tech/language-menu.png" alt=""></span>
            <strong>Đa ngôn ngữ <i>↗</i></strong><small>Khách có thể chọn tiếng Nhật, tiếng Việt hoặc tiếng Anh.</small>
          </button>
          <button type="button" data-shots="scopeGallery" data-first="0">
            <span><img src="../images/slide/tech/branch-management.png" alt=""></span>
            <strong>Phân cấp dịch vụ <i>↗</i></strong><small>Doanh nghiệp quản lý chi nhánh và chọn dịch vụ cho từng quầy.</small>
          </button>
          <button type="button" class="screen-zoom">
            <span><img src="../images/slide/tech/business-hours.png" alt="Giờ mở cửa và ngày nghỉ"></span>
            <strong>Giờ mở cửa và ngày nghỉ <i>↗</i></strong><small>Quán đặt giờ mở cửa và ngày nghỉ để tự động ngừng nhận lượt ngoài giờ.</small>
          </button>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 50 giây (08:40–09:30)</strong></p>
        <ul>
          <li>Mở ảnh chuyển ngôn ngữ Nhật, Việt và Anh.</li>
          <li>Giới thiệu chi nhánh, quầy và dịch vụ từng quầy.</li>
          <li>Đặt giờ mở cửa và ngày nghỉ để ngừng nhận lượt ngoài giờ.</li>
          <li>Mời mọi người chuẩn bị điện thoại.</li>
        </ul>
      `
    },
    {
      id: "slide-10",
      tag: "Trải nghiệm trực tiếp",
      headerBadge: "LIVE DEMO",
      title: "Quét mã để lấy số trên LINE",
      subtitle: "うどん慎 · 東京本店",
      bodyHtml: `
        <div class="demo-join">
          <button type="button" id="qr-card-trigger"><img src="../images/slide/live-demo-qr.svg" alt="LINE QR"><span>Phóng to mã QR ↗</span></button>
          <div><ol><li>Quét QR và mở LINE.</li><li>Chọn quầy, chọn món rồi lấy số.</li><li>Giữ vé và chờ thông báo LINE.</li></ol>
            <p>Thanh toán thử, không thu tiền thật.</p>
          </div>
        </div>
      `,
      notes: `
        <p><strong>⏱ Thời lượng 5 phút 30 giây (09:30–15:00)</strong></p>
        <ul>
          <li>09:30–10:30 · Phóng to QR, hướng dẫn mở LINE.</li>
          <li>10:30–12:00 · Mời chọn quầy và món, chờ mọi người nhận mã. Nhắc thanh toán thử không thu tiền.</li>
          <li>12:00–13:30 · Sang màn hình nhân viên, đối chiếu mã và đơn. Kiểm tra lượt đang gọi và hỏi khách đã nhận tin LINE chưa.</li>
          <li>13:30–14:30 · Bắt đầu phục vụ, xác nhận thanh toán thử và hoàn tất đơn.</li>
          <li>14:30–15:00 · Nhắc lại lợi ích chủ động thời gian chờ. Cảm ơn người hỗ trợ và người tham gia.</li>
        </ul>
      `
    }
  ]
};
