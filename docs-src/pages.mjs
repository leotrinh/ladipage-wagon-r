// Docs content. Only describe features that exist in Wagon R. {{img:file.png|alt}} shows a screenshot from /assets/docs when the file exists.
export const groups = [
  { id: "start", en: "Getting started", vi: "Bắt đầu" },
  { id: "features", en: "Features", vi: "Tính năng" },
  { id: "help", en: "Help", vi: "Hỗ trợ" },
];

export const pages = [
  { slug: "index", group: "start",
    en: { title: "Introduction", desc: "Wagon R documentation: a free, open-source local web dev stack for Windows.", body: `
<h1>Wagon R documentation</h1>
<p class="lede">Wagon R is a free, open-source (MIT) local web development stack for Windows. It installs and runs Apache, Nginx, PHP, MySQL, Redis and Mailpit for you, gives every project a <code>.test</code> domain, and keeps everything inside one folder.</p>
{{img:main-window.png|Wagon R main window with services running}}
<p>It is self-contained: it downloads official server builds and does not need any other stack installed. It is built with Rust, Tauri v2 and React, so the app itself is small and starts fast.</p>
<h2>Start here</h2>
<div class="cards">
<a href="/docs/install"><b>Installation</b><span>Download, install and set up the stack.</span></a>
<a href="/docs/quick-start"><b>Your first project</b><span>Create a site and open it at <code>name.test</code>.</span></a>
<a href="/docs/operations"><b>Basic usage</b><span>Start, stop, the tray menu and daily tips.</span></a>
</div>
<h2>Privacy</h2>
<p>No telemetry, no account, no ads. Wagon R goes online only to download server builds.</p>
<h2>About</h2>
<p>Wagon R is made by <a href="https://github.com/leotrinh">Leo</a>. Source code: <a href="https://github.com/leotrinh/wagon-r">github.com/leotrinh/wagon-r</a>.</p>` },
    vi: { title: "Giới thiệu", body: `
<h1>Tài liệu Wagon R</h1>
<p class="lede">Wagon R là bộ công cụ web dev local miễn phí, mã nguồn mở (MIT) cho Windows. Nó cài và chạy Apache, Nginx, PHP, MySQL, Redis và Mailpit cho bạn, cấp cho mỗi dự án một tên miền <code>.test</code>, và giữ mọi thứ trong một thư mục.</p>
{{img:main-window.png|Cửa sổ chính Wagon R với các dịch vụ đang chạy}}
<p>Wagon R khép kín: nó tải bản server chính thức và không cần cài stack nào khác. Ứng dụng viết bằng Rust, Tauri v2 và React nên nhỏ gọn, khởi động nhanh.</p>
<h2>Bắt đầu từ đây</h2>
<div class="cards">
<a href="/docs/install"><b>Cài đặt</b><span>Tải, cài và thiết lập stack.</span></a>
<a href="/docs/quick-start"><b>Dự án đầu tiên</b><span>Tạo site và mở tại <code>ten.test</code>.</span></a>
<a href="/docs/operations"><b>Sử dụng cơ bản</b><span>Bật, tắt, menu khay và mẹo hằng ngày.</span></a>
</div>
<h2>Quyền riêng tư</h2>
<p>Không telemetry, không tài khoản, không quảng cáo. Wagon R chỉ lên mạng để tải bản server.</p>
<h2>Tác giả</h2>
<p>Wagon R do <a href="https://github.com/leotrinh">Leo</a> làm. Mã nguồn: <a href="https://github.com/leotrinh/wagon-r">github.com/leotrinh/wagon-r</a>.</p>` } },

  { slug: "install", group: "start",
    en: { title: "Installation", desc: "Install Wagon R on Windows.", body: `
<h1>Installation</h1>
<ol class="steps">
<li><b>Download</b> the installer from <a href="https://github.com/leotrinh/wagon-r/releases/latest">GitHub releases</a> (<code>Wagon_R_0.1.0_x64-setup.exe</code>, about 2.8 MB).</li>
<li><b>Run it</b> and choose an install folder. All data — server builds, sites, databases — lives in this folder, so pick a drive with space.</li>
<li><b>Open Wagon R</b> and click <b>Install stack</b>. Pick the versions you want; Wagon R downloads the official builds.</li>
</ol>
{{img:install-stack.png|Install stack with version choices}}
<h2>What can be installed</h2>
<table><thead><tr><th>Service</th><th>Versions</th></tr></thead><tbody>
<tr><td>Apache</td><td>official build</td></tr>
<tr><td>Nginx</td><td>official build</td></tr>
<tr><td>PHP</td><td>7.4, 8.2, 8.3 (FastCGI, shared by Apache and Nginx)</td></tr>
<tr><td>MySQL</td><td>8.0, 8.4</td></tr>
<tr><td>Redis</td><td>official build</td></tr>
<tr><td>Mailpit</td><td>official build</td></tr>
</tbody></table>
<p class="note">Windows may ask for permission when Wagon R updates the hosts file or trusts the local HTTPS certificate. That is expected.</p>
<h2>Moving or uninstalling</h2>
<p>Because everything is in the install folder, the setup is portable. To remove Wagon R, uninstall it from Windows Settings; back up your sites and databases in the install folder first if you want to keep them.</p>` },
    vi: { title: "Cài đặt", body: `
<h1>Cài đặt</h1>
<ol class="steps">
<li><b>Tải</b> bộ cài từ <a href="https://github.com/leotrinh/wagon-r/releases/latest">GitHub releases</a> (<code>Wagon_R_0.1.0_x64-setup.exe</code>, khoảng 2.8 MB).</li>
<li><b>Chạy</b> và chọn thư mục cài. Mọi dữ liệu — bản server, site, database — nằm trong thư mục này, nên chọn ổ còn nhiều chỗ.</li>
<li><b>Mở Wagon R</b> và bấm <b>Install stack</b>. Chọn phiên bản cần dùng; Wagon R tải bản chính thức về.</li>
</ol>
{{img:install-stack.png|Install stack với các lựa chọn phiên bản}}
<h2>Có thể cài những gì</h2>
<table><thead><tr><th>Dịch vụ</th><th>Phiên bản</th></tr></thead><tbody>
<tr><td>Apache</td><td>bản chính thức</td></tr>
<tr><td>Nginx</td><td>bản chính thức</td></tr>
<tr><td>PHP</td><td>7.4, 8.2, 8.3 (FastCGI, dùng chung cho Apache và Nginx)</td></tr>
<tr><td>MySQL</td><td>8.0, 8.4</td></tr>
<tr><td>Redis</td><td>bản chính thức</td></tr>
<tr><td>Mailpit</td><td>bản chính thức</td></tr>
</tbody></table>
<p class="note">Windows có thể hỏi quyền khi Wagon R cập nhật file hosts hoặc tin cậy chứng chỉ HTTPS local. Đó là bình thường.</p>
<h2>Di chuyển hoặc gỡ cài đặt</h2>
<p>Vì mọi thứ nằm trong thư mục cài nên bộ cài di động được. Muốn gỡ, gỡ Wagon R trong Windows Settings; nếu cần giữ site và database thì sao lưu thư mục cài trước.</p>` } },

  { slug: "quick-start", group: "start",
    en: { title: "Your first project", desc: "Create a PHP, WordPress or Laravel site in Wagon R.", body: `
<h1>Your first project</h1>
<ol class="steps">
<li>Click <b>Start All</b> so the web server, PHP and MySQL are running.</li>
<li>Click <b>New site</b>. Choose a type — <b>PHP</b>, <b>HTML</b>, <b>WordPress</b> or <b>Laravel</b> — give it a name, and tick the option to create a database if the project needs one.</li>
<li>Open <code>http://name.test</code> in your browser. Wagon R has already created the virtual host and the hosts-file entry.</li>
</ol>
{{img:new-site.png|New site wizard}}
<h2>Existing projects</h2>
<p>Any folder in your sites folder becomes <code>folder.test</code> automatically: vhosts and the hosts file are kept in sync. Each site has shortcuts to open its folder and its database.</p>
<p>Next: <a href="/docs/https">turn on HTTPS</a> for the site.</p>` },
    vi: { title: "Dự án đầu tiên", body: `
<h1>Dự án đầu tiên</h1>
<ol class="steps">
<li>Bấm <b>Start All</b> để web server, PHP và MySQL chạy.</li>
<li>Bấm <b>New site</b>. Chọn loại — <b>PHP</b>, <b>HTML</b>, <b>WordPress</b> hoặc <b>Laravel</b> — đặt tên, và tick tạo database nếu dự án cần.</li>
<li>Mở <code>http://ten.test</code> trên trình duyệt. Wagon R đã tạo sẵn virtual host và dòng trong file hosts.</li>
</ol>
{{img:new-site.png|Trình tạo site mới}}
<h2>Dự án có sẵn</h2>
<p>Mọi thư mục trong thư mục sites tự thành <code>thu-muc.test</code>: vhost và file hosts luôn được đồng bộ. Mỗi site có lối tắt mở thư mục và mở database.</p>
<p>Tiếp theo: <a href="/docs/https">bật HTTPS</a> cho site.</p>` } },

  { slug: "operations", group: "start",
    en: { title: "Basic usage", desc: "Start, stop, tray menu and everyday tips.", body: `
<h1>Basic usage</h1>
<h2>Start and stop</h2>
<p>Each service has its own start, stop and restart. <b>Start All</b> brings up the whole stack in one click. The same controls are in the tray menu, so you can close the window and keep working.</p>
{{img:tray.png|Wagon R tray menu}}
<h2>Autostart</h2>
<p>Turn on autostart to launch Wagon R with Windows.</p>
<h2>Theme and language</h2>
<p>Switch between light and dark in one click. The interface is available in English and Vietnamese.</p>
{{img:settings.png|Settings}}
<h2>Tips</h2>
<ul>
<li>If a service will not start, check <a href="/docs/ports-logs">port conflicts and logs</a> first.</li>
<li>Test email safely: everything sent with PHP <code>mail()</code> lands in <a href="/docs/mail">Mailpit</a>.</li>
</ul>` },
    vi: { title: "Sử dụng cơ bản", body: `
<h1>Sử dụng cơ bản</h1>
<h2>Bật và tắt</h2>
<p>Mỗi dịch vụ có nút bật, tắt, khởi động lại riêng. <b>Start All</b> bật cả stack bằng một cú nhấp. Các nút này cũng có trong menu khay, nên có thể đóng cửa sổ mà vẫn làm việc.</p>
{{img:tray.png|Menu khay của Wagon R}}
<h2>Tự khởi động</h2>
<p>Bật autostart để Wagon R chạy cùng Windows.</p>
<h2>Giao diện và ngôn ngữ</h2>
<p>Đổi sáng/tối bằng một cú nhấp. Giao diện có tiếng Anh và tiếng Việt.</p>
{{img:settings.png|Cài đặt}}
<h2>Mẹo</h2>
<ul>
<li>Dịch vụ không chạy? Xem <a href="/docs/ports-logs">xung đột cổng và log</a> trước.</li>
<li>Thử email an toàn: mọi mail gửi bằng PHP <code>mail()</code> đều vào <a href="/docs/mail">Mailpit</a>.</li>
</ul>` } },

  { slug: "pretty-urls", group: "features",
    en: { title: "Pretty URLs (.test)", desc: "Automatic .test domains in Wagon R.", body: `
<h1>Pretty URLs</h1>
<p>Every project folder gets its own domain: <code>blog</code> becomes <code>blog.test</code>. Wagon R writes the virtual host and adds the hosts-file entry for you, and removes them when the folder goes away.</p>
{{img:sites.png|Sites list with .test domains}}
<p>Works with both Apache and Nginx; PHP runs through FastCGI shared by both.</p>` },
    vi: { title: "URL đẹp (.test)", body: `
<h1>URL đẹp</h1>
<p>Mỗi thư mục dự án có tên miền riêng: <code>blog</code> thành <code>blog.test</code>. Wagon R tự ghi virtual host và thêm dòng vào file hosts, và gỡ đi khi thư mục không còn.</p>
{{img:sites.png|Danh sách site với tên miền .test}}
<p>Chạy được với cả Apache và Nginx; PHP chạy qua FastCGI dùng chung.</p>` } },

  { slug: "https", group: "features",
    en: { title: "Auto SSL (HTTPS)", desc: "One-click HTTPS for local sites with mkcert.", body: `
<h1>Auto SSL</h1>
<p>Turn on HTTPS for a site in one click and open <code>https://name.test</code> without browser warnings. Wagon R uses <a href="https://github.com/FiloSottile/mkcert">mkcert</a> to create a local certificate authority that your machine trusts.</p>
<p class="note">The first time, Windows asks you to trust the local certificate authority. Accept it once.</p>` },
    vi: { title: "SSL tự động (HTTPS)", body: `
<h1>SSL tự động</h1>
<p>Bật HTTPS cho site bằng một cú nhấp và mở <code>https://ten.test</code> mà không bị trình duyệt cảnh báo. Wagon R dùng <a href="https://github.com/FiloSottile/mkcert">mkcert</a> tạo một CA local được máy bạn tin cậy.</p>
<p class="note">Lần đầu, Windows sẽ hỏi có tin cậy CA local không. Đồng ý một lần là xong.</p>` } },

  { slug: "php", group: "features",
    en: { title: "PHP versions", desc: "PHP 7.4, 8.2 and 8.3 in Wagon R.", body: `
<h1>PHP versions</h1>
<p>Wagon R can install PHP 7.4, 8.2 and 8.3. PHP runs as FastCGI and is shared by Apache and Nginx, so switching web server does not change your PHP setup.</p>
<div class="soon-box"><b>In progress</b><p>Full editing of <code>php.ini</code>, <code>my.ini</code>, httpd and nginx config inside the app, and a PHP extension manager that finds and installs extensions such as ionCube, Xdebug, MongoDB and Redis.</p></div>` },
    vi: { title: "Phiên bản PHP", body: `
<h1>Phiên bản PHP</h1>
<p>Wagon R cài được PHP 7.4, 8.2 và 8.3. PHP chạy dạng FastCGI, dùng chung cho Apache và Nginx, nên đổi web server không ảnh hưởng thiết lập PHP.</p>
<div class="soon-box"><b>Đang phát triển</b><p>Chỉnh sửa đầy đủ <code>php.ini</code>, <code>my.ini</code>, cấu hình httpd và nginx ngay trong app, và trình quản lý extension PHP tự tìm và cài ionCube, Xdebug, MongoDB, Redis…</p></div>` } },

  { slug: "database", group: "features",
    en: { title: "Databases", desc: "MySQL, Adminer and importing data.", body: `
<h1>Databases</h1>
<p>MySQL 8.0 or 8.4 runs alongside your sites. The New site wizard can create a database for a project.</p>
<h2>Built-in Adminer</h2>
<p>Every site has an <b>open DB</b> shortcut that opens its database in the built-in Adminer manager — no separate tool needed.</p>
{{img:adminer.png|Built-in Adminer database manager}}
<h2>Import from another stack</h2>
<p>Wagon R can import MySQL data from another local stack. The data is <b>copied</b>; the original stays untouched.</p>
<h2>Redis</h2>
<p>Redis is available as a service you start and stop like the others.</p>` },
    vi: { title: "Cơ sở dữ liệu", body: `
<h1>Cơ sở dữ liệu</h1>
<p>MySQL 8.0 hoặc 8.4 chạy cùng các site. Trình tạo site mới có thể tạo sẵn database cho dự án.</p>
<h2>Adminer tích hợp</h2>
<p>Mỗi site có lối tắt <b>open DB</b> mở database bằng Adminer tích hợp — không cần công cụ riêng.</p>
{{img:adminer.png|Trình quản lý database Adminer tích hợp}}
<h2>Nhập từ stack khác</h2>
<p>Wagon R nhập được dữ liệu MySQL từ stack local khác. Dữ liệu được <b>sao chép</b>; bản gốc giữ nguyên.</p>
<h2>Redis</h2>
<p>Redis là một dịch vụ, bật tắt như các dịch vụ khác.</p>` } },

  { slug: "mail", group: "features",
    en: { title: "Mailpit", desc: "Catch every email sent from PHP.", body: `
<h1>Mailpit</h1>
<p>Wagon R points PHP <code>mail()</code> at Mailpit, so emails your app sends are caught locally instead of reaching real inboxes. Open Mailpit to read them, including HTML and attachments.</p>
{{img:mailpit.png|Mailpit with a caught email}}` },
    vi: { title: "Mailpit", body: `
<h1>Mailpit</h1>
<p>Wagon R trỏ PHP <code>mail()</code> vào Mailpit, nên mail ứng dụng gửi đi được giữ lại ở máy thay vì tới hộp thư thật. Mở Mailpit để đọc, kể cả HTML và file đính kèm.</p>
{{img:mailpit.png|Mailpit với một mail đã bắt}}` } },

  { slug: "ports-logs", group: "features",
    en: { title: "Ports & logs", desc: "Port-conflict detection and live logs.", body: `
<h1>Ports &amp; logs</h1>
<h2>Port conflicts</h2>
<p>When a port such as 80, 443 or 3306 is already taken, Wagon R tells you which process and PID holds it, so you know what to close.</p>
{{img:port-conflict.png|Port conflict showing process and PID}}
<h2>Live log viewer</h2>
<p>Follow service logs live inside the app while you debug.</p>
{{img:logs.png|Live log viewer}}` },
    vi: { title: "Cổng & log", body: `
<h1>Cổng &amp; log</h1>
<h2>Xung đột cổng</h2>
<p>Khi một cổng như 80, 443 hay 3306 đã bị chiếm, Wagon R cho biết tiến trình và PID nào đang giữ, để bạn biết cần tắt gì.</p>
{{img:port-conflict.png|Xung đột cổng hiện tiến trình và PID}}
<h2>Xem log trực tiếp</h2>
<p>Theo dõi log dịch vụ trực tiếp trong app khi debug.</p>
{{img:logs.png|Trình xem log trực tiếp}}` } },

  { slug: "portable", group: "features",
    en: { title: "Portable", desc: "All data in one folder.", body: `
<h1>Portable</h1>
<p>Server builds, configuration, sites and databases all live in the folder you installed Wagon R to. Back it up or move it as one folder. Nothing is spread across your system apart from the hosts-file entries and the trusted local certificate.</p>` },
    vi: { title: "Di động", body: `
<h1>Di động</h1>
<p>Bản server, cấu hình, site và database đều nằm trong thư mục cài Wagon R. Sao lưu hay di chuyển chỉ cần một thư mục. Ngoài các dòng trong file hosts và chứng chỉ local đã tin cậy, không có gì rải rác trên hệ thống.</p>` } },

  { slug: "faq", group: "help",
    en: { title: "FAQ", desc: "Frequently asked questions about Wagon R.", body: `
<h1>FAQ</h1>
<details open><summary>Is Wagon R free?</summary><p>Yes. It is open source under the MIT license.</p></details>
<details><summary>Do I need Laragon or XAMPP installed?</summary><p>No. Wagon R is self-contained and downloads its own official server builds.</p></details>
<details><summary>Does it collect data?</summary><p>No telemetry, no account, no ads. It goes online only to download server builds.</p></details>
<details><summary>A service won't start.</summary><p>Usually another program holds the port. Wagon R shows the process and PID; close it or stop that service, then try again. Check the live logs for details.</p></details>
<details><summary>Can I keep my databases from another stack?</summary><p>Yes, import them. The data is copied, not moved.</p></details>
<details><summary>macOS or Linux?</summary><p>Wagon R is for Windows.</p></details>
<h2>Still stuck?</h2>
<p><a href="https://github.com/leotrinh/wagon-r/issues">Search issues</a>, <a href="https://github.com/leotrinh/wagon-r/issues/new">report a bug</a>, or use the <a href="/#contact">contact form</a>.</p>` },
    vi: { title: "Câu hỏi thường gặp", body: `
<h1>Câu hỏi thường gặp</h1>
<details open><summary>Wagon R có miễn phí không?</summary><p>Có. Mã nguồn mở, giấy phép MIT.</p></details>
<details><summary>Có cần cài Laragon hay XAMPP không?</summary><p>Không. Wagon R khép kín và tự tải bản server chính thức.</p></details>
<details><summary>Có thu thập dữ liệu không?</summary><p>Không telemetry, không tài khoản, không quảng cáo. Chỉ lên mạng để tải bản server.</p></details>
<details><summary>Dịch vụ không chạy.</summary><p>Thường do chương trình khác chiếm cổng. Wagon R hiện tiến trình và PID; tắt nó hoặc dừng dịch vụ đó rồi thử lại. Xem log trực tiếp để biết thêm.</p></details>
<details><summary>Giữ được database từ stack khác không?</summary><p>Được, hãy nhập vào. Dữ liệu được sao chép, không di chuyển.</p></details>
<details><summary>Có bản macOS hay Linux không?</summary><p>Wagon R dành cho Windows.</p></details>
<h2>Vẫn chưa được?</h2>
<p><a href="https://github.com/leotrinh/wagon-r/issues">Tìm issue</a>, <a href="https://github.com/leotrinh/wagon-r/issues/new">báo lỗi</a>, hoặc dùng <a href="/#contact">form liên hệ</a>.</p>` } },
];
