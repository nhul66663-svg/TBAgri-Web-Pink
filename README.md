# TBAgri Web

Website bán hàng và giới thiệu của **TB Agri Agriculture Corporation**, đối tác chiến lược của ngành lúa gạo Cuba.
Website song ngữ: Tây Ban Nha (mặc định) và Anh.

- Kế hoạch: [docs/ke-hoach-frontend.md](docs/ke-hoach-frontend.md)
- Công nghệ: [Astro 5](https://astro.build) (site tĩnh), CSS thuần, chuyển trang mượt bằng View Transitions.

## Chạy dự án

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất site tĩnh vào dist/
npm run preview  # xem thử bản build
```

## Trang và URL

| Trang | ES | EN |
|---|---|---|
| Inicio | `/` | `/en/` |
| Introducción | `/introduccion` | `/en/introduction` |
| Productos | `/productos` | `/en/products` |
| Nuestras tiendas | `/nuestras-tiendas` | `/en/our-stores` |
| Contacto | `/contacto` | `/en/contact` |

Muốn đổi URL thì sửa `routes` trong [src/i18n/utils.ts](src/i18n/utils.ts) và đổi tên file tương ứng trong `src/pages/`.

## Sửa nội dung

- **Chữ trên trang:** sửa trong [src/i18n/es.ts](src/i18n/es.ts) và [src/i18n/en.ts](src/i18n/en.ts). Hai file phải có cùng cấu trúc. Mục ghi `TODO(nội dung)` là nội dung tạm.
- **Thông tin công ty** (địa chỉ, email, điện thoại, giờ làm việc): mục `company` trong hai file trên.
- **Ảnh:** nằm trong `public/images/`. Hiện là ảnh cắt tạm từ file thiết kế. Thay ảnh gốc bằng cách ghi đè file cùng tên.
- **Cắt lại ảnh từ PDF thiết kế:** `npm run crop -- "đường/dẫn/TBAgri_website_landingpage_view_compressed.pdf"`, toạ độ cắt nằm trong [tools/crop-design.mjs](tools/crop-design.mjs).
- **Màu, font, khoảng cách:** [src/styles/tokens.css](src/styles/tokens.css).

## Lead form

- Mọi nút CTA dẫn tới form `#formulario` ở cuối mỗi trang.
- Form kiểm tra dữ liệu ngay trên trình duyệt.
- Hiện tại việc gửi chỉ là **giả lập**. Để nối backend (API, Google Sheet hay email), sửa hàm `submitLead()` trong [src/scripts/lead.ts](src/scripts/lead.ts).

## Cấu trúc

```
src/
  i18n/          nội dung ES/EN + bảng URL
  layouts/       BaseLayout (SEO, hreflang, header, form, footer)
  components/    Header, Footer, LeadForm, CtaButton, Icon
    sections/    từng khối của thiết kế
  views/         nội dung từng trang (dùng chung cho ES và EN)
  pages/         route ES; pages/en/ là route EN
  scripts/       menu, carousel, tab, form
  styles/        tokens.css, global.css
public/images/   ảnh
tools/           script cắt ảnh từ thiết kế
```

## Trước khi deploy

- Đặt biến môi trường `SITE_URL` là tên miền thật. Biến này dùng cho sitemap, canonical và Open Graph.
- Thay link Facebook thật trong [src/components/Footer.astro](src/components/Footer.astro).
