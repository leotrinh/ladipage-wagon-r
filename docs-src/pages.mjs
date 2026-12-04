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
<p class="lede">Wagon R is a free, open-source (MIT) local web development stack for Windows. It installs and runs Apache, Nginx, PHP, MySQL, Redis and Mailpit for you, gives every project a <code>.wgt</code> domain, and keeps everything inside one folder.</p>
{{img:main-window.png|Wagon R main window with services running}}
<p>It is self-contained: it downloads official server builds and does not need any other stack installed. It is built with Rust, Tauri v2 and React, so the app itself is small and starts fast.</p>
<h2>Start here</h2>
<div class="cards">
<a href="/docs/install"><b>Installation</b><span>Download, install and set up the stack.</span></a>
<a href="/docs/quick-start"><b>Your first project</b><span>Create a site and open it at <code>name.wgt</code>.</span></a>
<a href="/docs/operations"><b>Basic usage</b><span>Start, stop, the tray menu and daily tips.</span></a>
</div>
<h2>Privacy</h2>
<p>No telemetry, no account, no ads. Wagon R goes online only to download server builds.</p>
<h2>About</h2>
<p>Wagon R is made by <a href="https://github.com/leotrinh">Leo</a>. Source code: <a href="https://github.com/leotrinh/wagon-r">github.com/leotrinh/wagon-r</a>.</p>` },
    vi: { title: "Giới thiệu", body: `
<h1>Tài liệu Wagon R</h1>
<p class="lede">Wagon R là bộ công cụ web dev local miễn phí, mã nguồn mở (MIT) cho Windows. Nó cài và chạy Apache, Nginx, PHP, MySQL, Redis và Mailpit cho bạn, cấp cho mỗi dự án một tên miền <code>.wgt</code>, và giữ mọi thứ trong một thư mục.</p>
{{img:main-window.png|Cửa sổ chính Wagon R với các dịch vụ đang chạy}}
<p>Wagon R khép kín: nó tải bản server chính thức và không cần cài stack nào khác. Ứng dụng viết bằng Rust, Tauri v2 và React nên nhỏ gọn, khởi động nhanh.</p>
<h2>Bắt đầu từ đây</h2>
<div class="cards">
<a href="/docs/install"><b>Cài đặt</b><span>Tải, cài và thiết lập stack.</span></a>
<a href="/docs/quick-start"><b>Dự án đầu tiên</b><span>Tạo site và mở tại <code>ten.wgt</code>.</span></a>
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
<li><b>Download</b> the installer from <a href="https://github.com/leotrinh/wagon-r/releases/latest">GitHub releases</a> (<code>Wagon_R_0.4.0_x64-setup.exe</code>).</li>
<li><b>Run it</b> and choose an install folder you own, for example <code>D:\\WagonR</code>.</li>
<li><b>Open Wagon R</b> and click <b>Install stack</b>, or pick versions yourself in <b>Packages</b> (click <b>Install</b> next to a version). Wagon R downloads the official builds.</li>
</ol>
<h2>Your Home folder</h2>
<p>Wagon R keeps everything in one <b>Home</b> folder: <code>bin</code>, <code>www</code>, <code>data</code>, <code>etc</code>, <code>logs</code> and <code>wagon-r.json</code>. Your projects go in <code>www</code>. Its path is saved once in <code>%APPDATA%\\dev.leotrinh.wagonr\\home.json</code>, and every way of running Wagon R — the installed app, a bare <code>wagon-r.exe</code> or a future Microsoft Store build — reads that same file.</p>
<ul>
<li><b>First start:</b> if the folder you chose in the installer already holds Wagon R data, it becomes Home automatically (so does an old <code>%USERPROFILE%\\WagonR</code> from v0.1.0). Otherwise Wagon R asks once: <i>Where should Wagon R live?</i> It suggests the install folder when it is your own folder, else <code>%USERPROFILE%\\WagonR</code>.</li>
<li><b>Change later:</b> <b>Settings → General → Home folder</b>. <b>Move data here</b> copies everything and keeps the old folder; <b>Switch to this folder</b> uses the folder as it is. Both stop services first. Program Files, AppData and Windows folders are refused.</li>
<li><b>Portable mode:</b> put an empty <code>portable.flag</code> next to <code>wagon-r.exe</code> and Home is that folder.</li>
<li><b>Upgrades</b> keep the saved Home; <b>uninstall</b> keeps the Home folder.</li>
</ul>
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
<h2>Default ports</h2>
<table><thead><tr><th>Service</th><th>Port</th></tr></thead><tbody>
<tr><td>Apache</td><td><code>80</code>, HTTPS <code>443</code></td></tr>
<tr><td>Nginx</td><td><code>8080</code>, HTTPS <code>8443</code></td></tr>
<tr><td>MySQL</td><td><code>3306</code></td></tr>
<tr><td>PHP FastCGI</td><td><code>9071</code></td></tr>
<tr><td>Redis</td><td><code>6379</code></td></tr>
<tr><td>PostgreSQL</td><td><code>5432</code></td></tr>
<tr><td>MongoDB</td><td><code>27017</code></td></tr>
<tr><td>Mailpit</td><td>SMTP <code>1025</code>, web UI <code>8025</code></td></tr>
</tbody></table>
<p>Change them in <b>Settings → Ports</b>.</p>
<h2>Moving or uninstalling</h2>
<p>Because everything is in the install folder, the setup is portable. Uninstalling Wagon R keeps your Home folder, so your sites and databases stay where they are.</p>` },
    vi: { title: "Cài đặt", body: `
<h1>Cài đặt</h1>
<ol class="steps">
<li><b>Tải</b> bộ cài từ <a href="https://github.com/leotrinh/wagon-r/releases/latest">GitHub releases</a> (<code>Wagon_R_0.4.0_x64-setup.exe</code>).</li>
<li><b>Chạy</b> và chọn thư mục cài của bạn, ví dụ <code>D:\\WagonR</code>.</li>
<li><b>Mở Wagon R</b> và bấm <b>Install stack</b>, hoặc tự chọn phiên bản trong <b>Packages</b> (bấm <b>Install</b> cạnh phiên bản). Wagon R tải bản chính thức về.</li>
</ol>
<h2>Thư mục Home</h2>
<p>Wagon R giữ mọi thứ trong một thư mục <b>Home</b>: <code>bin</code>, <code>www</code>, <code>data</code>, <code>etc</code>, <code>logs</code> và <code>wagon-r.json</code>. Dự án đặt trong <code>www</code>. Đường dẫn được lưu một lần trong <code>%APPDATA%\\dev.leotrinh.wagonr\\home.json</code>; mọi cách chạy Wagon R — app đã cài, chạy thẳng <code>wagon-r.exe</code> hay bản Microsoft Store sau này — đều đọc cùng file đó.</p>
<ul>
<li><b>Lần đầu mở:</b> nếu thư mục chọn trong bộ cài đã có dữ liệu Wagon R, nó tự thành Home (thư mục <code>%USERPROFILE%\\WagonR</code> cũ từ v0.1.0 cũng vậy). Nếu không, Wagon R hỏi một lần: <i>Where should Wagon R live?</i> Gợi ý là thư mục cài nếu đó là thư mục của bạn, nếu không thì <code>%USERPROFILE%\\WagonR</code>.</li>
<li><b>Đổi sau:</b> <b>Settings → General → Home folder</b>. <b>Move data here</b> sao chép toàn bộ và giữ thư mục cũ; <b>Switch to this folder</b> dùng thư mục như hiện có. Cả hai đều dừng dịch vụ trước. Không cho chọn Program Files, AppData hay thư mục Windows.</li>
<li><b>Chế độ portable:</b> đặt một file rỗng <code>portable.flag</code> cạnh <code>wagon-r.exe</code> thì Home là thư mục đó.</li>
<li><b>Nâng cấp</b> giữ nguyên Home đã lưu; <b>gỡ cài đặt</b> giữ lại thư mục Home.</li>
</ul>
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
<h2>Cổng mặc định</h2>
<table><thead><tr><th>Dịch vụ</th><th>Cổng</th></tr></thead><tbody>
<tr><td>Apache</td><td><code>80</code>, HTTPS <code>443</code></td></tr>
<tr><td>Nginx</td><td><code>8080</code>, HTTPS <code>8443</code></td></tr>
<tr><td>MySQL</td><td><code>3306</code></td></tr>
<tr><td>PHP FastCGI</td><td><code>9071</code></td></tr>
<tr><td>Redis</td><td><code>6379</code></td></tr>
<tr><td>PostgreSQL</td><td><code>5432</code></td></tr>
<tr><td>MongoDB</td><td><code>27017</code></td></tr>
<tr><td>Mailpit</td><td>SMTP <code>1025</code>, giao diện web <code>8025</code></td></tr>
</tbody></table>
<p>Đổi trong <b>Settings → Ports</b>.</p>
<h2>Di chuyển hoặc gỡ cài đặt</h2>
<p>Vì mọi thứ nằm trong thư mục cài nên bộ cài di động được. Gỡ Wagon R vẫn giữ lại thư mục Home, nên site và database còn nguyên.</p>` } },

  { slug: "quick-start", group: "start",
    en: { title: "Your first project", desc: "Create a PHP, WordPress or Laravel site in Wagon R.", body: `
<h1>Your first project</h1>
<ol class="steps">
<li>Click <b>Start All</b> so the web server, PHP and MySQL are running.</li>
<li>Click <b>New site</b>. Choose a type — <b>PHP</b>, <b>HTML</b>, <b>WordPress</b> or <b>Laravel</b> — give it a name, and tick the option to create a database if the project needs one.</li>
<li>Open <code>http://name.wgt</code> in your browser. Wagon R has already created the virtual host and the hosts-file entry.</li>
</ol>
{{img:new-site.png|New site wizard}}
<h2>Existing projects</h2>
<p>Any folder in your sites folder becomes <code>folder.wgt</code> automatically: vhosts and the hosts file are kept in sync. Each site has shortcuts to open its folder and its database.</p>
<p>Next: <a href="/docs/https">turn on HTTPS</a> for the site.</p>` },
    vi: { title: "Dự án đầu tiên", body: `
<h1>Dự án đầu tiên</h1>
<ol class="steps">
<li>Bấm <b>Start All</b> để web server, PHP và MySQL chạy.</li>
<li>Bấm <b>New site</b>. Chọn loại — <b>PHP</b>, <b>HTML</b>, <b>WordPress</b> hoặc <b>Laravel</b> — đặt tên, và tick tạo database nếu dự án cần.</li>
<li>Mở <code>http://ten.wgt</code> trên trình duyệt. Wagon R đã tạo sẵn virtual host và dòng trong file hosts.</li>
</ol>
{{img:new-site.png|Trình tạo site mới}}
<h2>Dự án có sẵn</h2>
<p>Mọi thư mục trong thư mục sites tự thành <code>thu-muc.wgt</code>: vhost và file hosts luôn được đồng bộ. Mỗi site có lối tắt mở thư mục và mở database.</p>
<p>Tiếp theo: <a href="/docs/https">bật HTTPS</a> cho site.</p>` } },

  { slug: "operations", group: "start",
    en: { title: "Basic usage", desc: "Start, stop, tray menu and everyday tips.", body: `
<h1>Basic usage</h1>
<h2>The window</h2>
<p>The sidebar has eight tabs: <b>Dashboard</b>, <b>Services</b>, <b>Sites</b>, <b>Runtimes</b>, <b>Logs</b>, <b>Config</b>, <b>Tools</b> and <b>Packages</b>. At the bottom are the theme toggle, the EN/VI switch, <b>Settings</b> and <b>About</b>.</p>
<h2>Dashboard</h2>
<p><b>Dashboard</b> is the first page that opens. Four tiles show <b>Services running</b> (with a coloured pip per service), <b>Stack memory</b> (RAM, CPU and a sparkline), <b>Machine memory</b> and <b>Sites</b> (your <code>*.domain</code>). Below are a <b>Memory by service</b> donut and a <b>Memory over time</b> chart for the last 2 minutes. Click the Services tile or <b>Manage services →</b> to open Services; the Sites tile opens Sites.</p>
{{img:dashboard.png|Wagon R Dashboard}}
<h2>Start and stop</h2>
<p>On <b>Services</b>, each service is a card with live RAM and CPU (summed over its whole process tree), a sparkline, a version picker and <b>Start</b> / <b>Restart</b> / <b>Stop</b>. If a service is stopped from outside Wagon R — another stack's "stop all", Task Manager, a shutdown — its card says so and offers <b>Restart</b> and <b>Logs</b>. <b>Start All</b> starts Apache, PHP and MySQL by default; once they all run it is replaced by the red <b>Stop All</b>.</p>
{{img:main-window.png|Services tab with Stop All}}
<h2>Tray menu</h2>
<p>Close the window and Wagon R keeps running in the tray. The tray menu opens the window, controls the services and has <b>About Wagon R</b> and <b>Quit</b>. Only one Wagon R runs at a time: launching it again brings the open window to the front.</p>
<h2>Settings</h2>
<p><b>Settings</b> is a full page with <b>General</b> (autostart and more), <b>Ports</b> and <b>Cloudflare Tunnel</b>. Press <b>Back to app</b> or <kbd>Esc</kbd> to return.</p>
{{img:settings.png|Settings, General}}
<h2>Theme and language</h2>
<p>Switch between light and dark in one click. The interface is available in English and Vietnamese.</p>
<h2>Tips</h2>
<ul>
<li>If a service will not start, check <a href="/docs/ports-logs">port conflicts and logs</a> first.</li>
<li>Test email safely: everything sent with PHP <code>mail()</code> lands in <a href="/docs/mail">Mailpit</a>.</li>
</ul>` },
    vi: { title: "Sử dụng cơ bản", body: `
<h1>Sử dụng cơ bản</h1>
<h2>Cửa sổ</h2>
<p>Thanh bên có tám tab: <b>Dashboard</b>, <b>Services</b>, <b>Sites</b>, <b>Runtimes</b>, <b>Logs</b>, <b>Config</b>, <b>Tools</b> và <b>Packages</b>. Phía dưới là nút đổi giao diện, nút EN/VI, <b>Settings</b> và <b>About</b>.</p>
<h2>Dashboard</h2>
<p><b>Dashboard</b> là trang mở đầu tiên. Bốn ô hiện <b>Services running</b> (mỗi dịch vụ một chấm màu), <b>Stack memory</b> (RAM, CPU và biểu đồ nhỏ), <b>Machine memory</b> và <b>Sites</b> (<code>*.tenmien</code> của bạn). Bên dưới là biểu đồ tròn <b>Memory by service</b> và biểu đồ <b>Memory over time</b> trong 2 phút gần nhất. Bấm ô Services hoặc <b>Manage services →</b> để mở Services; ô Sites mở Sites.</p>
{{img:dashboard.png|Dashboard của Wagon R}}
<h2>Bật và tắt</h2>
<p>Ở <b>Services</b>, mỗi dịch vụ là một thẻ có RAM và CPU trực tiếp (cộng cả cây tiến trình), biểu đồ nhỏ, ô chọn phiên bản và nút <b>Start</b> / <b>Restart</b> / <b>Stop</b>. Nếu dịch vụ bị tắt từ bên ngoài Wagon R — "stop all" của stack khác, Task Manager, tắt máy — thẻ sẽ báo và có nút <b>Restart</b>, <b>Logs</b>. <b>Start All</b> mặc định bật Apache, PHP và MySQL; khi tất cả đã chạy, nút đổi thành <b>Stop All</b> màu đỏ.</p>
{{img:main-window.png|Tab Services với nút Stop All}}
<h2>Menu khay</h2>
<p>Đóng cửa sổ thì Wagon R vẫn chạy dưới khay. Menu khay mở lại cửa sổ, điều khiển dịch vụ, có <b>About Wagon R</b> và <b>Quit</b>. Mỗi lúc chỉ chạy một Wagon R: mở lần nữa sẽ đưa cửa sổ đang mở lên trước.</p>
<h2>Cài đặt</h2>
<p><b>Settings</b> là một trang riêng gồm <b>General</b> (tự khởi động…), <b>Ports</b> và <b>Cloudflare Tunnel</b>. Bấm <b>Back to app</b> hoặc <kbd>Esc</kbd> để quay lại.</p>
{{img:settings.png|Cài đặt, General}}
<h2>Giao diện và ngôn ngữ</h2>
<p>Đổi sáng/tối bằng một cú nhấp. Giao diện có tiếng Anh và tiếng Việt.</p>
<h2>Mẹo</h2>
<ul>
<li>Dịch vụ không chạy? Xem <a href="/docs/ports-logs">xung đột cổng và log</a> trước.</li>
<li>Thử email an toàn: mọi mail gửi bằng PHP <code>mail()</code> đều vào <a href="/docs/mail">Mailpit</a>.</li>
</ul>` } },

  { slug: "pretty-urls", group: "features",
    en: { title: "Pretty URLs (.wgt)", desc: "Automatic .wgt domains in Wagon R, and how to change the domain.", body: `
<h1>Pretty URLs</h1>
<p>Every folder in <code>www</code> inside your Wagon R folder gets its own domain: <code>www\\blog</code> becomes <code>blog.wgt</code>. Wagon R writes the virtual host and adds the hosts-file entry for you, and removes them when the folder goes away.</p>
{{img:sites.png|Sites list with .wgt domains}}
<h2>Search</h2>
<p>The search box in <b>Sites</b> finds a site by name, domain, folder or public URL.</p>
<h2>Change the domain</h2>
<p>New installs use <code>.wgt</code>. Change it in <b>Settings → General → Local development domain</b>: pick <code>.wgt</code> (default), <code>.test</code>, <code>.local</code>, <code>.localhost</code> or type your own. <code>.dev</code> and <code>.app</code> are blocked because browsers force HTTPS on them. <b>Apply to all sites</b> moves every site at once: it rewrites the vhosts, restarts Apache/Nginx, renews the HTTPS certificate, updates the hosts file (Windows asks for admin) and stops public shares. Installs from before v0.4.0 keep their current domain until you change it.</p>
<p>Works with both Apache and Nginx; PHP runs through FastCGI shared by both.</p>` },
    vi: { title: "URL đẹp (.wgt)", body: `
<h1>URL đẹp</h1>
<p>Mỗi thư mục trong <code>www</code> của thư mục Wagon R có tên miền riêng: <code>www\\blog</code> thành <code>blog.wgt</code>. Wagon R tự ghi virtual host và thêm dòng vào file hosts, và gỡ đi khi thư mục không còn.</p>
{{img:sites.png|Danh sách site với tên miền .wgt}}
<h2>Tìm kiếm</h2>
<p>Ô tìm kiếm trong <b>Sites</b> tìm site theo tên, tên miền, thư mục hoặc URL công khai.</p>
<h2>Đổi tên miền</h2>
<p>Bản cài mới dùng <code>.wgt</code>. Đổi trong <b>Settings → General → Local development domain</b>: chọn <code>.wgt</code> (mặc định), <code>.test</code>, <code>.local</code>, <code>.localhost</code> hoặc tự nhập. <code>.dev</code> và <code>.app</code> bị chặn vì trình duyệt luôn ép HTTPS với chúng. <b>Apply to all sites</b> chuyển mọi site cùng lúc: ghi lại vhost, khởi động lại Apache/Nginx, cấp lại chứng chỉ HTTPS, cập nhật file hosts (Windows hỏi quyền admin) và dừng các chia sẻ công khai. Bản cài từ trước v0.4.0 giữ tên miền cũ cho tới khi bạn đổi.</p>
<p>Chạy được với cả Apache và Nginx; PHP chạy qua FastCGI dùng chung.</p>` } },

  { slug: "https", group: "features",
    en: { title: "Auto SSL (HTTPS)", desc: "One-click HTTPS for local sites with mkcert.", body: `
<h1>Auto SSL</h1>
<p>Turn on HTTPS for a site in one click and open <code>https://name.wgt</code> without browser warnings. Wagon R uses <a href="https://github.com/FiloSottile/mkcert">mkcert</a> to create a local certificate authority that your machine trusts.</p>
<p class="note">The first time, Windows asks you to trust the local certificate authority. Accept it once.</p>` },
    vi: { title: "SSL tự động (HTTPS)", body: `
<h1>SSL tự động</h1>
<p>Bật HTTPS cho site bằng một cú nhấp và mở <code>https://ten.wgt</code> mà không bị trình duyệt cảnh báo. Wagon R dùng <a href="https://github.com/FiloSottile/mkcert">mkcert</a> tạo một CA local được máy bạn tin cậy.</p>
<p class="note">Lần đầu, Windows sẽ hỏi có tin cậy CA local không. Đồng ý một lần là xong.</p>` } },

  { slug: "php", group: "features",
    en: { title: "PHP versions", desc: "PHP 7.4, 8.2 and 8.3 in Wagon R.", body: `
<h1>PHP versions</h1>
<p>Wagon R can install PHP 7.4, 8.2 and 8.3. PHP runs as FastCGI and is shared by Apache and Nginx, so switching web server does not change your PHP setup.</p>
<h2>Switch version</h2>
<p>Open <b>Config → PHP</b>. <b>Active PHP</b> shows the current version, with one button per installed version; click one to switch (PHP restarts). Buttons like <b>+ PHP 8.2</b> download more versions from windows.php.net.</p>
{{img:config.png|Config, PHP: active version, php.ini and extensions}}
<h2>Extensions</h2>
<p>Each PHP version has its own extensions. <b>Find &amp; install</b> fetches ionCube, Xdebug, MongoDB, Redis, APCu and others from PECL, xdebug.org and ioncube.com.</p>
<h2>Your own config</h2>
<p>The editors in <b>Config</b> write <code>user.ini</code>, <code>user.conf</code> and <code>user.cnf</code>. These override the configs Wagon R generates and are never overwritten, so your changes survive updates and version switches.</p>
<h2>Performance</h2>
<p>PHP runs as a pool of 4–8 <code>php-cgi</code> workers (based on your CPU cores) on consecutive ports from <code>9071</code>. Apache sends each request to the least busy worker; Nginx uses an upstream. OPcache is on, and file edits still show immediately.</p>` },
    vi: { title: "Phiên bản PHP", body: `
<h1>Phiên bản PHP</h1>
<p>Wagon R cài được PHP 7.4, 8.2 và 8.3. PHP chạy dạng FastCGI, dùng chung cho Apache và Nginx, nên đổi web server không ảnh hưởng thiết lập PHP.</p>
<h2>Đổi phiên bản</h2>
<p>Mở <b>Config → PHP</b>. <b>Active PHP</b> hiện phiên bản đang dùng, mỗi phiên bản đã cài có một nút; bấm để đổi (PHP sẽ khởi động lại). Nút như <b>+ PHP 8.2</b> tải thêm phiên bản từ windows.php.net.</p>
{{img:config.png|Config, PHP: phiên bản đang dùng, php.ini và extension}}
<h2>Extension</h2>
<p>Mỗi phiên bản PHP có extension riêng. <b>Find &amp; install</b> tải ionCube, Xdebug, MongoDB, Redis, APCu… từ PECL, xdebug.org và ioncube.com.</p>
<h2>Cấu hình riêng của bạn</h2>
<p>Các trình sửa trong <b>Config</b> ghi vào <code>user.ini</code>, <code>user.conf</code> và <code>user.cnf</code>. Các file này ghi đè cấu hình Wagon R sinh ra và không bao giờ bị ghi lại, nên thay đổi của bạn còn nguyên khi cập nhật hay đổi phiên bản.</p>
<h2>Hiệu năng</h2>
<p>PHP chạy thành nhóm 4–8 worker <code>php-cgi</code> (tuỳ số nhân CPU) trên các cổng liên tiếp từ <code>9071</code>. Apache gửi mỗi request tới worker rảnh nhất; Nginx dùng upstream. OPcache được bật, sửa file vẫn thấy ngay.</p>` } },

  { slug: "database", group: "features",
    en: { title: "Databases", desc: "MySQL, Adminer and importing data.", body: `
<h1>Databases</h1>
<p>MySQL 8.0 or 8.4 runs alongside your sites. The New site wizard can create a database for a project. MySQL also listens on <code>::1</code>, so connecting to <code>localhost</code> no longer waits about 2 seconds.</p>
<h2>PostgreSQL and MongoDB</h2>
<p>PostgreSQL 18, 17 or 16 and MongoDB 8.2 or 8.0 are optional services: install them from <b>Packages</b> (they are not part of <b>Install stack</b>; pgAdmin, docs and debug symbols are skipped). The first start sets up the data folder:</p>
<ul>
<li><b>PostgreSQL</b> — user <code>postgres</code> with no password (trust, local only), port <code>5432</code>.</li>
<li><b>MongoDB</b> — data in <code>data\\mongodb</code>, port <code>27017</code>.</li>
</ul>
<p>Both listen on <code>127.0.0.1</code> and <code>::1</code> only. Change their ports in <b>Settings → Ports</b>.</p>
<h2>Built-in Adminer</h2>
<p>Every site has an <b>open DB</b> shortcut that opens its database in the built-in Adminer manager — no separate tool needed.</p>
{{img:adminer.png|Built-in Adminer database manager}}
<h2>Import from another stack</h2>
<p>Wagon R can import MySQL data from another local stack. The data is <b>copied</b>; the original stays untouched.</p>
<h2>Redis</h2>
<p>Redis is available as a service you start and stop like the others.</p>
<h2>Import from Laragon or another MySQL</h2>
<p>Open <b>Tools → Import databases from Laragon / another MySQL</b>. Two ways:</p>
<ul>
<li><b>Live dump</b> — Laragon is detected automatically. Enter host, port, user and password, click <b>Load databases</b>, tick the ones you want and <b>Import</b>. Databases that already exist are skipped unless you tick <b>Replace</b> (it asks you to confirm). The source is only read: Wagon R never starts or stops it.</li>
<li><b>Copy the data folder</b> — Wagon R finds Laragon's MySQL data folder. Stop Laragon's MySQL first.</li>
</ul>` },
    vi: { title: "Cơ sở dữ liệu", body: `
<h1>Cơ sở dữ liệu</h1>
<p>MySQL 8.0 hoặc 8.4 chạy cùng các site. Trình tạo site mới có thể tạo sẵn database cho dự án. MySQL lắng nghe cả <code>::1</code>, nên kết nối tới <code>localhost</code> không còn chờ khoảng 2 giây.</p>
<h2>PostgreSQL và MongoDB</h2>
<p>PostgreSQL 18, 17, 16 và MongoDB 8.2, 8.0 là dịch vụ tuỳ chọn: cài trong <b>Packages</b> (không nằm trong <b>Install stack</b>; bỏ qua pgAdmin, tài liệu và debug symbols). Lần bật đầu tiên sẽ khởi tạo thư mục dữ liệu:</p>
<ul>
<li><b>PostgreSQL</b> — user <code>postgres</code> không mật khẩu (trust, chỉ local), cổng <code>5432</code>.</li>
<li><b>MongoDB</b> — dữ liệu ở <code>data\\mongodb</code>, cổng <code>27017</code>.</li>
</ul>
<p>Cả hai chỉ lắng nghe <code>127.0.0.1</code> và <code>::1</code>. Đổi cổng trong <b>Settings → Ports</b>.</p>
<h2>Adminer tích hợp</h2>
<p>Mỗi site có lối tắt <b>open DB</b> mở database bằng Adminer tích hợp — không cần công cụ riêng.</p>
{{img:adminer.png|Trình quản lý database Adminer tích hợp}}
<h2>Nhập từ stack khác</h2>
<p>Wagon R nhập được dữ liệu MySQL từ stack local khác. Dữ liệu được <b>sao chép</b>; bản gốc giữ nguyên.</p>
<h2>Redis</h2>
<p>Redis là một dịch vụ, bật tắt như các dịch vụ khác.</p>
<h2>Nhập từ Laragon hoặc MySQL khác</h2>
<p>Mở <b>Tools → Import databases from Laragon / another MySQL</b>. Có hai cách:</p>
<ul>
<li><b>Dump trực tiếp</b> — Laragon được tự nhận ra. Nhập host, port, user, mật khẩu, bấm <b>Load databases</b>, tick các database cần lấy rồi <b>Import</b>. Database đã có sẽ được bỏ qua, trừ khi tick <b>Replace</b> (có hỏi xác nhận). Nguồn chỉ được đọc: Wagon R không bao giờ bật hay tắt nó.</li>
<li><b>Sao chép thư mục dữ liệu</b> — Wagon R tìm thư mục dữ liệu MySQL của Laragon. Cần tắt MySQL của Laragon trước.</li>
</ul>` } },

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
<p>When a port such as 80, 443 or 3306 is already taken, Wagon R shows the program, its PID and its path. Open its folder, or click <b>Kill</b> (it asks for confirmation first).</p>
{{img:port-conflict.png|Port conflict showing process and PID}}
<p>Ports inside ranges Windows reserves for Hyper-V or WSL are detected too, with a <b>Release reserved ports (admin)</b> button. <b>Tools → Ports</b> lists every listening port.</p>
{{img:tools-ports.png|Tools, Ports in use}}
<h2>Live log viewer</h2>
<p>Follow service logs live inside the app while you debug.</p>
{{img:logs.png|Live log viewer}}` },
    vi: { title: "Cổng & log", body: `
<h1>Cổng &amp; log</h1>
<h2>Xung đột cổng</h2>
<p>Khi một cổng như 80, 443 hay 3306 đã bị chiếm, Wagon R hiện chương trình, PID và đường dẫn của nó. Mở thư mục của nó, hoặc bấm <b>Kill</b> (có hỏi xác nhận trước).</p>
{{img:port-conflict.png|Xung đột cổng hiện tiến trình và PID}}
<p>Cổng nằm trong dải Windows giữ cho Hyper-V hoặc WSL cũng được phát hiện, kèm nút <b>Release reserved ports (admin)</b>. <b>Tools → Ports</b> liệt kê mọi cổng đang lắng nghe.</p>
{{img:tools-ports.png|Tools, các cổng đang dùng}}
<h2>Xem log trực tiếp</h2>
<p>Theo dõi log dịch vụ trực tiếp trong app khi debug.</p>
{{img:logs.png|Trình xem log trực tiếp}}` } },

  { slug: "runtimes", group: "features",
    en: { title: "Node.js and Python", desc: "Side-by-side Node.js and Python versions in Wagon R.", body: `
<h1>Node.js and Python</h1>
<p>The <b>Runtimes</b> menu installs several Node.js LTS versions and Python 3.10–3.15 (with pip) side by side. Click <b>Use</b> to make one active.</p>
<h2>Add to PATH</h2>
<p><b>Add to PATH</b> puts <code>&lt;home&gt;\\bin\\shims</code> first in your user PATH — no admin needed. New terminals then run <code>node</code>, <code>npm</code>, <code>npx</code>, <code>corepack</code>, <code>python</code>, <code>python3</code>, <code>pip</code> and <code>pip3</code> from the active version. If another install comes earlier on PATH, Wagon R warns you.</p>` },
    vi: { title: "Node.js và Python", body: `
<h1>Node.js và Python</h1>
<p>Menu <b>Runtimes</b> cài song song nhiều bản Node.js LTS và Python 3.10–3.15 (kèm pip). Bấm <b>Use</b> để chọn bản đang dùng.</p>
<h2>Thêm vào PATH</h2>
<p><b>Add to PATH</b> đặt <code>&lt;home&gt;\\bin\\shims</code> lên đầu PATH của người dùng — không cần quyền admin. Terminal mở mới sẽ chạy <code>node</code>, <code>npm</code>, <code>npx</code>, <code>corepack</code>, <code>python</code>, <code>python3</code>, <code>pip</code>, <code>pip3</code> từ bản đang dùng. Nếu có bản cài khác đứng trước trên PATH, Wagon R sẽ cảnh báo.</p>` } },

  { slug: "updates", group: "start",
    en: { title: "Updates", desc: "How Wagon R updates itself.", body: `
<h1>Updates</h1>
<p>From v0.4.0, Wagon R checks GitHub when it starts. When a newer release exists it shows <b>Update available</b> with <b>Update now</b>, <b>Later</b> and <b>Skip this version</b>.</p>
<p><b>Update now</b> downloads the release, checks its signature, stops running services, installs and restarts. Your sites, databases and settings are kept.</p>
<div class="soon-box"><b>Note</b><p>Auto-update starts with 0.4.0, so install 0.4.0 by hand once if you have an older version. The installer is not Authenticode-signed yet, so Windows SmartScreen may still ask before it runs.</p></div>` },
    vi: { title: "Cập nhật", body: `
<h1>Cập nhật</h1>
<p>Từ v0.4.0, Wagon R kiểm tra GitHub khi mở. Có bản mới thì hiện <b>Update available</b> với <b>Update now</b>, <b>Later</b> và <b>Skip this version</b>.</p>
<p><b>Update now</b> tải bản mới, kiểm tra chữ ký, dừng các dịch vụ đang chạy, cài rồi khởi động lại. Site, database và cài đặt được giữ nguyên.</p>
<div class="soon-box"><b>Lưu ý</b><p>Tự cập nhật có từ 0.4.0, nên nếu đang dùng bản cũ hơn hãy tự cài 0.4.0 một lần. Bộ cài chưa có chữ ký Authenticode, nên Windows SmartScreen vẫn có thể hỏi trước khi chạy.</p></div>` } },

  { slug: "share", group: "features",
    en: { title: "Share a site", desc: "Share a local site on the internet with Cloudflare Tunnel.", body: `
<h1>Share a site</h1>
<p>Click the cloud button on a site row in <b>Sites</b> to get a public <code>https://….trycloudflare.com</code> address through a Cloudflare quick tunnel. No account needed — handy for showing work to a client or testing webhooks.</p>
<p>Wagon R first asks <i>Make this site public?</i>. Once shared, the public URL is shown under the site's domain.</p>
{{img:sites-share-tunnel.png|A site shared through a Cloudflare quick tunnel}}
<h2>Your own domain</h2>
<p>In <b>Settings → Cloudflare Tunnel</b>, enter a tunnel token, an API token and your domain. Shared sites then get <code>site.yourdomain</code>.</p>
{{img:settings-tunnel.png|Settings, Cloudflare Tunnel}}` },
    vi: { title: "Chia sẻ site", body: `
<h1>Chia sẻ site</h1>
<p>Bấm nút đám mây trên dòng site ở <b>Sites</b> để có địa chỉ công khai <code>https://….trycloudflare.com</code> qua Cloudflare quick tunnel. Không cần tài khoản — tiện cho khách xem thử hay test webhook.</p>
<p>Wagon R hỏi trước <i>Make this site public?</i>. Khi đã chia sẻ, URL công khai hiện ngay dưới tên miền của site.</p>
{{img:sites-share-tunnel.png|Site được chia sẻ qua Cloudflare quick tunnel}}
<h2>Tên miền riêng</h2>
<p>Trong <b>Settings → Cloudflare Tunnel</b>, nhập tunnel token, API token và tên miền. Site chia sẻ sẽ có địa chỉ <code>site.tenmien</code>.</p>
{{img:settings-tunnel.png|Cài đặt, Cloudflare Tunnel}}` } },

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
