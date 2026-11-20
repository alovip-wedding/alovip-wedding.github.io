# Thiá»‡p cÆ°á»›i online

Trang thiá»‡p cÆ°á»›i tÄ©nh (HTML/CSS/JS thuáº§n, khÃ´ng cáº§n build) vá»›i:

- Link riÃªng cho tá»«ng khÃ¡ch má»i: `https://ten-mien-cua-ban/<ID>` hiá»ƒn thá»‹ tÃªn khÃ¡ch.
- XÃ¡c nháº­n tham dá»± (RSVP) vÃ  gá»­i lá»i chÃºc, lÆ°u vÃ o Google Sheets.
- Sá»• lÆ°u bÃºt hiá»ƒn thá»‹ lá»i chÃºc cá»§a má»i ngÆ°á»i.
- Album áº£nh, cÃ¢u chuyá»‡n tÃ¬nh yÃªu, mÃ£ QR má»«ng cÆ°á»›i, nháº¡c ná»n.
- Ba ngÃ´n ngá»¯: Tiáº¿ng Viá»‡t, English, ä¸­æ–‡ (Ä‘á»•i báº±ng `?lang=vi|en|zh`).

## Cáº¥u trÃºc

```
index.html        Ná»™i dung trang
style.css         Giao diá»‡n
script.js         Logic, báº£n dá»‹ch, cáº¥u hÃ¬nh API
apps-script.js    Code backend dÃ¡n vÃ o Google Apps Script
images/           áº¢nh (cÃ´ dÃ¢u, chÃº rá»ƒ, album, story, QR)
music/            Nháº¡c ná»n
Makefile          TÄƒng version Ä‘á»ƒ phÃ¡ cache trÃ¬nh duyá»‡t
```

## CÃ i Ä‘áº·t

### 1. Táº¡o Google Sheet

Táº¡o má»™t Google Sheet cÃ³ hai trang tÃ­nh:

**Sheet1** â€” danh sÃ¡ch khÃ¡ch má»i. DÃ²ng 1 lÃ  tiÃªu Ä‘á», Ä‘Ãºng thá»© tá»± cá»™t:

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| STT | ID | TÃªn gá»i | Sá»‘ Ä‘iá»‡n thoáº¡i | Ghi chÃº | Tham dá»± nhÃ³m há» | Tham dá»± tiá»‡c cÆ°á»›i | Lá»i chÃºc | Sá»‘ tiá»n má»«ng cÆ°á»›i | Thá»i gian | (trá»‘ng) | Sá»‘ ngÆ°á»i |

Má»—i khÃ¡ch má»™t dÃ²ng, cá»™t `ID` lÃ  mÃ£ dÃ¹ng trong link (vÃ­ dá»¥ `anh-nam`).

**Sheet2** â€” lá»i chÃºc cá»§a khÃ¡ch vÃ£ng lai, tiÃªu Ä‘á»: `Name | Wish | Timestamp`.

Báº­t chia sáº» **"Báº¥t ká»³ ai cÃ³ Ä‘Æ°á»ng liÃªn káº¿t Ä‘á»u cÃ³ thá»ƒ xem"** Ä‘á»ƒ trang Ä‘á»c Ä‘Æ°á»£c dá»¯ liá»‡u
qua [opensheet](https://github.com/benborgers/opensheet). Láº¥y Sheet ID trong URL:
`https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`.

> âš ï¸ Sheet cÃ´ng khai nghÄ©a lÃ  ai cÃ³ Sheet ID cÅ©ng Ä‘á»c Ä‘Æ°á»£c toÃ n bá»™ dá»¯ liá»‡u (ká»ƒ cáº£ sá»‘
> Ä‘iá»‡n thoáº¡i, tiá»n má»«ng). KhÃ´ng nÃªn lÆ°u thÃ´ng tin nháº¡y cáº£m vÃ o Sheet1, hoáº·c táº¯t chia sáº»
> ngay sau khi Ä‘Ã¡m cÆ°á»›i xong.

### 2. Táº¡o Apps Script (ghi dá»¯ liá»‡u)

1. Trong Google Sheet: **Extensions â†’ Apps Script**.
2. DÃ¡n toÃ n bá»™ ná»™i dung `apps-script.js`, sá»­a `SHEET_ID` thÃ nh Sheet ID cá»§a báº¡n.
3. **Deploy â†’ New deployment â†’ Web app**, chá»n *Execute as: Me*, *Who has access: Anyone*.
4. Copy URL Web App (dáº¡ng `https://script.google.com/macros/s/.../exec`).

Má»—i láº§n sá»­a code Apps Script pháº£i deploy láº¡i (Manage deployments â†’ New version).

### 3. Cáº¥u hÃ¬nh trang

Sá»­a `CONFIG` á»Ÿ Ä‘áº§u `script.js`:

```js
API_URL: 'https://script.google.com/macros/s/.../exec',
SHEET_BASE: 'https://opensheet.elk.sh/<SHEET_ID>',
```

Sau Ä‘Ã³ thay ná»™i dung cho Ä‘Ã¡m cÆ°á»›i cá»§a báº¡n:

- TÃªn, ngÃ y giá», Ä‘á»‹a Ä‘iá»ƒm, link báº£n Ä‘á»“: trong `index.html` vÃ  báº£ng `TRANSLATIONS` trong `script.js`.
- áº¢nh trong `images/` (giá»¯ nguyÃªn tÃªn file hoáº·c sá»­a Ä‘Æ°á»ng dáº«n trong `index.html`).
- Nháº¡c ná»n `music/cuoithoi.mp3`.

### 4. Cháº¡y thá»­ local

```bash
python3 -m http.server 8000
```

Má»Ÿ `http://localhost:8000`. Link theo ID (`/anh-nam`) cáº§n server tráº£ `index.html`
cho má»i Ä‘Æ°á»ng dáº«n, nÃªn khi test local hÃ£y dÃ¹ng má»™t server cÃ³ SPA fallback, vÃ­ dá»¥:

```bash
npx serve -s .
```

### 5. Deploy

ÄÃ¢y lÃ  site tÄ©nh, deploy Ä‘Æ°á»£c lÃªn báº¥t ká»³ Ä‘Ã¢u (Netlify, Vercel, Cloudflare Pages, Nginx,
Caddy...). Äiá»u kiá»‡n duy nháº¥t: **má»i Ä‘Æ°á»ng dáº«n khÃ´ng pháº£i file pháº£i tráº£ vá» `index.html`**
Ä‘á»ƒ link khÃ¡ch má»i hoáº¡t Ä‘á»™ng.

- Netlify: táº¡o file `_redirects` vá»›i ná»™i dung `/*  /index.html  200`.
- Caddy: `try_files {path} /index.html`.
- Nginx: `try_files $uri /index.html;`.

TrÆ°á»›c má»—i láº§n deploy, cháº¡y `make build` Ä‘á»ƒ tÄƒng version (`?v=`) cho áº£nh, CSS, JS,
trÃ¡nh khÃ¡ch tháº¥y báº£n cÅ© do cache.

## Gá»­i thiá»‡p

Gá»­i cho má»—i khÃ¡ch link `https://ten-mien-cua-ban/<ID>` tÆ°Æ¡ng á»©ng vá»›i dÃ²ng cá»§a há» trong
Sheet1. Link khÃ´ng cÃ³ ID váº«n xem Ä‘Æ°á»£c thiá»‡p vÃ  gá»­i lá»i chÃºc (lÆ°u vÃ o Sheet2).

