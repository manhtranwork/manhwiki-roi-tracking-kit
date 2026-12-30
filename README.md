# MạnhWiki ROI & Tracking Kit (Free Open-Source Toolkit for VN SMEs)

Bộ công cụ mã nguồn mở miễn phí giúp chủ shop, marketer và doanh nghiệp vừa & nhỏ (SME) tại Việt Nam chuẩn hoá **đo lường chuyển đổi UTM**, **tính ngưỡng ROAS/CPA hoà vốn**, và **tự động hoá bắt Lead trong dưới 10 giây bằng n8n**.

Phát triển và duy trì bởi **Mạnh Trần** — [MạnhWiki (`https://manh.wiki/`)](https://manh.wiki/) *(Digital Marketing, Đo lường & Công cụ tối ưu ROI)*.

---

## Bên trong bộ Kit này có gì?

| File | Công dụng thực tế | Bản chạy trực tuyến 0đ |
|---|---|---|
| [`templates/roas-breakeven-calculator.js`](./templates/roas-breakeven-calculator.js) | Tính nhanh **Lãi trước quảng cáo**, **CPA tối đa (trần chi phí Ads)** và **ROAS hoà vốn** sau khi trừ giá vốn, phí sàn Shopee/TikTok 2027, đóng gói, thuế 1,5% và tỷ lệ hoàn COD. | [Tính ROAS & CPA hoà vốn online →](https://manh.wiki/roas-hoa-von/) |
| [`templates/utm-builder-vietnam.js`](./templates/utm-builder-vietnam.js) | Chuẩn hoá đường dẫn kéo traffic đa kênh (TikTok, Threads, Facebook, Google, Email) với đủ 4 tham số UTM viết thường không dấu để GA4 không bị tách nguồn. | [Hướng dẫn gắn UTM & Tracking →](https://manh.wiki/gan-utm-va-tracking-do-hieu-qua-ban-hang/) |
| [`templates/n8n-lead-to-telegram-sheets.json`](./templates/n8n-lead-to-telegram-sheets.json) | Luồng **n8n** sẵn sàng Import 1 click: Nhận Lead từ Form Website → Chuẩn hoá số điện thoại & UTM → Ghi Google Sheets → Báo ngay về Telegram/Sales trong `<10 giây`. | [Dịch vụ AI Automation n8n →](https://manh.wiki/dich-vu-ai-automation/) |

---

## Cài đặt & Chạy thử trong 30 giây (Node.js 18+)

```bash
git clone https://github.com/manhtranwork/manhwiki-roi-tracking-kit.git
cd manhwiki-roi-tracking-kit

# 1. Tính thử ROAS hoà vốn & Lãi ròng cho 1 đơn 250.000đ
node templates/roas-breakeven-calculator.js

# 2. Tạo link chuẩn 4 tham số UTM không dấu cho TikTok / Threads
node templates/utm-builder-vietnam.js
```

## Nhập luồng n8n Lead Tracking (`<10s Speed-to-Lead`)

1. Mở giao diện **n8n** (Self-hosted hoặc Cloud) → chọn **Workflows → Import from File**.
2. Chọn file [`templates/n8n-lead-to-telegram-sheets.json`](./templates/n8n-lead-to-telegram-sheets.json).
3. Điền Credential **Google Sheets** và **Telegram Bot Token / Chat ID** của đội Sales.
4. Gắn URL Webhook của node đầu tiên vào Form trên Website (WordPress / Elementor / Landing Page).

---

## Tài nguyên miễn phí khác trên MạnhWiki

- **Tính lợi nhuận bán hàng Shopee / TikTok / Web (0đ):** https://manh.wiki/loi-nhuan/
- **Tính ROAS & CPA hoà vốn trước khi chạy Ads:** https://manh.wiki/roas-hoa-von/
- **Kiểm tra điểm nghẽn tăng trưởng 60 giây:** https://manh.wiki/bat-dau/
- **Hướng dẫn SEO, GEO & AIO toàn tập 2027:** https://manh.wiki/seo-la-gi/

## Giấy phép

Phát hành theo giấy phép **MIT** — bạn được tự do sử dụng, tuỳ biến cho doanh nghiệp hoặc dự án cá nhân của mình.
