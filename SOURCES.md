# SOURCES — Designer Coffee Proposal

- **Ngày kiểm tra nguồn:** `2026-12-17`
- **Tên miền chính chủ đã kiểm tra:** `https://designer.coffee/` (V1 `/` & `/shop-2/`, nhánh đang phát triển `/v2/`, `/v2/shop/`, `/v2/workshops/`, `/v2/about/`, `/v2/cafe/`, `/v2/contact/`)
- **Trạng thái thương mại:** Bản đề xuất thiết kế độc lập để người dùng đánh giá thẩm mỹ/trải nghiệm; chưa liên hệ, chưa ký hợp đồng, chưa được chủ thương hiệu duyệt dùng ảnh công khai ngoài bản preview nội bộ.

## Official Brand Design System (Extracted 2026-12-17 from `designer.coffee/v2/workshops/` & `/v2/shop/`)
- **Self-Hosted Brand Fonts (`dist/assets/fonts/`):**
  - `franklin` (`400`, `500`, `600`, `800` — upright only in V4; italic font files retained in `dist/assets/fonts/` for `v3/` archive compatibility — sourced from `https://designer.coffee/wp-content/uploads/dcw-fonts/*.woff2`)
  - `franklinCondensed` (`400` — sourced from `https://designer.coffee/wp-content/uploads/dcw-fonts/96e4a259149d.woff2`)
- **Official Brand Palette Tokens:**
  - `--color-brand: #cb2026` · `--color-brand-deep: #440909`
  - `--color-ink: #0a0a0a` · `--color-ink-2: #161616` · `--color-paper: #2b2620`
  - `--color-cream: #f4efe6` · `--color-sand: #e7decc` · `--color-muted: #8a8378` · `--color-fog: #b9b9b9`
  - `--color-ochre: #d99a4e` · `--color-apricot: #ffbc7d` · `--color-forest: #14300f`
- **Official Brand Motion Curve:** `--ease-out-quint: cubic-bezier(.22, 1, .36, 1)`
- **Official Brand Logo:** `dist/assets/brand-logo-red.png` (`RED_LOGO_DESIGNERCOFFEE@512x512-300x300.png`)

## Skills & Direction Applied
- `frontend-design` — Distinct studio point of view, bold typography + restraint, real subject matter, no AI template clichés.
- `ui-ux-pro-max` — Contrast ≥ 4.5:1, 44×44 touch targets, keyboard focus rings, responsive 390–1920px, reduced motion.
- `motion-doctrine` — Vector Law directional continuity (hero counter-drift, cut-the-curve bag flipper), causal motion, ban on idle wobble, consistent timing intents.
- `gsap` (`gsap@3.12.7` + `ScrollTrigger`) — Compositor-only transforms (`x`, `y`, `scale`, `skewX`, `clipPath`, `opacity`), `gsap.quickTo()` for magnetic cursor/buttons/3D tilt/velocity skew, `gsap.matchMedia()` for reduced motion and desktop/mobile separation.
- `apple-design` — Interruptible re-targeting (`gsap.killTweensOf`), instant pointer-down `:active` response, symmetric drawer enter/exit.
- `motion-ui-craft` — Asymmetric exponential curves (`power4.out`), odometer-style index transitions, continuous spatial pacing.
- `optimize-web-animations` — `IntersectionObserver` pausing offscreen GSAP/timer slideshows (Hero, Coffee Chamber, Workshops) + `document.visibilitychange` gate + `gsap.matchMedia()` cleanup for Lenis + GSAP ticker.
- `hallmark` (v2.0.0) — Token-only `:root` CSS, `overflow-x: clip`, `minmax(0, 1fr)` grids, AAA contrast inversion on `#d99a4e`, no invented metrics, accessible focus & no-JS visibility.
- **Smooth Scroll:** `lenis@1.3.17` (`duration: 1.35`, calm unhurried pacing) synced to `gsap.ticker` on desktop fine-pointer only; mobile preserves native touch scroll and horizontal scroll-snap on `#farm-reel`.
- **Current Canonical Build (`dist/index.html`, `dist/styles.css`, `dist/main.js`):**
  - Unified DAS-inspired architectural studio edition (promoted from `option-das`, which now redirects `302 → /` on the local preview server; zero CSS border lines, 100% solid tonal fills & masks, 100% upright `franklin` + `franklinCondensed` with zero italics).
  - **Roasted-Bean Architectural Preloader (`#das-loader`):** solid roasted coffee-bean silhouettes (negative-space S-curve cleft, paused when `.is-done`) + rising `#cb2026` column (`00%→100%`) handing off into a masked baseline Hero headline reveal (`runHeroEntrance`).
  - **Persistent Brand-Red Left Rail (`.left-rail`):** cropped official stacked wordmark (`dist/assets/brand-logo-rail.png`), continuous scroll fill gauge with **6 interactive Chapter Waypoints** (`.rail-wp` + flyout `.rail-wp-tip`), and Obsidian 3-icon social dock.
  - **Fullscreen Bold-Nav Drawer (`#bold-nav`):** staggered row entrance + live 4-shade chromatic-wipe **Chapter Preview Stage** (`#bnav-preview-media`) + instant flagship lot shortcut.
  - **Hero (`#top`):** inverted official logo (`dist/assets/brand-logo-inverted.png`), **flat 3-band architectural macro specimen stage (`#hero-chamber`)** locked 1:1 horizontally with the right Obsidian showreel stage (full-width `16:9.2` macro porcelain dish photography, solid technical process/score bar, monumental lot CTA, and hover-revealed left/right edge navigation buttons `← / →` with fast `0.54` directional chromatic wipes — zero fake 3D tilt/glare and zero bottom numbered buttons), and pure right Obsidian photo stage with matching hover-revealed left/right `← / →` edge buttons (zero bottom square tabs, zero floating `01 / 06` notes).
  - **Manifesto (`#manifesto`):** top-down GSAP `ScrollTrigger` sequential word illumination (`0.18 → 1.0`), clean `FAIR FARM · 788 MASL` tag (removed ambiguous 5-bar altitude widget), and bottom-aligned asymmetric monoliths (`01` 7-col Brand Red + seedling strip; `02` 5-col Warm Cream + 3 clickable score tiles `84.04`, `83.68`, `81.7`).
  - **7 Releases Specimen Deck (`#coffees`):** GSAP pinned horizontal `4:5` specimen cards (hover crossfade to official packaging), **vertical rolling odometer (`01..07`)**, and **7 clickable direct-jump lot squares** (`#deck-lot-steps`).
  - **Dual-Mode Photography Archive (`#gallery`):** chromatic-wipe toggle between **Primary Mode (`Bảng ghim 788m` — pure non-pinned editorial UI on full-width Warm Cream `#f4efe6` highland topographic paper with 13 asymmetrically scattered perforated stamps & archival matte prints, organic random tilts, sculpted 3D color-coded pushpins [Leaf `#63862f` Farm / Ochre `#d99a4e` Roast / Red `#cb2026` Saigon], and gentle cursor float with zero scroll zoom/pinning)** and **Secondary Mode (`Dải phim đối chiều` — opposing vertical-scroll drift strips)**, synced category filters, and **navigable `<dialog>` Lightbox** (`← / →` + chromatic wipe).
  - **Interactive Workshops Stage (`#workshops`):** 4-row typographic roster driving a giant chromatic-wipe photography stage + Obsidian story dock.
  - **Full-Bleed Map & Dispatch Stage (`#visit`):** dual-location chromatic-wipe Google Maps stage (`Saigon Café 125A NĐC` ↔ `Fair Farm Gia Lai 788m`), floating Obsidian Dispatch monolith, and one-tap clipboard copy (`#copy-toast`) for addresses & hotline `+84 77 995 0810`.
  - **Upgraded Specimen Dossier (`#specimen-dialog`):** `← / →` lot switcher across all 7 coffees, chromatic-wipe `Đĩa hạt / Mẫu` ↔ `Bao bì / Thông số gốc` toggle, and **Verified Roast Profile Meter** (lighting exact published steps from `SOURCES.md` without inventing unlisted roast levels).
  - Prior archives preserved at `dist/v3/index.html`, `dist/v2/index.html`, and `dist/v1/index.html`.
- **Additional Verified Photography (`dist/assets/gallery/`):** `photo-liberica.jpg`, `photo-honeyq.jpg` (Scored 81.7), `photo-drama.jpg` (Scored 83.68), `photo-designermix.jpg`, `photo-mydad.jpg`, `photo-signature.jpg`, `farm-111.jpg`, `farm-122-portrait.jpg`, `farm-187.jpg`, `farm-247.jpg`, `farm-262.jpg`, `ed-02.jpg`, `ed-03.jpg`, `ed-04-portrait.jpg`, `ed-13.jpg`, `ed-14.jpg`, `ed-26.jpg`, `ed-28.jpg`, `cafe-portrait.jpg` (Arabica 82.69 Cold Brew), `menu-2025c.jpg`.

## Verified Products (`https://designer.coffee/wp-json/wc/store/v1/products`)
1. **LIBERICA 99** — `270.000₫` · Natural Wet Anaerobic / Natural Process · `788 masl` · Crop `2024–2025` · Fair Farm Vietnam, Ia Grai, Gia Lai · Poster note: *Scored 84.04, Top 8 Southeast Asia Green Coffee Competition 2025*, Light roast, notes: Wild Berries, Cocoa, Caramel, Winey, Citrus Fruits · `dist/assets/prod-liberica-99.png`
2. **PRESS ME (139gr)** — `188.000₫` (Pre-order) · Yellow Honey Pressurized Fermentation · Medium Dark · Notes: Milky Candy, Caramel, Stone Fruits, Black Tea · Farmer note by Qiu Hao · `dist/assets/prod-press-me.png`
3. **LITTLE TORNADO** — `188.000₫` · Red Honey – Double Fermentation · Robusta · Medium · Aroma: Winey, dried fruits; Flavor: Red fruit, cacao; chocolate-driven sweetness · Farmer note by Phùng Hạ Long · `dist/assets/prod-little-tornado.png`
4. **DRAMA** — `270.000₫` · Natural Wet Anaerobic · `788 masl` · Crop `2024–2025` · Fair Farm Vietnam, Ia Grai, Gia Lai · Notes: Nutty, dry fruit, caramel, smooth, slight citric · `dist/assets/prod-drama.png`
5. **HONEY Q** — `212.000₫` · Honey Processed · `788 masl` · Crop `2024–2025` · Ripe Cherries Ratio `99%` · Fair Farm Vietnam, Ia Grai, Gia Lai · `dist/assets/prod-honey-q.png`
6. **DESIGNER MIXED** — `270.000₫` · Specialty blend: Robusta + Arabica + Liberica · `dist/assets/prod-designer-mixed.png`
7. **MY DAD’S COFFEE** — `172.800₫` · Traditional Robusta · Krong Nang, Dak Lak · Crop `2024–2025` · `dist/assets/prod-my-dads-coffee.png`

## Verified Workshops (`https://designer.coffee/wp-json/wp/v2/dcw_workshop`)
1. **Phin Filter Workshop and Vietnamese Coffee Culture** (`?dcw_workshop=phin-filter`)
2. **Vietnamese Coffee Flavor Journey** (`?dcw_workshop=flavor-journey`)
3. **From Cherry to Cup** (`?dcw_workshop=cherry-to-cup`)
4. **Design Your Own Workshop** (`?dcw_workshop=design-your-own`)
- Venues (`dcw_venue`): `Designer Coffee hub`, `Fair Farm Vietnam`
- Instructor (`dcw_instructor`): `Bao`

## Verified Locations & Contact (`/v2/cafe/`, `/v2/contact/`)
- **Saigon Café:** `125A Nguyễn Đình Chiểu, Xuân Hòa, TP. Hồ Chí Minh` (Maps: `https://maps.app.goo.gl/pfAYQzETkzwYez8Y6`)
- **Farm:** `Fair Farm Vietnam, Gao / Ia Grai, Gia Lai, Vietnam` (Maps: `https://maps.app.goo.gl/xsbs35a1wqGwPgU7A`)
- **Hotline:** `+84 77 995 0810`
- **Email:** `work@lopcreative.com`
- **Social:** `https://www.facebook.com/designercoffee.lover/`, `https://www.instagram.com/designercoffee.lover/`

## Unverified / Owner Confirmation Required Before Launch
- Giờ mở cửa hiện hành của quán và lịch trống workshop tháng hiện tại.
- Giá niêm yết mới nhất và tình trạng còn hàng / pre-order của từng SKU.
- Quyền sử dụng ảnh công khai nếu chuyển từ bản preview nội bộ sang triển khai chính thức.
