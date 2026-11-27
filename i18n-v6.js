/* MAZELU V6 — copy overlay (light gallery layout).
   Loaded after i18n-data.js; overrides/extends keys per language.
   Image paths are mapped centrally so every language shares the same clean V6 assets. */
(function () {
  "use strict";
  var D = window.MAZELU_DATA || {};

  var V6 = {
    zh: {
      nav_products: "产品中心", nav_apps: "行业应用", nav_sizing: "选型初算", nav_plant: "制造实力",
      hero_eyebrow: "无锡玛泽路换热科技 · 源头工厂",
      hero_cta2: "浏览产品中心",
      stat1_v: "3,000 m²", stat1_l: "无锡胡埭自有厂房",
      stat2_v: "650+", stat2_l: "台/月 设备产能",
      stat3_v: "12", stat3_l: "大产品系列 · 支持来图定制",
      eb_products: "产品中心", eb_engineering: "核心结构", eb_apps: "行业应用",
      eb_sizing: "选型初算", eb_plant: "制造实力", eb_contact: "联系工厂",
      cat_title: "十二大换热产品系列，按应用分类呈现。",
      cat_sub: "选择产品类别浏览；点击任一机型，查看完整技术规格与车间实拍原图。",
      tab_featured: "精选", div_fin: "翅片管系列", div_ne: "新能源配套", div_heavy: "螺旋板·列管·容器", div_all: "全部 12 个系列",
      btn_inspect: "查看规格",
      photo_note: "产品图经背景净化与统一布光处理，结构与实物一致；每款规格页均附车间实拍原图，便于核验。",
      anatomy_intro: "点击右侧结构层级，查看玛泽路如何统筹防堵流速、湍流强化传热与承压密封。",
      apps_note: "现场图已清理杂物并统一调色，设备本体未做改动。",
      ledger_toggle: "查看脱敏项目业绩记录", bond_toggle: "翅片结合工艺对照",
      plant_title: "无锡胡埭 3,000 m² 自有制造基地。",
      btn_catalog: "产品目录与规格书", btn_fullpage: "完整规格页 / PDF", btn_wa: "WhatsApp 咨询", cutaway_cap: "结构示意渲染图，非实物照片", view_studio: "影棚精修图", view_shop: "车间实拍原图",
      drawer_studio_cap: "影棚精修图（背景净化、统一布光，结构不变）",
      drawer_shop_cap: "无锡车间实拍原图（未修饰）",
      drawer_specs: "核心参数",
      calc_sub: "选择换热器构型并输入四项工况，即时估算热负荷与参考换热面积，结果可一键带入询盘。",
      calc_disclaimer: "一阶估算仅供方案沟通，正式选型以工程师热力计算书为准。",
      menu_open: "打开导航", menu_close: "关闭导航"
    },
    en: {
      nav_products: "Products", nav_apps: "Applications", nav_sizing: "Sizing", nav_plant: "Manufacturing",
      hero_eyebrow: "Wuxi Mazelu · Direct manufacturer",
      hero_cta2: "Explore products",
      stat1_v: "3,000 m²", stat1_l: "own plant in Hudai, Wuxi",
      stat2_v: "650+", stat2_l: "sets per month capacity",
      stat3_v: "12", stat3_l: "product series, built to drawing",
      eb_products: "Products", eb_engineering: "Core engineering", eb_apps: "Applications",
      eb_sizing: "Thermal sizing", eb_plant: "Manufacturing", eb_contact: "Contact the factory",
      cat_title: "Twelve heat-exchanger series, organised by application.",
      cat_sub: "Choose a product group, then open any model for its full specification sheet and the original workshop photo.",
      tab_featured: "Featured", div_fin: "Finned-tube", div_ne: "New energy", div_heavy: "Spiral · Tubular · Vessels", div_all: "All 12 series",
      btn_inspect: "View specifications",
      photo_note: "Product images are background-cleaned and relit for consistency; geometry is unchanged. Every specification sheet includes the original workshop photo for verification.",
      anatomy_intro: "Select a structural zone to see how Mazelu balances anti-clogging velocity, turbulent heat transfer and pressure containment.",
      apps_note: "Site photos have been cleared of clutter and colour-matched; the equipment itself is unaltered.",
      ledger_toggle: "View anonymised project record", bond_toggle: "Fin-bonding methods compared",
      plant_title: "Our own 3,000 m² manufacturing base in Hudai, Wuxi.",
      btn_catalog: "Catalogue & datasheets", btn_fullpage: "Full spec page / PDF", btn_wa: "Ask on WhatsApp", cutaway_cap: "Structural illustration, not a photograph", view_studio: "Studio image", view_shop: "Original workshop photo",
      drawer_studio_cap: "Studio image (background cleaned, unified lighting, geometry unchanged)",
      drawer_shop_cap: "Original Wuxi workshop photo (unretouched)",
      drawer_specs: "Key parameters",
      calc_sub: "Pick an exchanger type and enter four operating values to get thermal duty and a reference area instantly, then attach the result to your inquiry in one click.",
      calc_disclaimer: "First-order estimate for discussion only; final selection follows our engineer's thermal calculation sheet.",
      menu_open: "Open navigation", menu_close: "Close navigation"
    },
    vi: {
      nav_products: "Sản phẩm", nav_apps: "Ứng dụng", nav_sizing: "Tính chọn sơ bộ", nav_plant: "Nhà máy",
      hero_eyebrow: "Wuxi Mazelu · Nhà sản xuất trực tiếp",
      hero_cta2: "Xem sản phẩm",
      stat1_v: "3.000 m²", stat1_l: "nhà xưởng riêng tại Hồ Đại, Vô Tích",
      stat2_v: "650+", stat2_l: "bộ/tháng công suất sản xuất",
      stat3_v: "12", stat3_l: "dòng sản phẩm, gia công theo bản vẽ",
      eb_products: "Sản phẩm", eb_engineering: "Kết cấu cốt lõi", eb_apps: "Ứng dụng",
      eb_sizing: "Tính chọn sơ bộ", eb_plant: "Năng lực sản xuất", eb_contact: "Liên hệ nhà máy",
      cat_title: "12 dòng thiết bị trao đổi nhiệt, phân loại theo ứng dụng.",
      cat_sub: "Chọn nhóm sản phẩm để xem; nhấn vào từng mẫu để mở bảng thông số đầy đủ và ảnh chụp gốc tại xưởng.",
      tab_featured: "Tiêu biểu", div_fin: "Ống cánh tản nhiệt", div_ne: "Năng lượng mới", div_heavy: "Tấm xoắn · Ống chùm · Bồn", div_all: "Tất cả 12 dòng",
      btn_inspect: "Xem thông số",
      photo_note: "Ảnh sản phẩm đã được làm sạch nền và đồng bộ ánh sáng; kết cấu giữ nguyên như thực tế. Mỗi bảng thông số đều kèm ảnh chụp gốc tại xưởng để đối chiếu.",
      anatomy_intro: "Chọn từng vùng kết cấu để xem cách Mazelu cân bằng tốc độ chống tắc, truyền nhiệt rối và khả năng chịu áp.",
      apps_note: "Ảnh hiện trường đã được dọn vật dụng thừa và hiệu chỉnh màu đồng nhất; bản thân thiết bị không thay đổi.",
      ledger_toggle: "Xem hồ sơ dự án (đã ẩn danh)", bond_toggle: "So sánh công nghệ ghép cánh",
      plant_title: "Cơ sở sản xuất riêng 3.000 m² tại Hồ Đại, Vô Tích.",
      btn_catalog: "Danh mục & bảng thông số", btn_fullpage: "Trang thông số / PDF", btn_wa: "Hỏi qua WhatsApp", cutaway_cap: "Hình minh họa kết cấu, không phải ảnh chụp thực tế", view_studio: "Ảnh studio", view_shop: "Ảnh gốc tại xưởng",
      drawer_studio_cap: "Ảnh studio (làm sạch nền, đồng bộ ánh sáng, giữ nguyên kết cấu)",
      drawer_shop_cap: "Ảnh gốc chụp tại xưởng Vô Tích (chưa chỉnh sửa)",
      drawer_specs: "Thông số chính",
      calc_sub: "Chọn kiểu thiết bị và nhập bốn thông số vận hành để ước tính ngay công suất nhiệt và diện tích tham khảo; kết quả có thể chuyển thẳng vào yêu cầu báo giá.",
      calc_disclaimer: "Ước tính sơ bộ chỉ để trao đổi phương án; lựa chọn chính thức theo bảng tính nhiệt của kỹ sư.",
      menu_open: "Mở menu", menu_close: "Đóng menu"
    },
    uk: {
      nav_products: "Продукція", nav_apps: "Застосування", nav_sizing: "Розрахунок", nav_plant: "Виробництво",
      hero_eyebrow: "Wuxi Mazelu · Пряме заводське виробництво",
      hero_cta2: "Переглянути продукцію",
      stat1_v: "3 000 m²", stat1_l: "власний цех у Худаї, Усі",
      stat2_v: "650+", stat2_l: "комплектів на місяць",
      stat3_v: "12", stat3_l: "серій продукції, виготовлення за кресленнями",
      eb_products: "Продукція", eb_engineering: "Ключова конструкція", eb_apps: "Застосування",
      eb_sizing: "Попередній розрахунок", eb_plant: "Виробництво", eb_contact: "Зв'язок із заводом",
      cat_title: "12 серій теплообмінного обладнання, згрупованих за застосуванням.",
      cat_sub: "Оберіть групу продукції; натисніть на модель, щоб відкрити повну технічну картку та оригінальне фото з цеху.",
      tab_featured: "Вибране", div_fin: "Оребрені труби", div_ne: "Нова енергетика", div_heavy: "Спіральні · кожухотрубні · ємності", div_all: "Усі 12 серій",
      btn_inspect: "Технічна картка",
      photo_note: "Фото продукції очищено від фону та приведено до єдиного освітлення; конструкція відповідає реальному виробу. Кожна технічна картка містить оригінальне фото з цеху для звірки.",
      anatomy_intro: "Оберіть конструктивну зону, щоб побачити, як Mazelu поєднує швидкість потоку проти засмічення, турбулентний теплообмін і міцність під тиском.",
      apps_note: "З фото об'єктів прибрано сторонні предмети та вирівняно колір; саме обладнання не змінювалося.",
      ledger_toggle: "Знеособлений реєстр проєктів", bond_toggle: "Порівняння способів кріплення оребрення",
      plant_title: "Власна виробнича база 3 000 m² у Худаї, Усі.",
      btn_catalog: "Каталог і специфікації", btn_fullpage: "Повна специфікація / PDF", btn_wa: "Написати у WhatsApp", cutaway_cap: "Схематична візуалізація конструкції, не фотографія", view_studio: "Студійне фото", view_shop: "Оригінальне фото з цеху",
      drawer_studio_cap: "Студійне фото (очищений фон, єдине освітлення, конструкція без змін)",
      drawer_shop_cap: "Оригінальне фото з цеху в Усі (без ретуші)",
      drawer_specs: "Основні параметри",
      calc_sub: "Оберіть тип апарата та введіть чотири робочі параметри: система покаже теплове навантаження й орієнтовну площу; результат можна одразу додати до запиту.",
      calc_disclaimer: "Попередня оцінка лише для обговорення; остаточний підбір виконується за тепловим розрахунком інженера.",
      menu_open: "Відкрити меню", menu_close: "Закрити меню"
    }
  };

  /* Shared V6 imagery (same files for every language). */
  var STUDIO = function (id) { return "assets/v6/studio-" + id + ".webp"; };
  var APP_IMG = ["assets/v6/app-pv.webp", "assets/v6/app-h2.webp", "assets/v6/app-power.webp", "assets/v6/app-dryer.webp"];
  var PROC_IMG = {
    0: "assets/v6/proc-laser.webp",
    1: "assets/v6/proc-finpress.webp",
    2: "assets/v6/proc-roll.webp",
    4: "assets/v6/proc-weld.webp"
  };

  Object.keys(V6).forEach(function (lang) {
    var d = D[lang];
    if (!d) return;
    Object.keys(V6[lang]).forEach(function (k) { d[k] = V6[lang][k]; });
    (d.products || []).forEach(function (p) { p.studio = STUDIO(p.id); p.shop = "assets/v6/shop-" + p.id + ".webp"; });
    (d.apps_cards || []).forEach(function (c, i) { if (APP_IMG[i]) c.img = APP_IMG[i]; });
    (d.procs || []).forEach(function (pr, i) { if (PROC_IMG[i]) pr.img = PROC_IMG[i]; });
  });
})();
