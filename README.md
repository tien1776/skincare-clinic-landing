# Maison Lumière — Skincare Clinic landing page

Bản dựng lại (HTML/CSS/JS thuần, không build step) của thiết kế
[Skincare Clinic Website | Beauty Landing Page Design](https://dribbble.com/shots/27974387-Skincare-Clinic-Website-Beauty-Landing-Page-Design)
của NexUX Product.

## Chạy

Mở `index.html` bằng trình duyệt. Không cần cài đặt gì.

## Cấu trúc

```
index.html            toàn bộ markup (hero, concerns, treatments, ritual,
                      doctors, pricing, gift, reviews, footer)
assets/css/style.css  design tokens + layout + responsive + reveal
assets/js/main.js     reveal khi cuộn, menu drawer, nút trượt reviews
assets/fonts/         Instrument Serif (400, 400 italic), Inter (variable)
assets/img/           ảnh local, tải sẵn từ Pexels
robots.txt
```

## Ghi chú

- Ảnh là stock Pexels (miễn phí thương mại), không phải ảnh gốc của thiết kế.
  Muốn khớp 100% thì thay file trong `assets/img/` bằng ảnh gốc, giữ nguyên
  tên file là xong.
- Font thay thế: Instrument Serif (gốc dùng serif display dạng Canela/Ogg).
- Copy được viết lại thành nội dung thật; phần chữ placeholder trong bản
  Dribbble ("Paste a real client review here…") đã bỏ.
- Accordion dùng `<details>` gốc, review dùng scroll-snap + nút mũi tên,
  reveal dùng IntersectionObserver, tôn trọng `prefers-reduced-motion`.
