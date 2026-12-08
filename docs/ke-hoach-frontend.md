# TBAgri website — Kế hoạch Bước 1: Frontend

> **Trạng thái:** Bước 1 (frontend) **đã dựng xong**. Lead form đang gửi giả lập, chờ nối backend ở bước sau.
> Thiết kế gốc: `TBAgri_website_landingpage_view_compressed.pdf` (1 trang, ảnh 2500×14883, tiếng Tây Ban Nha).

## Bối cảnh
TBAgri cần một website vừa để bán hàng, vừa để xây dựng uy tín cho thị trường lúa gạo Cuba. Website dựng theo thiết kế có sẵn, tông màu xanh navy và xanh lá.

Yêu cầu bắt buộc:
- URL đổi được.
- Các nút liên kết với nhau, chuyển trang mượt.
- Mọi nút CTA dẫn về một lead form tự dựng.
- Có lead form và thông tin công ty.

Các lựa chọn đã chốt:
- Nhiều trang riêng, chuyển trang mượt.
- Cắt ảnh tạm từ thiết kế.
- Song ngữ Tây Ban Nha (ES) và Anh (EN).
- Lead form chỉ làm giao diện, nối backend ở bước sau.

## Stack
- **Astro 5**: site tĩnh nhiều trang, viết bằng CSS thuần với biến màu chung, không dùng framework UI.
- **Chuyển trang mượt**: `<ClientRouter />` (View Transitions) của Astro.
- **i18n**: dùng routing có sẵn của Astro.
  - `es` là mặc định, không có tiền tố.
  - `en` nằm dưới `/en/`.
- **JS nhỏ phía trình duyệt** cho các phần:
  - menu mobile
  - carousel
  - tab đánh số
  - accordion
  - kiểm tra form
- **Font** qua `@fontsource`:
  - Montserrat cho chữ thường.
  - Domine (serif đậm) cho tiêu đề.
- **`sharp`** (dev dependency) để cắt ảnh từ thiết kế.

## Cấu trúc trang và URL
| ES | EN | Nội dung |
|---|---|---|
| `/` | `/en/` | Toàn bộ layout như thiết kế. Đây là trang bán hàng chính. |
| `/introduccion` | `/en/introduction` | Hero, "socio estratégico", 3 nhóm đối tượng, Solución integral (vòng 12 bước), Filosofía, Modelo de servicio |
| `/productos` | `/en/products` | Semillas, Insumos, Mecanización, Postcosecha (8 bước + tab Secado/Empaque/Molienda/Almacenes), Tecnologías digitales |
| `/nuestras-tiendas` | `/en/our-stores` | *Thiết kế chưa có mục này.* Dựng trang đơn giản: địa chỉ La Habana, bản đồ nhúng, giờ mở cửa (placeholder) |
| `/contacto` | `/en/contact` | Beneficio y contacto (accordion), Invitación a colaborar, **lead form**, thông tin công ty đầy đủ |

## Lead form và CTA
- Component `LeadForm.astro` đặt ở cuối mọi trang, có id `#formulario`. Trên `/contacto`, form là nội dung chính.
- Các nút CTA sau cuộn mượt tới `#formulario` trên trang hiện tại:
  - "Contáctanos"
  - "Contáctenos para una consulta y un presupuesto"
  - "Contáctenos ahora"
  - Icon WhatsApp
- Nút trên header dẫn tới `/contacto#formulario`.
- Các trường của form:
  - Nombre (bắt buộc)
  - Empresa/Cooperativa
  - Tipo de cliente: Agricultor / Autoridad / Empresa / Cooperativa
  - Teléfono/WhatsApp (bắt buộc)
  - Email
  - Provincia
  - Interés (chọn nhiều): Insumos, Maquinaria, Poscosecha, Digitalización, Asistencia técnica, Paquete integral
  - Mensaje
  - Ô đồng ý (consent)
- Form kiểm tra dữ liệu ngay trên trình duyệt, có trạng thái "đang gửi" và thông báo gửi thành công giả lập.
- Toàn bộ phần gửi dữ liệu nằm trong hàm `submitLead(data)` ở `src/scripts/lead.ts`. Khi làm backend, chỉ cần thay hàm này.

## Thông tin công ty (footer và /contacto)
- TB AGRI AGRICULTURE CORPORATION
- Calle 32, #308, entre 3ra y 5ta, Miramar, municipio Playa, La Habana, Cuba
- tbagri@thaibinh.com.vn
- +53 5050 9999
- WhatsApp, Facebook (link tạm)
- Các link About
- Footer có menu đầy đủ và dòng © kèm năm hiện tại.

## Cấu trúc thư mục
```
src/
  layouts/BaseLayout.astro      # <head>, SEO meta, hreflang, ClientRouter, Header, Footer, LeadForm
  components/
    Header.astro                # logo, menu, nút cờ ES/EN, menu mobile, đánh dấu trang đang xem
    Footer.astro  LeadForm.astro  CtaButton.astro  SectionTitle.astro
    sections/                   # mỗi khối thiết kế là 1 component, dùng chung giữa các trang
      Hero, Partner, AudienceCards, CycleWheel, Philosophy (carousel), ServiceModel,
      ProductBanner, ProductGroups (tab 1–6), SeedsInputs (tab 1–5), Mechanization (carousel),
      PostHarvest (8 bước + tab), Digital, Benefits (accordion), Collaborate
  i18n/es.ts  en.ts  utils.ts   # toàn bộ chữ trên trang + bảng slug từng ngôn ngữ
  pages/  index, introduccion, productos, nuestras-tiendas, contacto (.astro)
  pages/en/  index, introduction, products, our-stores, contact (.astro)
  scripts/  nav.ts carousel.ts tabs.ts accordion.ts lead.ts
  styles/  tokens.css  global.css
public/images/                  # ảnh cắt từ thiết kế (.webp)
tools/crop-design.mjs           # giải mã ảnh trong PDF rồi cắt ra theo toạ độ
```

Màu chủ đạo:

| Màu | Mã |
|---|---|
| Navy | `#0c3b7f` |
| Xanh lá | `#5bb947` |
| Nền xanh nhạt | `#d3ebc4` |
| Xanh trời | `#dbeefb` |

## Ghi chú triển khai
### Ảnh
- `tools/crop-design.mjs` cắt ảnh như sau:
  1. Giải nén ảnh RGB trong PDF (FlateDecode + predictor 2).
  2. Dùng `sharp` cắt từng vùng: ảnh tròn ở hero, 3 ảnh đối tượng, bao sản phẩm, máy móc, nông dân…
  3. Xuất ra file `.webp`.
- Icon đơn giản (12 bước, modelo de servicio) vẽ lại bằng SVG inline.
- Ảnh cắt chỉ dùng tạm. Sau này thay bằng ảnh gốc, giữ nguyên tên file.

### Vòng 12 bước
- Desktop: dựng bằng SVG từ dữ liệu.
- Mobile: chuyển thành lưới hoặc danh sách để đọc được.

### Responsive
Thiết kế chỉ có bản desktop, khung nội dung rộng khoảng 925–1100px. Sẽ tự thêm breakpoint cho tablet và mobile, kèm menu hamburger.

### Lỗi chữ trong thiết kế sẽ sửa
| Trong thiết kế | Sửa thành |
|---|---|
| "PRODUCTORESPOR" | "PRODUCTORES POR" |
| "EQUITTTPOS" | "EQUIPOS" |
| "mecá nico" | "mecánico" |
| Accordion lặp "PARA LAS AUTORIDADES" 3 lần | Agricultores / Autoridades / Empresas / Cooperativas |

### Nội dung còn thiếu và bản dịch
- Tab 2–6 (Semillas) và tab 2–5 (Insumos): thiết kế chỉ có nội dung tab 1. Các tab còn lại điền placeholder và đánh dấu `TODO`.
- Bản tiếng Anh do Claude dịch nháp, cần duyệt lại.

### SEO cơ bản
- `title` và description cho từng trang
- Open Graph
- `hreflang` es/en
- Sitemap (`@astrojs/sitemap`)
- Favicon lấy từ logo

### Thêm vào repo
- `.gitignore`
- `README.md` hướng dẫn `npm install` / `npm run dev` / `npm run build`

## Thứ tự làm
1. Khởi tạo dự án Astro: `package.json`, cấu hình i18n và sitemap, `tokens.css`.
2. Viết `crop-design.mjs` và xuất ảnh vào `public/images/`.
3. Dựng BaseLayout, Header, Footer, LeadForm, CtaButton.
4. Dựng các section theo thứ tự thiết kế, rồi ghép trang chủ `/`.
5. Ghép 4 trang con ES, sau đó làm các trang EN.
6. Viết các script tương tác và kiểm tra responsive.
7. Commit và push lên `main`.

## Kiểm tra
- `npm run build` chạy không lỗi.
- Chạy `npm run dev`, rồi kiểm tra trên trình duyệt:
  - So từng section của trang chủ với thiết kế ở độ rộng 1280px.
  - Xem ở 375px và 768px: không có cuộn ngang.
  - Bấm mọi link menu ES/EN: URL đổi, chuyển trang mượt, nút cờ giữ đúng trang tương ứng.
  - Mọi nút CTA dẫn tới `#formulario`.
  - Form báo lỗi khi bỏ trống trường bắt buộc, và báo thành công khi nhập hợp lệ.
  - Carousel, tab số, accordion và tab Postcosecha hoạt động.
  - Console không có lỗi.

## Để sau (ngoài Bước 1)
- Backend cho lead form (API / Google Sheet / email)
- Ảnh gốc chất lượng cao
- Nội dung thật cho các tab placeholder
- Duyệt bản dịch tiếng Anh
- Deploy
