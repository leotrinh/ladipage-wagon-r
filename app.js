(() => {
  const VI = {
    skip: "Bỏ qua tới nội dung", "nav.features": "Tính năng", "nav.privacy": "Quyền riêng tư", "nav.contact": "Liên hệ", "nav.docs": "Tài liệu",
    "hero.eyebrow": "Miễn phí · Mã nguồn mở (MIT) · Windows",
    "hero.title": "Local stack, <em>zero drag.</em>",
    "hero.lead": "Wagon R là bộ công cụ web dev local khép kín cho Windows. Apache, Nginx, PHP, MySQL, Redis và Mailpit — cài, chạy và kết nối chỉ với một cú nhấp.",
    "hero.download": "Tải cho Windows", "hero.source": "Xem mã nguồn",
    "f.title": "Đủ mọi thứ một dự án PHP cần. Không thừa gì.",
    "f1.t": "Cài đặt một cú nhấp", "f1.d": "Tải bản chính thức của Apache, PHP 7.4 / 8.2 / 8.3, MySQL 8.0 / 8.4, Nginx, Redis và Mailpit.",
    "f2.t": "Start All ở bất cứ đâu", "f2.d": "Bật, tắt, khởi động lại từng dịch vụ — hoặc tất cả — từ cửa sổ hay khay hệ thống. Tự khởi động tuỳ chọn.",
    "f3.t": "Tên miền .wgt tự động", "f3.d": "Mỗi thư mục thành <code>thư-mục.wgt</code>, vhost và file hosts luôn được đồng bộ.",
    "f4.t": "HTTPS một cú nhấp", "f4.d": "Chứng chỉ local tin cậy qua mkcert. Không còn cảnh báo trình duyệt.",
    "f5.t": "Xung đột cổng, rõ ràng", "f5.d": "Thấy ngay tiến trình và PID đang chiếm cổng. Có trình xem log trực tiếp.",
    "f6.t": "Trình tạo site mới", "f6.d": "PHP, HTML, WordPress hoặc Laravel — kèm tạo database nếu cần.",
    "f7.t": "Mail và database có sẵn", "f7.d": "PHP mail() được Mailpit bắt lại. Mở database của từng site bằng Adminer tích hợp.",
    "f8.t": "Di động từ thiết kế", "f8.d": "Mọi dữ liệu nằm trong thư mục bạn cài. Nhập dữ liệu MySQL từ stack khác — chỉ sao chép, không di chuyển.",
    "f9.t": "Sáng, tối, EN, VI", "f9.d": "Đổi giao diện một cú nhấp. Tiếng Anh và tiếng Việt.",
    "soon.tag": "Mới ở 0.3.1", "soon.d": "Trang Dashboard với RAM/CPU trực tiếp theo dịch vụ, biểu đồ bộ nhớ và số site; Services thiết kế lại dạng thẻ có biểu đồ nhỏ cho từng dịch vụ; cảnh báo khi dịch vụ bị tắt từ bên ngoài Wagon R; dùng được <code>.local</code> làm tên miền local; font Inter đi kèm, hỗ trợ tiếng Việt đầy đủ.",
    "p.title": "Máy của bạn, việc của bạn.", p1: "Không telemetry", p2: "Không cần tài khoản", p3: "Không quảng cáo", p4: "Chỉ lên mạng để tải bản server",
    "c.title": "Liên hệ", "c.lead": "Câu hỏi, báo lỗi hay ý tưởng — gửi một lời nhắn.", "c.support": "Thích Wagon R? Ủng hộ tác giả:",
    "c.name": "Họ tên", "c.email": "Email", "c.phone": "Số điện thoại (không bắt buộc)", "c.product": "Sản phẩm", "c.message": "Nội dung", "c.send": "Gửi tin nhắn",
    more: "Ứng dụng khác của Leo"
  };
  const MSG = {
    en: { sending: "Sending…", ok: "Thanks! Your message has been sent.", err: "Sorry, we couldn't send your message. Please try again later.", invalid: "Please fill in the required fields correctly." },
    vi: { sending: "Đang gửi…", ok: "Cảm ơn! Tin nhắn của bạn đã được gửi.", err: "Xin lỗi, chưa gửi được tin nhắn. Vui lòng thử lại sau.", invalid: "Vui lòng điền đúng các trường bắt buộc." }
  };
  const root = document.documentElement, $ = (s) => document.querySelector(s);
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const EN = Object.fromEntries(nodes.map((n) => [n.dataset.i18n, n.innerHTML]));
  let lang = localStorage.getItem("wr-lang") || ((navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en");
  function setLang(l) {
    lang = l; root.lang = l; localStorage.setItem("wr-lang", l);
    nodes.forEach((n) => { const k = n.dataset.i18n; n.innerHTML = (l === "vi" ? VI[k] : EN[k]) ?? EN[k]; });
    $("#langBtn").textContent = l === "vi" ? "EN" : "VI";
  }
  $("#langBtn").onclick = () => setLang(lang === "vi" ? "en" : "vi");
  setLang(lang);

  const t = localStorage.getItem("wr-theme"); if (t) root.dataset.theme = t;
  $("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light"; localStorage.setItem("wr-theme", root.dataset.theme); };

  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 60 + "ms"; io ? io.observe(el) : el.classList.add("in"); });

  const form = $("#cform"), btn = $("#f-submit"), st = $("#f-status");
  let busy = false;
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault(); if (busy) return;
    const f = (id) => form.elements[id];
    let ok = true;
    ["name", "email", "message"].forEach((k) => { const v = f(k).checkValidity() && f(k).value.trim() !== ""; f(k).setAttribute("aria-invalid", String(!v)); ok = ok && v; });
    if (!ok) { st.className = "status err"; st.textContent = MSG[lang].invalid; return; }
    const body = { name: f("name").value.trim(), email: f("email").value.trim(), message: f("message").value.trim() };
    if (f("phone").value.trim()) body.phone = f("phone").value.trim();
    if (f("product").value.trim()) body.product = f("product").value.trim();
    busy = true; btn.disabled = true; st.className = "status"; st.textContent = MSG[lang].sending;
    try {
      const r = await fetch("https://crm.sutubeo.io.vn/api/v1/forms/contact/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.status !== 201) throw new Error("bad status");
      st.className = "status ok"; st.textContent = MSG[lang].ok; form.reset(); f("product").value = "Wagon R";
    } catch { st.className = "status err"; st.textContent = MSG[lang].err; }
    finally { busy = false; btn.disabled = false; }
  });
})();
