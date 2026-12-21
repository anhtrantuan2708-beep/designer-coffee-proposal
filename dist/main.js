(function () {
  "use strict";

  let currentLang = "vi";
  let lenisInstance = null;
  let hdeckScrollTrigger = null;
  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = () => typeof window.gsap !== "undefined";
  const isFineDesktop = () => window.matchMedia("(min-width: 1081px) and (pointer: fine)").matches;

  const PRODUCT_KEYS = [
    "liberica-99",
    "drama",
    "honey-q",
    "press-me",
    "little-tornado",
    "designer-mixed",
    "my-dads-coffee"
  ];

  const PRODUCTS = {
    "liberica-99": {
      num: "001",
      name: "LIBERICA 99",
      price: "270.000₫",
      photo: "assets/gallery/photo-liberica.jpg",
      poster: "assets/prod-liberica-99.png",
      url: "https://designer.coffee/product/liberica-99/",
      roastStep: 1,
      roastLabel: { vi: "Light Roast", en: "Light Roast" },
      desc: {
        vi: "Natural Wet Anaerobic (men Saccharomyces), 788 masl tại Fair Farm Vietnam. Đạt 84.04 điểm Top 8 Đông Nam Á 2025 với hương quả mọng rừng, cacao, caramel và cam chanh.",
        en: "Natural Wet Anaerobic (Saccharomyces Yeast), 788 masl at Fair Farm Vietnam. Scored 84.04 (Top 8 SEA 2025) with wild berries, cocoa, caramel, and citrus."
      },
      specs: {
        vi: [
          ["Sơ chế", "Natural Wet Anaerobic (Saccharomyces Yeast)"],
          ["Điểm chấm", "84.04 — Top 8 Đông Nam Á 2025"],
          ["Độ cao", "788 masl (Fair Farm Vietnam, Gia Lai)"],
          ["Vụ mùa & Rang", "2024/2025 · Light Roast"],
          ["Hương vị", "Quả mọng rừng, cacao, caramel, hương rượu, cam chanh"],
          ["Pha phù hợp", "Filter, Espresso, Coldbrew"]
        ],
        en: [
          ["Process", "Natural Wet Anaerobic (Saccharomyces Yeast)"],
          ["Score", "84.04 — Top 8 Southeast Asia 2025"],
          ["Elevation", "788 masl (Fair Farm Vietnam, Gia Lai)"],
          ["Crop & Roast", "2024/2025 · Light Roast"],
          ["Notes", "Wild berries, cocoa, caramel, winey, citrus"],
          ["Brewing", "Filter, Espresso, Coldbrew"]
        ]
      }
    },
    drama: {
      num: "002",
      name: "DRAMA",
      price: "270.000₫",
      photo: "assets/gallery/photo-drama.jpg",
      poster: "assets/prod-drama.png",
      url: "https://designer.coffee/product/drama/",
      roastStep: 0,
      roastLabel: { vi: "Theo hồ sơ mẻ rang tại xưởng", en: "Per roastery lot profile" },
      desc: {
        vi: "Natural Wet Anaerobic (Green Beans Fermentation) đạt 83.68 điểm tại Fair Farm Vietnam. Hạt bùi, trái cây khô, caramel êm mượt và chua thanh nhẹ.",
        en: "Natural Wet Anaerobic (Green Beans Fermentation), scored 83.68 at Fair Farm Vietnam. Nutty depth, dried fruit, smooth caramel, and gentle citric lift."
      },
      specs: {
        vi: [
          ["Sơ chế", "Natural Wet Anaerobic (Green Beans Fermentation)"],
          ["Điểm chấm", "83.68"],
          ["Độ cao", "788 masl (Fair Farm Vietnam, Gia Lai)"],
          ["Hương vị", "Hạt bùi, trái cây khô, caramel, êm mượt, chua thanh"]
        ],
        en: [
          ["Process", "Natural Wet Anaerobic (Green Beans Fermentation)"],
          ["Score", "83.68"],
          ["Elevation", "788 masl (Fair Farm Vietnam, Gia Lai)"],
          ["Notes", "Nutty, dried fruit, caramel, smooth, slight citric"]
        ]
      }
    },
    "honey-q": {
      num: "003",
      name: "HONEY Q",
      price: "212.000₫",
      photo: "assets/gallery/photo-honeyq.jpg",
      poster: "assets/prod-honey-q.png",
      url: "https://designer.coffee/product/honey-q/",
      roastStep: 0,
      roastLabel: { vi: "Theo hồ sơ mẻ rang tại xưởng", en: "Per roastery lot profile" },
      desc: {
        vi: "Honey Wet Anaerobic tuyển hái đạt tỷ lệ trái chín 99% tại 788 masl. Đạt 81.7 điểm với nốt hạt bùi, socola đen, caramel và thể chất dày êm.",
        en: "Honey Wet Anaerobic selectively harvested at 99% ripe cherry ratio at 788 masl. Scored 81.7 with nutty notes, dark chocolate, caramel, and strong smooth body."
      },
      specs: {
        vi: [
          ["Sơ chế", "Honey Wet Anaerobic (Saccharomyces Yeast)"],
          ["Điểm & Trái chín", "81.7 điểm · Tỷ lệ chín 99%"],
          ["Độ cao", "788 masl (Fair Farm Vietnam)"],
          ["Hương vị", "Hạt bùi, socola đen, caramel, êm mượt, thể chất dày"]
        ],
        en: [
          ["Process", "Honey Wet Anaerobic (Saccharomyces Yeast)"],
          ["Score & Harvest", "81.7 · 99% ripe cherry ratio"],
          ["Elevation", "788 masl (Fair Farm Vietnam)"],
          ["Notes", "Nutty, dark chocolate, caramel, smooth, strong body"]
        ]
      }
    },
    "press-me": {
      num: "004",
      name: "PRESS ME (139gr)",
      price: "188.000₫",
      photo: "assets/gallery/ed-14.jpg",
      poster: "assets/prod-press-me.png",
      url: "https://designer.coffee/product/press-me-139gr/",
      roastStep: 4,
      roastLabel: { vi: "Medium Dark", en: "Medium Dark" },
      desc: {
        vi: "Fine Robusta sơ chế Yellow Honey nén khí (Pressurized Fermentation), hiện ở trạng thái đặt trước. Hương kẹo sữa, caramel, trái cây hạch và trà đen (ghi chú nông dân Qiu Hao).",
        en: "Fine Robusta using Yellow Honey Pressurized Fermentation (Pre-order). Notes of milky candy, caramel, stone fruits, and black tea (farmer note by Qiu Hao)."
      },
      specs: {
        vi: [
          ["Sơ chế", "Yellow Honey — Pressurized Fermentation"],
          ["Mức rang", "Medium Dark"],
          ["Hương vị", "Kẹo sữa, caramel, trái cây hạch, trà đen"],
          ["Pha phù hợp", "V60, Espresso, Filter"],
          ["Trạng thái", "Đặt trước (Pre-order)"]
        ],
        en: [
          ["Process", "Yellow Honey — Pressurized Fermentation"],
          ["Roast", "Medium Dark"],
          ["Notes", "Milky candy, caramel, stone fruits, black tea"],
          ["Brewing", "V60, Espresso, Filter"],
          ["Status", "Pre-order"]
        ]
      }
    },
    "little-tornado": {
      num: "005",
      name: "LITTLE TORNADO",
      price: "188.000₫",
      photo: "assets/gallery/ed-03.jpg",
      poster: "assets/prod-little-tornado.png",
      url: "https://designer.coffee/product/little-tornado/",
      roastStep: 3,
      roastLabel: { vi: "Medium Roast", en: "Medium Roast" },
      desc: {
        vi: "Red Honey lên men hai giai đoạn do Phùng Hạ Long phát triển. Hương rượu, trái cây đỏ, cacao và hậu ngọt socola sữa mượt mà.",
        en: "Red Honey two-stage fermentation crafted by Phùng Hạ Long. Winey aroma, dried fruits, red berries, cacao, and long silky chocolate finish."
      },
      specs: {
        vi: [
          ["Sơ chế", "Red Honey — Double Fermentation"],
          ["Giống & Rang", "Robusta · Medium"],
          ["Hương vị", "Hương rượu, trái cây khô, trái cây đỏ, socola sữa"],
          ["Pha phù hợp", "V60, Espresso, Filter, Coldbrew"]
        ],
        en: [
          ["Process", "Red Honey — Double Fermentation"],
          ["Variety & Roast", "Robusta · Medium"],
          ["Notes", "Winey, dried fruits, red fruit, milk chocolate"],
          ["Brewing", "V60, Espresso, Filter, Coldbrew"]
        ]
      }
    },
    "designer-mixed": {
      num: "006",
      name: "DESIGNER MIXED",
      price: "270.000₫",
      photo: "assets/gallery/photo-designermix.jpg",
      poster: "assets/prod-designer-mixed.png",
      url: "https://designer.coffee/product/designer-mixed/",
      roastStep: 0,
      roastLabel: { vi: "Phối trộn 3 giống đặc sản", en: "3-variety specialty blend" },
      desc: {
        vi: "Phối trộn tinh tế ba giống cà phê đặc sản Việt Nam: Robusta, Arabica và Liberica — cân bằng giữa thể chất dày, hương thơm sáng và hậu vị ngọt.",
        en: "Balanced specialty trio blend uniting Robusta, Arabica, and Liberica for structured body, aromatic clarity, and lingering sweetness."
      },
      specs: {
        vi: [
          ["Thành phần", "Robusta, Arabica và Liberica"],
          ["Phân loại", "Signature Specialty Blend"]
        ],
        en: [
          ["Composition", "Robusta, Arabica, and Liberica"],
          ["Category", "Signature Specialty Blend"]
        ]
      }
    },
    "my-dads-coffee": {
      num: "007",
      name: "MY DAD’S COFFEE",
      price: "172.800₫",
      photo: "assets/gallery/photo-mydad.jpg",
      poster: "assets/prod-my-dads-coffee.png",
      url: "https://designer.coffee/product/my-dads-coffee/",
      roastStep: 0,
      roastLabel: { vi: "Rang truyền thống pha phin", en: "Traditional phin roast" },
      desc: {
        vi: "Robusta sơ chế truyền thống từ vùng trồng Krông Năng, Đắk Lắk — hương vị đậm đà quen thuộc cho ly cà phê phin buổi sáng.",
        en: "Traditional Robusta harvested in Krong Nang, Dak Lak — grounded, familiar Vietnamese richness crafted for daily phin brewing."
      },
      specs: {
        vi: [
          ["Sơ chế", "Truyền thống (Traditional)"],
          ["Giống & Vùng", "Robusta · Krông Năng, Đắk Lắk"],
          ["Vụ mùa", "2024/2025"]
        ],
        en: [
          ["Process", "Traditional"],
          ["Origin", "Robusta · Krong Nang, Dak Lak"],
          ["Crop Year", "2024/2025"]
        ]
      }
    }
  };

  const HERO_SPECIMENS = [
    {
      id: "liberica-99",
      name: "LIBERICA 99",
      process: "NATURAL WET ANAEROBIC · 788 MASL",
      meta: "84.04 PTS · TOP 8 SEA 2025",
      price: "270.000₫",
      img: "assets/gallery/photo-liberica.jpg"
    },
    {
      id: "drama",
      name: "DRAMA",
      process: "NATURAL WET ANAEROBIC · 788 MASL",
      meta: "83.68 PTS · FAIR FARM",
      price: "270.000₫",
      img: "assets/gallery/photo-drama.jpg"
    },
    {
      id: "honey-q",
      name: "HONEY Q",
      process: "HONEY WET ANAEROBIC · 788 MASL",
      meta: "81.7 PTS · 99% RIPE CHERRIES",
      price: "212.000₫",
      img: "assets/gallery/photo-honeyq.jpg"
    },
    {
      id: "designer-mixed",
      name: "DESIGNER MIXED",
      process: "ROBUSTA · ARABICA · LIBERICA",
      meta: "SIGNATURE SPECIALTY BLEND",
      price: "270.000₫",
      img: "assets/gallery/photo-designermix.jpg"
    }
  ];

  const BNAV_PREVIEWS = {
    "#manifesto": {
      img: "assets/gallery/farm-247.jpg",
      vi: "Fair Farm Gia Lai · 788 MASL",
      en: "Fair Farm Gia Lai · 788 MASL"
    },
    "#coffees": {
      img: "assets/gallery/photo-liberica.jpg",
      vi: "Liberica 99 · 84.04 PTS (Top 8 SEA)",
      en: "Liberica 99 · 84.04 PTS (Top 8 SEA)"
    },
    "#gallery": {
      img: "assets/farm-145.jpg",
      vi: "Bảng ghim ký ức 788m & Dải phim đối chiều",
      en: "788m Memory Pinboard & Opposing Film Strips"
    },
    "#workshops": {
      img: "assets/cupping.jpg",
      vi: "4 Buổi thử nếm & Pha phin trực tiếp",
      en: "4 Hands-On Cupping & Phin Sessions"
    },
    "#visit": {
      img: "assets/cafe-1.jpg",
      vi: "125A Nguyễn Đình Chiểu, TP. Hồ Chí Minh",
      en: "125A Nguyễn Đình Chiểu, Ho Chi Minh City"
    }
  };

  const WORKSHOPS = [
    {
      num: "01",
      tag: "DESIGNER COFFEE HUB",
      img: "assets/cafe-2.jpg",
      ctaHref: "https://www.facebook.com/designercoffee.lover/",
      origHref: "https://designer.coffee/?dcw_workshop=phin-filter",
      vi: {
        title: "Pha phin & Văn hóa cà phê Việt",
        desc: "Tự tay xay, định lượng và pha phin truyền thống, sau đó nếm thử sự thay đổi hương vị từ những tinh chỉnh nhỏ cùng câu chuyện văn hóa cà phê đời thường Việt Nam.",
        cta: "Hỏi lịch qua Facebook",
        orig: "Trang gốc ↗"
      },
      en: {
        title: "Phin Filter & Vietnamese Coffee Culture",
        desc: "Grind, measure, and brew with a traditional phin, tasting how subtle adjustments shape the cup within everyday Vietnamese coffee culture.",
        cta: "Ask schedule on Facebook",
        orig: "Original page ↗"
      }
    },
    {
      num: "02",
      tag: "ESPRESSO & V60",
      img: "assets/cupping.jpg",
      ctaHref: "https://www.facebook.com/designercoffee.lover/",
      origHref: "https://designer.coffee/?dcw_workshop=flavor-journey",
      vi: {
        title: "Hành trình hương vị cà phê Việt",
        desc: "Nếm song song Robusta và Liberica để cảm nhận cách sơ chế và phương pháp pha định hình vị ngọt, chua thanh và độ dày khác biệt qua Espresso và V60.",
        cta: "Hỏi lịch qua Facebook",
        orig: "Trang gốc ↗"
      },
      en: {
        title: "Vietnamese Coffee Flavor Journey",
        desc: "Taste Robusta and Liberica side by side across Espresso and V60 to explore how processing shapes sweetness, acidity, and body.",
        cta: "Ask schedule on Facebook",
        orig: "Original page ↗"
      }
    },
    {
      num: "03",
      tag: "NATURAL · HONEY · WASHED",
      img: "assets/farm-hero.jpg",
      ctaHref: "https://www.facebook.com/designercoffee.lover/",
      origHref: "https://designer.coffee/?dcw_workshop=cherry-to-cup",
      vi: {
        title: "Từ trái chín đến tách (Cherry to Cup)",
        desc: "Dẫn dắt trực tiếp bởi người trồng cà phê Fair Farm: đi qua 3 phương pháp Natural, Honey và Washed để hiểu cách thu hoạch và lên men tạo bản sắc từng mùa vụ.",
        cta: "Hỏi lịch qua Facebook",
        orig: "Trang gốc ↗"
      },
      en: {
        title: "From Cherry to Cup",
        desc: "Led directly by our Fair Farm grower: explore Natural, Honey, and Washed lots from harvest to fermentation.",
        cta: "Ask schedule on Facebook",
        orig: "Original page ↗"
      }
    },
    {
      num: "04",
      tag: "PRIVATE / NHÓM",
      img: "assets/cafe-1.jpg",
      ctaHref: "tel:+84779950810",
      origHref: "https://designer.coffee/?dcw_workshop=design-your-own",
      vi: {
        title: "Thiết kế workshop theo yêu cầu",
        desc: "Tự chọn chủ đề riêng cùng bạn bè hoặc doanh nghiệp: cà phê trứng, cà phê muối, cupping riêng tư hoặc hành trình khám phá hạt Việt Nam theo nhu cầu.",
        cta: "Gọi +84 77 995 0810",
        orig: "Trang gốc ↗"
      },
      en: {
        title: "Design Your Own Workshop",
        desc: "Custom group sessions covering Egg Coffee, Salt Coffee, private cupping, or any Vietnamese coffee topic.",
        cta: "Call +84 77 995 0810",
        orig: "Original page ↗"
      }
    }
  ];

  const I18N = {
    vi: {
      skip: "Chuyển đến nội dung chính",
      wp_1: "01 · Mở đầu",
      wp_2: "02 · Tuyên ngôn",
      wp_3: "03 · 7 Dòng hạt",
      wp_4: "04 · Kho ảnh",
      wp_5: "05 · Workshop",
      wp_6: "06 · Bản đồ",
      tb_tagline: "Cà phê đặc sản Fair Farm — Gia Lai & Sài Gòn",
      nav_story: "Tuyên ngôn Fair Farm",
      nav_coffees: "Bảy dòng hạt hiện có",
      nav_gallery: "Kho ảnh nông trại & quán",
      nav_workshops: "Bốn buổi trải nghiệm",
      nav_visit: "Saigon Café & Bản đồ",
      open_top_lot: "Mở hồ sơ 01 ↗",
      hero_l1: "Design for Lover,",
      hero_l2: "wildly loved.",
      hero_open_spec: "Xem hồ sơ hạt",
      hero_bento: "Cà phê đặc sản nguyên bản từ đất đỏ Gia Lai, thiết kế tinh giản & chân thật.",
      manifesto: "© Designer Coffee canh tác bền vững cùng nông dân tại Fair Farm Gia Lai, rang Fine Robusta và Liberica nguyên bản rồi rót từng tách tại 125A Nguyễn Đình Chiểu, TP. Hồ Chí Minh.",
      p1_t: "Tôn trọng đất và người nông dân, vượt lên tem chứng nhận",
      p1_d: "Thay vì chạy theo những chiếc tem chứng nhận bên thứ ba đắt đỏ, mô hình Fair Farm để giá trị công bằng ở lại trực tiếp với vùng trồng tại độ cao 788 masl.",
      p2_t: "Minh bạch từng mẻ sơ chế từ 99% trái chín đến điểm chấm thực",
      p2_d: "Mỗi dòng hạt được kiểm soát trực tiếp từ vườn tới bàn thử nếm tại Sài Gòn, không giấu sau ngôn từ tiếp thị.",
      shop_title: "Bảy dòng hạt hiện có",
      s_lib: "Natural Wet Anaerobic · 84.04 điểm (Top 8 SEA 2025)",
      s_drama: "Natural Wet Anaerobic · 83.68 điểm · 788 masl",
      s_honeyq: "Honey Wet Anaerobic · 81.7 điểm · 99% trái chín",
      s_press: "Yellow Honey nén khí · Đặt trước (139gr)",
      s_tornado: "Red Honey lên men kép · Fine Robusta",
      s_mixed: "Phối trộn Robusta, Arabica và Liberica",
      s_dad: "Robusta truyền thống · Krông Năng, Đắk Lắk",
      gal_title: "Từ đất đỏ Gia Lai đến bàn đỏ Sài Gòn",
      gmode_film: "Dải phim đối chiều",
      gmode_stamps: "Bảng ghim 788m",
      gal_lead: "Cuộn trang để hai dải ảnh chuyển động ngược chiều; nhấn vào từng khung hình để phóng lớn hoặc đổi sang Bảng ghim 788m.",
      gal_lead_stamps: "Bảng ghim ký ức mùa vụ trên giấy địa hình 788m — nhấn từng tấm ảnh để phóng lớn hoặc lọc nhanh theo màu đinh ghim.",
      f_all: "Tất cả",
      f_farm: "Nông trại 788m",
      f_roast: "Hạt & Sơ chế",
      f_cafe: "Quán Sài Gòn",
      ws_title: "Bốn buổi trải nghiệm cà\u00A0phê",
      ws_note: "Dẫn dắt trực tiếp bởi người sáng lập đồng thời là nông dân trồng cà phê tại Sài Gòn và Gia Lai.",
      ws1_name: "Pha phin & Văn hóa cà phê Việt",
      ws2_name: "Hành trình hương vị cà phê Việt",
      ws3_name: "Từ trái chín đến tách (Cherry to Cup)",
      ws4_name: "Thiết kế workshop theo yêu cầu",
      cta_title: "Ghé bàn đỏ Sài Gòn, nếm một mẻ rang mới.",
      map_tab_sg: "Saigon Café · 125A NĐC",
      map_tab_farm: "Fair Farm · Gia Lai 788m",
      open_maps: "Mở chỉ đường ↗",
      copy_addr: "Chép địa chỉ",
      msg_fb: "Nhắn Facebook",
      ft_loc: "Địa điểm đã xác minh",
      open_maps_short: "Mở Google Maps (Sài Gòn)",
      open_maps_farm: "Mở Google Maps (Gia Lai)",
      ft_contact: "Liên hệ chính chủ",
      copy_short: "Chép số",
      copied_prefix: "Đã chép: ",
      oem_note: "<strong>Dịch vụ OEM &amp; Quà tặng doanh nghiệp:</strong> Phát triển dòng sản phẩm cà phê thương hiệu riêng trực tiếp từ nguồn hạt Fair Farm Vietnam. Liên hệ qua work@lopcreative.com hoặc hotline.",
      footer_disclaimer: "<strong>Bản đề xuất thiết kế độc lập</strong>, chưa phải website chính thức của Designer Coffee và không tiếp nhận thanh toán hay đặt hàng trực tuyến. Font thương hiệu (Franklin), bảng màu, hình ảnh, 7 sản phẩm và 4 workshop được tổng hợp từ nguồn công khai trên designer.coffee ngày 17/12/2026; giá bán, giờ mở cửa và lịch trống cần chủ thương hiệu xác nhận trước khi phát hành.",
      replay_intro: "Xem lại Intro mở đầu",
      drawer_close: "Đóng (Esc)",
      dview_photo: "Đĩa hạt / Mẫu",
      dview_poster: "Bao bì / Thông số gốc",
      roast_label: "Hồ sơ mức rang công bố",
      drawer_orig: "Xem sản phẩm gốc trên designer.coffee",
      drawer_msg: "Nhắn hỏi mua qua Facebook chính chủ",
      drawer_note: "Bản đề xuất độc lập không thu đơn hàng trực tiếp. Giá niêm yết trích ngày 17/12/2026, cần xác nhận lại tình trạng còn hàng với quán."
    },
    en: {
      skip: "Skip to main content",
      wp_1: "01 · Hero",
      wp_2: "02 · Manifesto",
      wp_3: "03 · 7 Releases",
      wp_4: "04 · Gallery",
      wp_5: "05 · Workshops",
      wp_6: "06 · Visit & Map",
      tb_tagline: "Fair Farm Specialty Coffee — Gia Lai & Saigon",
      nav_story: "Fair Farm Manifesto",
      nav_coffees: "Seven Current Releases",
      nav_gallery: "Farm & Café Photography",
      nav_workshops: "Four Hands-On Workshops",
      nav_visit: "Saigon Café & Map",
      open_top_lot: "Open Lot 01 ↗",
      hero_l1: "Design for Lover,",
      hero_l2: "wildly loved.",
      hero_open_spec: "Open lot dossier",
      hero_bento: "Origin-roasted specialty coffee from Gia Lai basalt soil, crafted simply and honestly.",
      manifesto: "© Designer Coffee farms sustainably alongside growers at Fair Farm Gia Lai, roasting Fine Robusta and Liberica at origin and pouring every cup at 125A Nguyễn Đình Chiểu, Ho Chi Minh City.",
      p1_t: "Respecting soil and growers beyond third-party stickers",
      p1_d: "Moving beyond costly certification labels, Fair Farm keeps fair economic value directly with the highland growers at 788 masl.",
      p2_t: "Transparent lots from 99% ripe cherries to verified cup scores",
      p2_d: "Every roast lot is guided directly from highland farm to our Saigon cupping table without marketing smoke.",
      shop_title: "Seven current releases",
      s_lib: "Natural Wet Anaerobic · Scored 84.04 (Top 8 SEA 2025)",
      s_drama: "Natural Wet Anaerobic · Scored 83.68 · 788 masl",
      s_honeyq: "Honey Wet Anaerobic · Scored 81.7 · 99% ripe cherries",
      s_press: "Yellow Honey pressurized · Pre-order (139gr)",
      s_tornado: "Red Honey double fermentation · Fine Robusta",
      s_mixed: "Robusta, Arabica, and Liberica specialty blend",
      s_dad: "Traditional Robusta · Krong Nang, Dak Lak",
      gal_title: "From Gia Lai soil to Saigon’s red table",
      gmode_film: "Opposing Film Strips",
      gmode_stamps: "788m Memory Pinboard",
      gal_lead: "Scroll the page to glide both photography strips in opposite directions; click any frame to enlarge or switch to the 788m Pinboard.",
      gal_lead_stamps: "Seasonal memory pinboard on 788m topographic paper — click any pinned print to enlarge or filter by pin color.",
      f_all: "All",
      f_farm: "Farm 788m",
      f_roast: "Beans & Roast",
      f_cafe: "Saigon Café",
      ws_title: "Four hands-on workshops",
      ws_note: "Led directly by our founder and coffee farmer in Saigon and Gia Lai.",
      ws1_name: "Phin Filter & Vietnamese Coffee Culture",
      ws2_name: "Vietnamese Coffee Flavor Journey",
      ws3_name: "From Cherry to Cup",
      ws4_name: "Design Your Own Workshop",
      cta_title: "Visit our red table in Saigon for a fresh roast.",
      map_tab_sg: "Saigon Café · 125A NĐC",
      map_tab_farm: "Fair Farm · Gia Lai 788m",
      open_maps: "Open Google Maps ↗",
      copy_addr: "Copy address",
      msg_fb: "Message Facebook",
      ft_loc: "Verified Locations",
      open_maps_short: "Open Google Maps (Saigon)",
      open_maps_farm: "Open Google Maps (Gia Lai)",
      ft_contact: "Official Contact",
      copy_short: "Copy",
      copied_prefix: "Copied: ",
      oem_note: "<strong>OEM &amp; Corporate Gifting:</strong> Private-label coffee products crafted directly from Fair Farm Vietnam lots. Reach out via work@lopcreative.com or hotline.",
      footer_disclaimer: "<strong>Independent design proposal</strong>, not the official Designer Coffee website and does not process online orders or payments. Official Franklin fonts, brand tokens, photography, 7 products, and 4 workshops come from public pages on designer.coffee (Dec 17, 2026); pricing, hours, and schedules require owner confirmation.",
      replay_intro: "Replay Opening Intro",
      drawer_close: "Close (Esc)",
      dview_photo: "Beans / Specimen",
      dview_poster: "Packaging / Spec Card",
      roast_label: "Published Roast Profile",
      drawer_orig: "Open original product on designer.coffee",
      drawer_msg: "Inquire via official Facebook",
      drawer_note: "Independent proposal; no online checkout is processed here. Listed prices reflect Dec 17, 2026 public catalog and require owner confirmation."
    }
  };

  // =========================================================
  // 1. BULLETPROOF 4-SHADE DIRECTIONAL CHROMATIC SHAPE-WIPE ENGINE
  //    Non-overlapping 2-phase timeline, zero CSS transform collision,
  //    smooth 4-direction flow (right / up / left / down) across all wipe hosts
  // =========================================================
  const WIPE_DIRS = ["right", "up", "left", "down"];
  let globalWipeDirIdx = 0;
  const activeWipes = new WeakMap();

  function runShadeWipe(wipeEl, onSwap, direction, speedScale) {
    if (!wipeEl || prefersReduced() || !hasGSAP()) {
      if (onSwap) onSwap();
      return;
    }
    const gsap = window.gsap;
    const bands = Array.from(wipeEl.children);
    if (!bands.length) {
      if (onSwap) onSwap();
      return;
    }

    const prev = activeWipes.get(wipeEl);
    if (prev) prev.kill();

    const dir = direction || WIPE_DIRS[(globalWipeDirIdx++) % WIPE_DIRS.length];
    const s = speedScale || 1;
    const axis = (dir === "left" || dir === "right") ? "xPercent" : "yPercent";
    const startVal = (dir === "right" || dir === "down") ? -102 : 102;
    const endVal = -startVal;

    gsap.killTweensOf(bands);
    gsap.set(wipeEl, { visibility: "visible" });
    gsap.set(bands, { clearProps: "transform" });
    gsap.set(bands, { x: 0, y: 0, xPercent: 0, yPercent: 0, [axis]: startVal });

    const coverDur = 0.34 * s;
    const coverStagger = 0.045 * s;
    const fullyCoveredAt = coverDur + coverStagger * (bands.length - 1);
    const revealStart = fullyCoveredAt + 0.03 * s;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(wipeEl, { visibility: "hidden" });
        activeWipes.delete(wipeEl);
      }
    });

    tl.to(bands, {
      [axis]: 0,
      duration: coverDur,
      stagger: coverStagger,
      ease: "power3.inOut"
    }, 0)
      .call(() => {
        if (onSwap) onSwap();
      }, null, fullyCoveredAt)
      .to(bands, {
        [axis]: endVal,
        duration: 0.36 * s,
        stagger: { each: 0.045 * s, from: "end" },
        ease: "power3.inOut"
      }, revealStart);

    activeWipes.set(wipeEl, tl);
  }

  const sceneWipeEl = document.getElementById("scene-wipe");

  // =========================================================
  // 2. LIVE SAIGON CLOCK + TACTILE CLIPBOARD TOAST
  // =========================================================
  const clockEl = document.getElementById("saigon-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    } catch (_) {
      clockEl.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  const copyToast = document.getElementById("copy-toast");
  let copyToastTimer = null;

  function showCopyToast(msg) {
    if (!copyToast) return;
    clearTimeout(copyToastTimer);
    copyToast.textContent = msg;
    copyToast.classList.add("is-visible");
    copyToastTimer = setTimeout(() => {
      copyToast.classList.remove("is-visible");
    }, 2200);
  }

  function copyToClipboard(text) {
    if (!text) return;
    const done = () => showCopyToast((I18N[currentLang].copied_prefix || "Đã chép: ") + text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (cb) cb();
    } catch (_) {
      if (cb) cb();
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy));
  });

  // =========================================================
  // 3. SOLID-FILL ARCHITECTURAL PRELOADER + HERO MASKED ENTRANCE
  // =========================================================
  const loaderEl = document.getElementById("das-loader");
  const solidFill = document.getElementById("loader-hatch-fill");
  const loaderPct = document.getElementById("loader-pct");
  const loaderSkip = document.getElementById("loader-skip");
  const heroLines = Array.from(document.querySelectorAll(".hero-line-inner"));
  let loaderTl = null;

  function runHeroEntrance(immediate) {
    if (immediate || prefersReduced() || !hasGSAP()) {
      if (hasGSAP() && heroLines.length) window.gsap.set(heroLines, { clearProps: "transform,opacity" });
      return;
    }
    const gsap = window.gsap;
    if (heroLines.length) {
      gsap.killTweensOf(heroLines);
      gsap.fromTo(
        heroLines,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.86,
          stagger: 0.085,
          ease: "power4.out",
          clearProps: "transform"
        }
      );
    }
    const heroEmblem = document.querySelector(".hero-emblem");
    if (heroEmblem) {
      gsap.fromTo(
        heroEmblem,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, delay: 0.12, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  }

  function finishLoaderImmediate(withEntrance) {
    if (loaderTl) loaderTl.kill();
    document.body.classList.remove("is-loading");
    document.documentElement.classList.add("skip-preloader");
    loaderEl?.classList.add("is-done");
    if (lenisInstance) lenisInstance.start();
    runHeroEntrance(!withEntrance);
  }

  function playLoader() {
    if (!loaderEl || prefersReduced() || !hasGSAP()) {
      finishLoaderImmediate(false);
      return;
    }
    const gsap = window.gsap;
    if (loaderTl) loaderTl.kill();
    if (lenisInstance) lenisInstance.stop();
    document.documentElement.classList.remove("skip-preloader");
    document.body.classList.add("is-loading");
    loaderEl.classList.remove("is-done");

    gsap.set(loaderEl, { yPercent: 0 });
    gsap.set(solidFill, { scaleY: 0.04 });
    if (heroLines.length) gsap.set(heroLines, { yPercent: 108 });
    const c = { v: 0 };

    loaderTl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("is-loading");
        loaderEl.classList.add("is-done");
        if (lenisInstance) lenisInstance.start();
      }
    });

    loaderTl
      .to(solidFill, { scaleY: 1, duration: 1.45, ease: "power2.inOut" }, 0)
      .to(c, {
        v: 100,
        duration: 1.45,
        ease: "power2.inOut",
        onUpdate: () => {
          if (loaderPct) loaderPct.textContent = String(Math.round(c.v)).padStart(2, "0") + "%";
        }
      }, 0)
      .call(() => runHeroEntrance(false), null, 1.56)
      .to(loaderEl, { yPercent: -102, duration: 0.95, ease: "power4.inOut" }, 1.6);
  }

  loaderSkip?.addEventListener("click", () => finishLoaderImmediate(true));
  const triggerReplay = () => {
    closeMenu();
    window.scrollTo({ top: 0 });
    playLoader();
  };
  document.getElementById("replay-intro")?.addEventListener("click", triggerReplay);
  document.getElementById("bnav-replay")?.addEventListener("click", triggerReplay);

  // =========================================================
  // 4. FULLSCREEN BOLD-NAV + LIVE CHAPTER PREVIEW + CHROMATIC SCENE JUMP
  // =========================================================
  const menuToggle = document.getElementById("menu-toggle");
  const menuBtnText = document.getElementById("menu-btn-text");
  const boldNav = document.getElementById("bold-nav");
  const bnavRows = Array.from(document.querySelectorAll(".bnav-row"));
  const bnavPreviewMedia = document.getElementById("bnav-preview-media");
  const bnavPreviewWipe = bnavPreviewMedia?.querySelector(".wipe-layer");
  const bnavPreviewImg = document.getElementById("bnav-preview-img");
  const bnavPreviewTitle = document.getElementById("bnav-preview-title");
  let activeBnavHref = "#coffees";
  let bnavHoverTimer = null;

  function renderBnavPreview(href) {
    const meta = BNAV_PREVIEWS[href];
    if (!meta) return;
    if (bnavPreviewImg) {
      bnavPreviewImg.src = meta.img;
      bnavPreviewImg.alt = meta[currentLang];
    }
    if (bnavPreviewTitle) {
      bnavPreviewTitle.textContent = meta[currentLang];
    }
  }

  function openMenu() {
    if (!boldNav) return;
    boldNav.classList.add("is-open");
    boldNav.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    menuToggle?.setAttribute("aria-expanded", "true");
    if (menuBtnText) menuBtnText.textContent = "CLOSE";
    if (lenisInstance) lenisInstance.stop();

    if (!prefersReduced() && hasGSAP() && bnavRows.length) {
      window.gsap.killTweensOf(bnavRows);
      window.gsap.fromTo(
        bnavRows,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity"
        }
      );
    }
  }

  function closeMenu() {
    if (!boldNav || !boldNav.classList.contains("is-open")) return;
    clearTimeout(bnavHoverTimer);
    boldNav.classList.remove("is-open");
    boldNav.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuBtnText) menuBtnText.textContent = "MENU";
    if (lenisInstance) lenisInstance.start();
  }

  menuToggle?.addEventListener("click", () => {
    if (boldNav?.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  bnavRows.forEach((row, idx) => {
    const href = row.getAttribute("href");
    if (!href || !BNAV_PREVIEWS[href]) return;
    const previewHandler = () => {
      if (href === activeBnavHref) return;
      clearTimeout(bnavHoverTimer);
      bnavHoverTimer = setTimeout(() => {
        const prevIdx = Object.keys(BNAV_PREVIEWS).indexOf(activeBnavHref);
        activeBnavHref = href;
        runShadeWipe(bnavPreviewWipe, () => renderBnavPreview(href), idx >= prevIdx ? "up" : "down", 0.78);
      }, 65);
    };
    row.addEventListener("mouseenter", previewHandler);
    row.addEventListener("focus", previewHandler);
  });

  document.querySelectorAll("[data-scene-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = href && href.startsWith("#") ? document.querySelector(href) : null;
      if (!target) { closeMenu(); return; }
      e.preventDefault();
      runShadeWipe(sceneWipeEl, () => {
        closeMenu();
        const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 58);
        if (lenisInstance) lenisInstance.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      }, null, 0.9);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && boldNav?.classList.contains("is-open")) {
      closeMenu();
      menuToggle?.focus();
    }
  });

  // =========================================================
  // 5. HERO LEFT ARCHITECTURAL MACRO STAGE & RIGHT PHOTO STAGE
  //    Hover-revealed left/right edge buttons for fast switching
  // =========================================================
  const FAST_MANUAL_WIPE = 0.54;
  const heroChamberWrap = document.getElementById("hero-chamber-wrap");
  const heroSpecBtn = document.getElementById("hero-specimen-btn");
  const heroSpecCta = document.getElementById("hero-spec-cta");
  const heroSpecMedia = document.getElementById("hero-specimen-media");
  const heroSpecWipe = heroSpecMedia?.querySelector(".wipe-layer");
  const heroSpecImg = document.getElementById("hero-spec-img");
  const heroSpecName = document.getElementById("hero-spec-name");
  const heroSpecProcess = document.getElementById("hero-spec-process");
  const heroSpecMeta = document.getElementById("hero-spec-meta");
  const heroSpecPrice = document.getElementById("hero-spec-price");
  const heroSpecPrev = document.getElementById("hero-spec-prev");
  const heroSpecNext = document.getElementById("hero-spec-next");
  let heroSpecIdx = 0;
  let heroSpecTimer = null;
  let heroStageHovered = false;

  function cycleHeroSpecimen(nextIndex, forcedDir, speedScale) {
    if (!heroSpecImg) return;
    const targetIdx = (nextIndex + HERO_SPECIMENS.length) % HERO_SPECIMENS.length;
    if (targetIdx === heroSpecIdx && forcedDir !== "force") return;
    heroSpecIdx = targetIdx;
    const item = HERO_SPECIMENS[heroSpecIdx];
    runShadeWipe(heroSpecWipe, () => {
      heroSpecImg.src = item.img;
      heroSpecImg.alt = item.name;
      if (heroSpecName) heroSpecName.textContent = item.name;
      if (heroSpecProcess) heroSpecProcess.textContent = item.process;
      if (heroSpecMeta) heroSpecMeta.textContent = item.meta;
      if (heroSpecPrice) heroSpecPrice.textContent = item.price;
      if (heroSpecBtn) {
        heroSpecBtn.dataset.open = item.id;
        heroSpecBtn.setAttribute("aria-label", `Mở hồ sơ chi tiết ${item.name}`);
      }
      if (heroSpecCta) heroSpecCta.dataset.open = item.id;
    }, forcedDir, speedScale || 0.92);
  }

  heroSpecPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    cycleHeroSpecimen(heroSpecIdx - 1, "right", FAST_MANUAL_WIPE);
    syncHeroLoops();
  });

  heroSpecNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    cycleHeroSpecimen(heroSpecIdx + 1, "left", FAST_MANUAL_WIPE);
    syncHeroLoops();
  });

  heroChamberWrap?.addEventListener("mouseenter", () => {
    heroStageHovered = true;
    clearInterval(heroSpecTimer);
  });
  heroChamberWrap?.addEventListener("mouseleave", () => {
    heroStageHovered = false;
    syncHeroLoops();
  });

  const bentoFrame = document.getElementById("bento-reel-frame");
  const bentoWipe = bentoFrame?.querySelector(".wipe-layer");
  const bentoImgs = bentoFrame ? Array.from(bentoFrame.querySelectorAll("img")) : [];
  const bentoPrev = document.getElementById("bento-prev");
  const bentoNext = document.getElementById("bento-next");
  let bentoIdx = 0;
  let bentoTimer = null;
  let bentoStageHovered = false;
  let heroInView = true;

  function showBentoSlide(nextIndex, forcedDir, speedScale) {
    if (!bentoImgs.length) return;
    const targetIdx = (nextIndex + bentoImgs.length) % bentoImgs.length;
    if (targetIdx === bentoIdx) return;
    const dir = forcedDir || WIPE_DIRS[(globalWipeDirIdx++) % WIPE_DIRS.length];
    bentoIdx = targetIdx;
    runShadeWipe(bentoWipe, () => {
      bentoImgs.forEach((img, idx) => img.classList.toggle("is-active", idx === bentoIdx));
    }, dir, speedScale || 0.92);
  }

  bentoPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    showBentoSlide(bentoIdx - 1, "right", FAST_MANUAL_WIPE);
    syncHeroLoops();
  });

  bentoNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    showBentoSlide(bentoIdx + 1, "left", FAST_MANUAL_WIPE);
    syncHeroLoops();
  });

  bentoFrame?.addEventListener("click", () => {
    showBentoSlide(bentoIdx + 1, "left", FAST_MANUAL_WIPE);
    syncHeroLoops();
  });

  bentoFrame?.addEventListener("mouseenter", () => {
    bentoStageHovered = true;
    clearInterval(bentoTimer);
  });
  bentoFrame?.addEventListener("mouseleave", () => {
    bentoStageHovered = false;
    syncHeroLoops();
  });

  function syncHeroLoops() {
    clearInterval(bentoTimer);
    clearInterval(heroSpecTimer);
    if (prefersReduced() || !heroInView || document.visibilityState !== "visible") return;
    if (!bentoStageHovered) {
      bentoTimer = setInterval(() => showBentoSlide(bentoIdx + 1), 4600);
    }
    if (!heroStageHovered) {
      heroSpecTimer = setInterval(() => cycleHeroSpecimen(heroSpecIdx + 1), 6200);
    }
  }

  // =========================================================
  // 6. TOP-DOWN SCROLL-REVEAL MANIFESTO (SEQUENTIAL WORD ILLUMINATION)
  // =========================================================
  const manifestoEl = document.getElementById("manifesto-text");
  let manifestoWords = [];
  let manifestoScrollTrigger = null;

  function paintManifestoProgress(progress) {
    const n = manifestoWords.length;
    if (!n) return;
    const p = Math.min(1, Math.max(0, progress));
    const head = p * (n + 2.5);
    for (let i = 0; i < n; i++) {
      const local = Math.min(1, Math.max(0, (head - i) / 2.6));
      const op = 0.18 + 0.82 * local;
      manifestoWords[i].style.setProperty("--w-op", op.toFixed(3));
    }
  }

  function setupManifestoScroll() {
    if (!manifestoEl) return;
    if (manifestoScrollTrigger) {
      manifestoScrollTrigger.kill();
      manifestoScrollTrigger = null;
    }
    if (prefersReduced() || !hasGSAP() || !window.ScrollTrigger) {
      manifestoEl.classList.remove("has-scroll-reveal");
      manifestoWords.forEach((w) => w.style.setProperty("--w-op", "1"));
      return;
    }

    manifestoEl.classList.add("has-scroll-reveal");
    paintManifestoProgress(0);

    manifestoScrollTrigger = window.ScrollTrigger.create({
      trigger: manifestoEl,
      start: "top 82%",
      end: "bottom 42%",
      scrub: 0.35,
      invalidateOnRefresh: true,
      onUpdate: (self) => paintManifestoProgress(self.progress)
    });
  }

  function buildManifestoWords(rawText) {
    if (!manifestoEl) return;
    const text = (rawText || manifestoEl.textContent || "").trim();
    const parts = text.split(/\s+/);
    manifestoEl.innerHTML = parts
      .map((word) => `<span class="m-word">${word}</span>`)
      .join(" ");
    manifestoWords = Array.from(manifestoEl.querySelectorAll(".m-word"));
    if (manifestoScrollTrigger) setupManifestoScroll();
  }
  buildManifestoWords();

  // =========================================================
  // 7. SEVEN-LOT SPECIMEN DECK HUD (ROLLING ODOMETER + DIRECT JUMP)
  // =========================================================
  const hdeckViewport = document.querySelector(".hdeck-viewport");
  const curNumEl = document.getElementById("hdeck-cur");
  const odoTrackEl = document.getElementById("hdeck-odo-track");
  const lotStepBtns = Array.from(document.querySelectorAll("#deck-lot-steps .lot-step-btn"));
  const beanCards = Array.from(document.querySelectorAll(".bean-card"));
  let currentDeckLot = 1;

  function setDeckActiveLot(n, force) {
    const clamped = Math.min(7, Math.max(1, n));
    if (clamped === currentDeckLot && !force) return;
    currentDeckLot = clamped;
    if (curNumEl) curNumEl.textContent = String(clamped).padStart(2, "0");
    if (odoTrackEl) {
      const pct = (((clamped - 1) * 100) / 7).toFixed(4);
      odoTrackEl.style.transform = `translate3d(0, -${pct}%, 0)`;
    }
    lotStepBtns.forEach((btn, i) => {
      const isCur = i === clamped - 1;
      btn.classList.toggle("is-current", isCur);
      btn.classList.toggle("is-passed", i < clamped - 1);
      if (isCur) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
  }

  lotStepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Math.min(6, Math.max(0, Number(btn.dataset.lotIdx || 0)));
      if (hdeckScrollTrigger) {
        const targetY = hdeckScrollTrigger.start + (idx / 6) * (hdeckScrollTrigger.end - hdeckScrollTrigger.start);
        if (lenisInstance && !prefersReduced()) {
          lenisInstance.scrollTo(targetY, { duration: 0.92 });
        } else {
          window.scrollTo({ top: targetY, behavior: prefersReduced() ? "auto" : "smooth" });
        }
      } else if (hdeckViewport && beanCards[idx]) {
        const left = Math.max(0, beanCards[idx].offsetLeft - 18);
        hdeckViewport.scrollTo({ left, behavior: prefersReduced() ? "auto" : "smooth" });
        setDeckActiveLot(idx + 1);
      }
    });
  });

  if (hdeckViewport) {
    hdeckViewport.addEventListener("scroll", () => {
      if (hdeckScrollTrigger) return;
      const max = Math.max(1, hdeckViewport.scrollWidth - hdeckViewport.clientWidth);
      const p = Math.min(1, Math.max(0, hdeckViewport.scrollLeft / max));
      setDeckActiveLot(Math.round(p * 6) + 1);
    }, { passive: true });
  }

  // =========================================================
  // 8. INTERACTIVE WORKSHOPS STAGE (DEBOUNCED HOVER + INSTANT CLICK + DIRECTIONAL WIPE)
  // =========================================================
  const wsRows = Array.from(document.querySelectorAll(".ws-row"));
  const wsStageMedia = document.getElementById("ws-stage-media");
  const wsStageWipe = wsStageMedia?.querySelector(".wipe-layer");
  const wsStageImg = document.getElementById("ws-stage-img");
  const wsDockNum = document.getElementById("ws-dock-num");
  const wsDockTag = document.getElementById("ws-dock-tag");
  const wsDockTitle = document.getElementById("ws-dock-title");
  const wsDockDesc = document.getElementById("ws-dock-desc");
  const wsDockCta = document.getElementById("ws-dock-cta");
  const wsDockOrig = document.getElementById("ws-dock-orig");
  let activeWsIdx = 0;
  let wsHoverTimer = null;

  function renderWorkshopContent(idx) {
    const item = WORKSHOPS[idx];
    if (!item) return;
    const copy = item[currentLang];
    if (wsStageImg) { wsStageImg.src = item.img; wsStageImg.alt = copy.title; }
    if (wsDockNum) wsDockNum.textContent = item.num;
    if (wsDockTag) wsDockTag.textContent = item.tag;
    if (wsDockTitle) wsDockTitle.textContent = copy.title;
    if (wsDockDesc) wsDockDesc.textContent = copy.desc;
    if (wsDockCta) { wsDockCta.textContent = copy.cta; wsDockCta.href = item.ctaHref; }
    if (wsDockOrig) { wsDockOrig.textContent = copy.orig; wsDockOrig.href = item.origHref; }
  }

  function selectWorkshop(idx, withWipe) {
    if (idx === activeWsIdx && withWipe) return;
    const prev = activeWsIdx;
    activeWsIdx = idx;
    wsRows.forEach((r, i) => {
      const on = i === idx;
      r.classList.toggle("is-active", on);
      r.setAttribute("aria-selected", String(on));
    });

    if (withWipe) {
      const dir = idx > prev ? "up" : "down";
      runShadeWipe(wsStageWipe, () => renderWorkshopContent(idx), dir, 0.85);
    } else {
      renderWorkshopContent(idx);
    }
  }

  wsRows.forEach((row) => {
    const idx = Number(row.dataset.ws || 0);
    row.addEventListener("click", () => {
      clearTimeout(wsHoverTimer);
      selectWorkshop(idx, true);
    });
    row.addEventListener("mouseenter", () => {
      if (!isFineDesktop() || idx === activeWsIdx) return;
      clearTimeout(wsHoverTimer);
      wsHoverTimer = setTimeout(() => selectWorkshop(idx, true), 90);
    });
  });

  // =========================================================
  // 9. DUAL-MODE GALLERY (PURE EDITORIAL PINBOARD UI <-> FILM STRIPS) + MAP SWITCHER
  // =========================================================
  const galSectionEl = document.getElementById("gallery");
  const galRowsEl = document.getElementById("gal-rows");
  const stampCanvasEl = document.getElementById("stamp-canvas");
  const galModeWipe = document.getElementById("gal-mode-wipe");
  const galModeBtns = Array.from(document.querySelectorAll(".gal-mode-btn"));
  const galLeadEl = document.getElementById("gal-lead");
  const galFilterBtns = Array.from(document.querySelectorAll(".gal-filter-btn"));
  const galTiles = Array.from(document.querySelectorAll(".gal-tile"));
  const stampItems = Array.from(document.querySelectorAll(".stamp-item"));
  let currentGalMode = "stamps";
  let galInView = false;

  if ("IntersectionObserver" in window && galSectionEl) {
    new IntersectionObserver(
      (entries) => {
        galInView = entries[0].isIntersecting;
      },
      { threshold: 0.04 }
    ).observe(galSectionEl);
  }

  function applyGalModeDOM(mode) {
    const isStamps = mode === "stamps";
    if (galRowsEl) {
      galRowsEl.hidden = isStamps;
      galRowsEl.style.display = isStamps ? "none" : "";
    }
    if (stampCanvasEl) {
      stampCanvasEl.hidden = !isStamps;
      stampCanvasEl.style.display = isStamps ? "" : "none";
    }
    if (galLeadEl) {
      const key = isStamps ? "gal_lead_stamps" : "gal_lead";
      galLeadEl.textContent = I18N[currentLang][key] || galLeadEl.textContent;
    }
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  galModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.galMode;
      if (!nextMode || nextMode === currentGalMode) return;
      currentGalMode = nextMode;
      galModeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.galMode === nextMode)));
      const dir = nextMode === "stamps" ? "left" : "right";
      runShadeWipe(galModeWipe, () => applyGalModeDOM(nextMode), dir, 0.85);
    });
  });

  galFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      galFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      galTiles.forEach((tile) => {
        const match = f === "all" || tile.dataset.cat === f;
        tile.classList.toggle("is-dim", !match);
      });
      stampItems.forEach((stamp) => {
        const match = f === "all" || stamp.dataset.cat === f;
        stamp.classList.toggle("is-dim", !match);
      });
    });
  });

  const MAPS = {
    saigon: {
      embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.44!2d106.6867036!3d10.7771675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f004bc96dc3%3A0x737d460b1061eb2e!2sDesigner%20Coffee%20-%20Specialty%20Vietnamese%20C%C3%A0%20Ph%C3%AA!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn",
      link: "https://maps.app.goo.gl/pfAYQzETkzwYez8Y6",
      img: "assets/cafe-1.jpg",
      coords: "10.7772°N · 106.6893°E",
      title: "Designer Coffee — Saigon Café",
      addr: "125A Nguyễn Đình Chiểu, Xuân Hòa, TP. Hồ Chí Minh"
    },
    farm: {
      embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15490.0!2d107.9220087!3d13.9187103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316c23af36507fbf%3A0x57ad1622c93053f9!2sFair%20Farm!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn",
      link: "https://maps.app.goo.gl/xsbs35a1wqGwPgU7A",
      img: "assets/farm-253.jpg",
      coords: "13.9187°N · 107.9246°E · 788 MASL",
      title: "Fair Farm Vietnam — Ia Grai, Gia Lai",
      addr: "Gao / Ia Grai, Gia Lai — Vùng nguyên liệu 788m"
    }
  };

  const mapTabs = Array.from(document.querySelectorAll(".visit-tab"));
  const mapFrame = document.getElementById("visit-map-frame");
  const mapWipe = document.getElementById("visit-map-wipe");
  const mapLink = document.getElementById("visit-maps-link");
  const mapCardImg = document.getElementById("visit-card-img");
  const mapCoords = document.getElementById("visit-map-coords");
  const mapTitle = document.getElementById("visit-map-title");
  const mapAddr = document.getElementById("visit-map-addr");
  const mapCopyBtn = document.getElementById("visit-copy-addr");
  let activeMapKey = "saigon";
  let mapHydrated = false;

  function hydrateMap(url) {
    if (!mapFrame) return;
    const targetUrl = url || mapFrame.dataset.src || MAPS.saigon.embed;
    if (targetUrl && mapFrame.getAttribute("src") !== targetUrl) {
      mapFrame.setAttribute("src", targetUrl);
    }
    mapHydrated = true;
  }

  const visitSec = document.getElementById("visit");
  if (mapFrame) {
    if ("IntersectionObserver" in window && visitSec) {
      const mapObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            hydrateMap();
            mapObs.disconnect();
          }
        },
        { rootMargin: "1200px 0px" }
      );
      mapObs.observe(visitSec);
    }
    setTimeout(() => { if (!mapHydrated) hydrateMap(); }, 1800);
  }

  mapTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.map;
      const data = MAPS[key];
      if (!data || key === activeMapKey) return;
      const dir = key === "farm" ? "right" : "left";
      activeMapKey = key;
      mapTabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));

      runShadeWipe(mapWipe, () => {
        hydrateMap(data.embed);
        if (mapFrame) mapFrame.title = data.title;
        if (mapLink) mapLink.href = data.link;
        if (mapCardImg) { mapCardImg.src = data.img; mapCardImg.alt = data.title; }
        if (mapCoords) mapCoords.textContent = data.coords;
        if (mapTitle) mapTitle.textContent = data.title;
        if (mapAddr) mapAddr.textContent = data.addr;
        if (mapCopyBtn) mapCopyBtn.dataset.copy = data.addr;
      }, dir, 0.95);
    });
  });

  // =========================================================
  // 10. UPGRADED SPECIMEN DOSSIER + FULL GALLERY LIGHTBOX + BILINGUAL
  // =========================================================
  const dialog = document.getElementById("specimen-dialog");
  const closeBtn = document.getElementById("drawer-close");
  const drawerPrevBtn = document.getElementById("drawer-prev");
  const drawerNextBtn = document.getElementById("drawer-next");
  const drawerStageFrame = document.getElementById("drawer-stage-frame");
  const drawerImgMain = document.getElementById("drawer-img-main");
  const drawerWipe = document.getElementById("drawer-wipe");
  const drawerViewBtns = Array.from(document.querySelectorAll(".drawer-view-btn"));
  const drawerRoastVal = document.getElementById("drawer-roast-val");
  const drawerRoastSpans = Array.from(document.querySelectorAll("#drawer-roast-bars span"));
  let activeDrawerKey = "liberica-99";
  let activeDrawerView = "photo";
  let lastTrigger = null;

  function renderDrawerContent(id, view) {
    const p = PRODUCTS[id];
    if (!p) return;
    activeDrawerKey = id;
    activeDrawerView = view || "photo";
    const idx = Math.max(0, PRODUCT_KEYS.indexOf(id));
    const numStr = String(idx + 1).padStart(2, "0");

    const codeEl = document.getElementById("drawer-code");
    if (codeEl) codeEl.textContent = (currentLang === "vi" ? "Hồ sơ " : "Specimen ") + numStr + " / 07";

    const titleEl = document.getElementById("drawer-title");
    if (titleEl) titleEl.textContent = p.name;

    const priceEl = document.getElementById("drawer-price");
    if (priceEl) priceEl.textContent = p.price;

    if (drawerImgMain) {
      drawerImgMain.src = activeDrawerView === "poster" ? p.poster : p.photo;
      drawerImgMain.alt = activeDrawerView === "poster" ? p.name + " packaging" : p.name;
    }

    drawerViewBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.dview === activeDrawerView));
    });

    if (drawerRoastVal && p.roastLabel) {
      drawerRoastVal.textContent = p.roastLabel[currentLang];
    }
    drawerRoastSpans.forEach((sp) => {
      const step = Number(sp.dataset.rstep || 0);
      sp.classList.toggle("is-active", p.roastStep > 0 && step === p.roastStep);
    });

    const descEl = document.getElementById("drawer-desc");
    if (descEl) descEl.textContent = p.desc[currentLang];

    const origEl = document.getElementById("drawer-orig-link");
    if (origEl) origEl.href = p.url;

    const dl = document.getElementById("drawer-specs");
    if (dl) {
      dl.innerHTML = "";
      p.specs[currentLang].forEach(([k, v]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        row.append(dt, dd);
        dl.appendChild(row);
      });
    }
  }

  function stepDrawerLot(delta) {
    const curIdx = Math.max(0, PRODUCT_KEYS.indexOf(activeDrawerKey));
    const nextIdx = (curIdx + delta + PRODUCT_KEYS.length) % PRODUCT_KEYS.length;
    const nextKey = PRODUCT_KEYS[nextIdx];
    const dir = delta >= 0 ? "left" : "right";
    runShadeWipe(drawerWipe, () => renderDrawerContent(nextKey, "photo"), dir, 0.78);
  }

  function switchDrawerView(nextView) {
    if (!nextView || nextView === activeDrawerView) return;
    const dir = nextView === "poster" ? "up" : "down";
    runShadeWipe(drawerWipe, () => renderDrawerContent(activeDrawerKey, nextView), dir, 0.72);
  }

  function openDrawer(id, trigger) {
    const p = PRODUCTS[id];
    if (!p || !dialog) return;
    closeMenu();
    lastTrigger = trigger;
    renderDrawerContent(id, "photo");

    if (lenisInstance) lenisInstance.stop();
    if (!dialog.open) dialog.showModal();
    closeBtn?.focus();
    if (!prefersReduced() && hasGSAP()) {
      window.gsap.fromTo(dialog, { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: "power4.out", clearProps: "transform" });
    }
  }

  function closeDrawer() {
    if (!dialog || !dialog.open) return;
    const done = () => {
      dialog.close();
      if (lenisInstance) lenisInstance.start();
      if (lastTrigger) lastTrigger.focus();
    };
    if (!prefersReduced() && hasGSAP()) {
      window.gsap.to(dialog, {
        xPercent: 100,
        duration: 0.3,
        ease: "power3.in",
        onComplete: () => { window.gsap.set(dialog, { clearProps: "transform" }); done(); }
      });
    } else done();
  }

  document.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => openDrawer(el.dataset.open, el));
  });
  drawerPrevBtn?.addEventListener("click", () => stepDrawerLot(-1));
  drawerNextBtn?.addEventListener("click", () => stepDrawerLot(1));
  drawerViewBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchDrawerView(btn.dataset.dview));
  });
  drawerStageFrame?.addEventListener("click", () => {
    switchDrawerView(activeDrawerView === "photo" ? "poster" : "photo");
  });
  closeBtn?.addEventListener("click", closeDrawer);
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) closeDrawer();
  });
  dialog?.addEventListener("cancel", (e) => { e.preventDefault(); closeDrawer(); });

  // Full 12-Frame Navigable Photo Lightbox
  const lbDialog = document.getElementById("lightbox-dialog");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbCount = document.getElementById("lb-count");
  const lbPrevBtn = document.getElementById("lb-prev");
  const lbNextBtn = document.getElementById("lb-next");
  const lbWipe = document.getElementById("lb-wipe");
  const lbClose = document.getElementById("lb-close");
  let lbTrigger = null;
  let lbIdx = 0;

  const GALLERY_FRAMES = [];
  const seenLbSrc = new Set();
  [...stampItems, ...galTiles].forEach((el) => {
    const src = el.dataset.lbSrc || "";
    if (src && !seenLbSrc.has(src)) {
      seenLbSrc.add(src);
      GALLERY_FRAMES.push({ src, cap: el.dataset.lbCap || "" });
    }
  });

  function renderLightboxFrame(idx) {
    const item = GALLERY_FRAMES[idx];
    if (!item) return;
    lbIdx = idx;
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.cap;
    }
    if (lbCap) lbCap.textContent = item.cap;
    if (lbCount) {
      lbCount.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(GALLERY_FRAMES.length).padStart(2, "0")}`;
    }
  }

  function stepLightbox(delta) {
    if (!GALLERY_FRAMES.length) return;
    const nextIdx = (lbIdx + delta + GALLERY_FRAMES.length) % GALLERY_FRAMES.length;
    const dir = delta >= 0 ? "left" : "right";
    runShadeWipe(lbWipe, () => renderLightboxFrame(nextIdx), dir, 0.76);
  }

  function closeLightbox() {
    if (!lbDialog || !lbDialog.open) return;
    lbDialog.close();
    if (lenisInstance) lenisInstance.start();
    if (lbTrigger) lbTrigger.focus();
  }

  document.querySelectorAll("[data-lb-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lbDialog) return;
      lbTrigger = btn;
      const src = btn.dataset.lbSrc;
      const foundIdx = GALLERY_FRAMES.findIndex((f) => f.src === src);
      if (foundIdx >= 0) {
        renderLightboxFrame(foundIdx);
      } else {
        if (lbImg) { lbImg.src = src || ""; lbImg.alt = btn.dataset.lbCap || ""; }
        if (lbCap) lbCap.textContent = btn.dataset.lbCap || "";
      }
      if (lenisInstance) lenisInstance.stop();
      if (!lbDialog.open) lbDialog.showModal();
      lbClose?.focus();
    });
  });
  lbPrevBtn?.addEventListener("click", () => stepLightbox(-1));
  lbNextBtn?.addEventListener("click", () => stepLightbox(1));
  lbClose?.addEventListener("click", closeLightbox);
  lbDialog?.addEventListener("click", (e) => {
    if (e.target === lbDialog) closeLightbox();
  });
  lbDialog?.addEventListener("cancel", (e) => { e.preventDefault(); closeLightbox(); });

  // Keyboard Arrow Navigation inside Specimen Dossier & Lightbox
  document.addEventListener("keydown", (e) => {
    if (dialog?.open) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepDrawerLot(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepDrawerLot(1); }
    } else if (lbDialog?.open) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    }
  });

  // Bilingual Switch
  const langBtns = Array.from(document.querySelectorAll(".lang-btn"));
  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (!dict[k]) return;
      if (k === "manifesto") buildManifestoWords(dict[k]);
      else if (k === "gal_lead") {
        const key = currentGalMode === "stamps" ? "gal_lead_stamps" : "gal_lead";
        el.textContent = dict[key];
      } else if (k === "oem_note" || k === "footer_disclaimer") el.innerHTML = dict[k];
      else el.textContent = dict[k];
    });
    renderWorkshopContent(activeWsIdx);
    renderBnavPreview(activeBnavHref);
    if (heroSpecPrev) heroSpecPrev.setAttribute("aria-label", lang === "en" ? "Previous coffee lot" : "Mẫu hạt trước");
    if (heroSpecNext) heroSpecNext.setAttribute("aria-label", lang === "en" ? "Next coffee lot" : "Mẫu hạt tiếp theo");
    if (bentoPrev) bentoPrev.setAttribute("aria-label", lang === "en" ? "Previous photo" : "Ảnh trước");
    if (bentoNext) bentoNext.setAttribute("aria-label", lang === "en" ? "Next photo" : "Ảnh tiếp theo");
    if (dialog?.open) renderDrawerContent(activeDrawerKey, activeDrawerView);
  }
  langBtns.forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  // =========================================================
  // 11. OFFSCREEN PERFORMANCE GATE + TOPBAR POLARITY + RAIL WAYPOINTS
  // =========================================================
  const heroSec = document.getElementById("top");
  const topbar = document.getElementById("topbar");
  const railGaugeFill = document.getElementById("rail-gauge-fill");
  const railWaypoints = Array.from(document.querySelectorAll(".rail-wp"));
  const CHAPTER_IDS = ["top", "manifesto", "coffees", "gallery", "workshops", "visit"];

  if ("IntersectionObserver" in window && heroSec) {
    new IntersectionObserver(
      (entries) => {
        heroInView = entries[0].isIntersecting;
        syncHeroLoops();
      },
      { threshold: 0.05 }
    ).observe(heroSec);
  }
  document.addEventListener("visibilitychange", syncHeroLoops);

  function updateScrollHUD() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0.05, window.scrollY / max));
    if (railGaugeFill) railGaugeFill.style.transform = `scaleY(${p})`;

    if (topbar) {
      const probeY = 72;
      let mode = "red";
      document.querySelectorAll("[data-topbar]").forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.height > 0 && r.top <= probeY && r.bottom >= probeY) mode = sec.dataset.topbar;
      });
      topbar.classList.toggle("is-dark", mode === "dark");
      topbar.classList.toggle("is-light", mode === "light");
    }

    if (railWaypoints.length) {
      const wpProbe = window.innerHeight * 0.36;
      let activeId = "top";
      if (window.scrollY >= max - 12) {
        activeId = "visit";
      } else {
        for (let i = 0; i < CHAPTER_IDS.length; i++) {
          const sec = document.getElementById(CHAPTER_IDS[i]);
          if (sec && sec.getBoundingClientRect().top <= wpProbe) {
            activeId = CHAPTER_IDS[i];
          }
        }
      }
      railWaypoints.forEach((wp) => {
        const on = wp.dataset.wp === activeId;
        wp.classList.toggle("is-active", on);
        if (on) wp.setAttribute("aria-current", "location");
        else wp.removeAttribute("aria-current");
      });
    }
  }
  window.addEventListener("scroll", updateScrollHUD, { passive: true });
  updateScrollHUD();

  // =========================================================
  // 12. INSTANT BOOT + 3D SPECIMEN TILT + CURSOR UI + LENIS + GSAP
  // =========================================================
  function bootApp() {
    const skipParam = new URLSearchParams(window.location.search).has("skipIntro") || Boolean(window.location.hash);
    if (skipParam || prefersReduced() || !hasGSAP()) finishLoaderImmediate(false);
    else {
      playLoader();
      setTimeout(() => {
        if (document.body.classList.contains("is-loading")) finishLoaderImmediate(false);
      }, 3400);
    }

    syncHeroLoops();
    if (!hasGSAP()) return;

    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const desktopFine = isFineDesktop();
      let tickerFn = null;

      if (desktopFine && typeof window.Lenis !== "undefined") {
        lenisInstance = new window.Lenis({
          duration: 1.3,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true
        });
        if (window.ScrollTrigger) lenisInstance.on("scroll", window.ScrollTrigger.update);
        tickerFn = (time) => lenisInstance.raf(time * 1000);
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
          if (anchor.hasAttribute("data-scene-link")) return;
          anchor.addEventListener("click", (e) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (target && lenisInstance) {
              e.preventDefault();
              lenisInstance.scrollTo(target, { offset: -58 });
            }
          });
        });
      }

      // Subtle UI-Only 3-Depth Cursor Float on Scattered Pinboard (Zero Scroll Pinning, Zero Zoom)
      if (desktopFine && stampCanvasEl && stampItems.length) {
        const movers = stampItems.map((el) => {
          const d = Number(el.dataset.depth || 1);
          return {
            amp: d * 4.2,
            x: gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" })
          };
        });

        stampCanvasEl.addEventListener("pointermove", (e) => {
          if (currentGalMode !== "stamps" || !galInView) return;
          const r = stampCanvasEl.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          for (let i = 0; i < movers.length; i++) {
            movers[i].x(-dx * movers[i].amp * 2);
            movers[i].y(-dy * movers[i].amp * 1.5);
          }
        }, { passive: true });

        stampCanvasEl.addEventListener("pointerleave", () => {
          for (let i = 0; i < movers.length; i++) {
            movers[i].x(0);
            movers[i].y(0);
          }
        });
      }

      // Magnetic Contextual Cursor Follower UI
      const cursorUi = document.getElementById("cursor-ui");
      const cursorText = document.getElementById("cursor-text");
      if (desktopFine && cursorUi && cursorText) {
        const moveX = gsap.quickTo(cursorUi, "x", { duration: 0.19, ease: "power3.out" });
        const moveY = gsap.quickTo(cursorUi, "y", { duration: 0.19, ease: "power3.out" });
        const scaleTo = gsap.quickTo(cursorUi, "scale", { duration: 0.22, ease: "power3.out" });

        function setCursorTone(tone) {
          cursorUi.classList.remove("tone-red", "tone-light", "tone-dark");
          cursorUi.classList.add(tone ? `tone-${tone}` : "tone-dark");
        }

        window.addEventListener("pointermove", (e) => {
          moveX(e.clientX + 18);
          moveY(e.clientY + 18);

          const el = document.elementFromPoint(e.clientX, e.clientY);
          if (!el || el.tagName === "IFRAME" || el.closest(".stage-edge-nav")) {
            cursorUi.classList.remove("is-visible");
            return;
          }
          const labeled = el.closest("[data-cursor-label]");
          if (labeled) {
            cursorText.textContent = labeled.dataset.cursorLabel;
            setCursorTone(labeled.dataset.cursorTone || "dark");
            cursorUi.classList.add("is-visible");
          } else {
            cursorUi.classList.remove("is-visible");
          }
        }, { passive: true });

        window.addEventListener("pointerdown", () => scaleTo(0.86));
        window.addEventListener("pointerup", () => scaleTo(1));
        document.addEventListener("mouseleave", () => cursorUi.classList.remove("is-visible"));
      }

      if (window.ScrollTrigger) {
        setupManifestoScroll();
      }

      if (window.ScrollTrigger && desktopFine) {
        // Pinned Horizontal Specimen Deck (01 -> 07) + Rolling Odometer + Direct-Jump Squares
        const stage = document.getElementById("hdeck-stage");
        const track = document.getElementById("hdeck-track");

        if (stage && track) {
          const getDist = () => Math.max(0, track.scrollWidth - (window.innerWidth - 64) + 64);
          const clampSkew = gsap.utils.clamp(-1.8, 1.8);
          const skewTo = gsap.quickTo(beanCards, "skewX", { duration: 0.36, ease: "power3.out" });

          const deckTween = gsap.to(track, {
            x: () => -getDist(),
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => "+=" + getDist(),
              pin: true,
              scrub: 0.85,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const n = Math.min(7, Math.max(1, Math.round(self.progress * 6) + 1));
                setDeckActiveLot(n);
                skewTo(clampSkew(self.getVelocity() / -1250));
              },
              onScrubComplete: () => skewTo(0)
            }
          });
          hdeckScrollTrigger = deckTween.scrollTrigger;
        }

        // Gallery Opposing Vertical-Scroll Drift (Row 1: L -> R, Row 2: R -> L)
        const strip1 = document.getElementById("gal-strip-1");
        const strip2 = document.getElementById("gal-strip-2");

        if (galSectionEl && strip1 && strip2) {
          const getShift = (el) => {
            const avail = Math.max(320, galSectionEl.clientWidth || (window.innerWidth - 64));
            return Math.max(240, el.scrollWidth - avail);
          };

          gsap.fromTo(
            strip1,
            { x: () => -getShift(strip1) },
            {
              x: 0,
              ease: "none",
              scrollTrigger: {
                trigger: galSectionEl,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
                invalidateOnRefresh: true
              }
            }
          );

          gsap.fromTo(
            strip2,
            { x: 0 },
            {
              x: () => -getShift(strip2),
              ease: "none",
              scrollTrigger: {
                trigger: galSectionEl,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
                invalidateOnRefresh: true
              }
            }
          );
        }
      }

      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
        window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
      }

      if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
          const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 58);
          if (lenisInstance) lenisInstance.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        }
      }

      return () => {
        hdeckScrollTrigger = null;
        if (lenisInstance) {
          if (tickerFn) gsap.ticker.remove(tickerFn);
          lenisInstance.destroy();
          lenisInstance = null;
        }
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootApp, { once: true });
  } else {
    bootApp();
  }
})();
