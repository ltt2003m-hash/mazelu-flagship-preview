/* ==========================================================================
   MAZELU MONOCHROME TITAN — V4 APPLICATION & MOTION ENGINE
   Features:
   1. GSAP + ScrollTrigger Pinned 3D Cutaway Scrollytelling (with native rAF fallback)
   2. 4-Language Industrial Localization (EN / VI / UK / ZH — zero RU/VK)
   3. Studio Reconstruction vs. Unretouched Shop Floor Verification Toggle
   4. Interactive First-Order Thermal Sizing Engine + One-Click RFQ Injection
   5. Accessible Video Controls & Reduced-Motion Compliance
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    en: {
      nav_anatomy: "Thermal Anatomy",
      nav_equipment: "Equipment",
      nav_sizing: "Thermal Sizing",
      nav_plant: "Wuxi Plant",
      nav_cta: "Submit Drawings",
      hero_title: "Unclogged heat recovery built to your plant drawings.",
      hero_sub: "Custom 304, 316L, and titanium spiral, flue-gas, and tubular exchangers fabricated directly at our Wuxi Hudai heavy bay.",
      hero_cta: "Request Drawing & Thermal Review",
      anatomy_title: "Engineered from the flow channel outward.",
      anatomy_intro: "Scroll or select an internal zone to inspect how concentric single-channel geometry eliminates slurry plugging and dead zones.",
      anat_0_h: "Self-scouring concentric single channel",
      anat_0_p: "When fiber, starch mash, or wastewater solids settle locally, cross-sectional velocity rises immediately at that point and flushes deposits out before scale hardens.",
      anat_0_s: "Channel gap: 8 mm to 28 mm tailored to solid particle size",
      anat_1_h: "Equidistant welded spacer stud matrix",
      anat_1_p: "Dense rows of CNC-welded stainless distance pins lock plate pitch under vacuum or thermal cycling while inducing intense boundary-layer turbulence at low head loss.",
      anat_1_s: "True counter-current approach down to 2 °C terminal ΔT",
      anat_2_h: "Atmospheric & low-pressure green-zone envelope",
      anat_2_p: "Focused on atmospheric, vacuum condensation, and low-pressure process loops so overseas plants deploy replacement hardware fast without high-pressure vessel bottlenecks.",
      anat_2_s: "Export sweet spot: ≤ 0.5 bar (Europe/UA) · ≤ 0.7 bar (Vietnam)",
      cat_title: "Six thermal configurations built to match existing nozzle envelopes.",
      cat_sub: "Switch between monochrome studio reconstructions and unretouched Wuxi shop-floor verification photographs.",
      view_studio: "Studio Reconstruction",
      view_shop: "Unretouched Shop Photo",
      p1_h: "Slurry & effluent spiral plate exchanger",
      p1_p: "Handles cassava mash, dyeing wastewater, pulp black liquor, and crude sunflower oil heating where gasketed plate packs plug within shifts.",
      p2_h: "Boiler flue-gas waste-heat air preheater",
      p2_p: "Recovers exhaust heat from biomass, wood-pellet, rice-husk, and gas boilers to preheat combustion or drying air with soot-shedding fin pitch.",
      p3_h: "Removable-cover steam & hot-water air heater",
      p3_p: "Bolted return-bend inspection covers let maintenance crews rod out tube bores and drain winter condensate without cutting duct flanges.",
      p4_h: "Vacuum & solvent recovery tubular condenser",
      p4_p: "Precision-expanded and TIG seal-welded tube sheets for distillation overhead vapors, extraction condensers, and process cooling.",
      p5_h: "Drop-in OEM replacement finned coil",
      p5_p: "Built strictly to corroded sample dimensions or AHU cabinet envelopes, delivered holding positive nitrogen or hydro-test gauge pressure.",
      p6_h: "Atmospheric jacketed mixing & buffer vessel",
      p6_p: "Companion stainless steel batching tanks with dimple or half-pipe thermal jackets, agitator nozzles, and export-ready timber skid framing.",
      lbl_ref: "Reference",
      lbl_area: "Design range",
      lbl_alloy: "Metallurgy",
      btn_load_calc: "Load into thermal sizing →",
      calc_title: "Estimate heat duty and preliminary transfer area.",
      calc_sub: "Run a quick first-order balance before submitting drawings to our Wuxi thermal engineers for exact tube-sheet or spiral layout.",
      calc_equip_lbl: "Target exchanger architecture",
      calc_medium_lbl: "Process side medium",
      calc_flow_lbl: "Mass flow rate (kg/h)",
      calc_tin_lbl: "Process inlet temperature (°C)",
      calc_tout_lbl: "Process target outlet (°C)",
      calc_lmtd_lbl: "Estimated log-mean ΔT (°C)",
      calc_alloy_lbl: "Preferred wetted metallurgy",
      out_duty_lbl: "Calculated thermal duty",
      out_area_lbl: "Preliminary surface area",
      out_kcal_lbl: "Thermal equivalent",
      btn_attach_rfq: "Attach Estimate to Engineering RFQ",
      plant_title: "Direct heavy-bay fabrication in Hudai Town, Wuxi.",
      plant_sub: "Unscripted shop footage from No. 18 Dingxiang East Road: CNC studded sheet winding, manifold arc welding, and overhead crane shell assembly.",
      video_caption: "Wuxi Hudai Workshop · Studded spiral core winding, nozzle welding & shell hoisting",
      proc_1_h: "CNC sheet blanking & beveling",
      proc_1_p: "In-house laser cutting and hydraulic plate shearing maintain strict strip width and weld-prep tolerances before rolling.",
      proc_2_h: "Full-penetration seam & stud welding",
      proc_2_p: "Spacer pins, edge closures, and flanged nozzles undergo hydrostatic or pneumatic pressure holding prior to release.",
      proc_3_h: "Custom flange & retrofit matching",
      proc_3_p: "Nozzle orientations and bolt circles machined to EN 1092, ASME B16.5, JIS, or existing plant tie-in coordinates.",
      proc_4_h: "Export crating & mill traceability",
      proc_4_p: "Shipped with mill material test reports, hydro-test records, GA drawings, blind-flanged nozzles, and fumigated skids.",
      rfq_title: "Send operating parameters or drawings for direct factory costing.",
      rfq_sub: "You deal directly with our Wuxi fabrication engineering desk. Share flow rates, fluid properties, or dimensional sketches to receive a general arrangement proposal and ex-works or CIF quotation.",
      cnt_plant: "Manufacturing plant",
      cnt_email: "Engineering RFQ desk",
      cnt_tel: "Direct phone / WhatsApp",
      cnt_scope: "Fabrication & compliance scope",
      cnt_scope_val: "Custom atmospheric, vacuum, and low-pressure process exchangers with mill certificates & shop hydro-test documentation",
      f_name: "Your name & role",
      f_company: "Company & country",
      f_email: "Work email",
      f_phone: "WhatsApp / phone (optional)",
      f_specs: "Duty parameters, fluid media & dimensional constraints",
      btn_send_rfq: "Compose Engineering RFQ Email",
      btn_copy_rfq: "Copy formatted RFQ summary",
      video_pause: "Pause",
      video_play: "Play",
      err_required: "Please complete your name, company, valid work email, and duty parameters.",
      status_copied: "Formatted RFQ summary copied. Paste into email or WhatsApp (+86 187 9561 3962).",
      status_mailto: "Opening your email client addressed to sales@wxjnhr.com…"
    },
    vi: {
      nav_anatomy: "Cấu trúc nhiệt",
      nav_equipment: "Thiết bị",
      nav_sizing: "Tính toán sơ bộ",
      nav_plant: "Nhà máy Vô Tích",
      nav_cta: "Gửi bản vẽ",
      hero_title: "Thu hồi nhiệt chống tắc nghẽn chế tạo theo bản vẽ nhà máy.",
      hero_sub: "Thiết bị trao đổi nhiệt xoắn ốc, thu hồi nhiệt khói lò và ống chùm bằng inox 304, 316L, Titan sản xuất trực tiếp tại xưởng Hồ Đãi, Vô Tích.",
      hero_cta: "Yêu cầu kiểm tra nhiệt & bản vẽ",
      anatomy_title: "Thiết kế tối ưu từ rãnh dòng chảy bên trong.",
      anatomy_intro: "Cuộn trang hoặc chọn từng vùng để xem kênh đơn đồng tâm tự làm sạch dịch sắn, nước thải dệt nhuộm và bùn sợi.",
      anat_0_h: "Kênh xoắn đơn tự xói rửa chống bám cặn",
      anat_0_p: "Khi bã sắn, sợi giấy hoặc cặn nước thải lắng cục bộ, vận tốc dòng chảy tại điểm hẹp tăng tức thì để cuốn trôi cặn trước khi đóng rắn.",
      anat_0_s: "Khe kênh: 8 mm đến 28 mm tùy kích thước hạt rắn",
      anat_1_h: "Ma trận chốt định距 hàn CNC chịu chân không",
      anat_1_p: "Hàng chốt inox hàn đều giữ cứng khoảng cách tấm dưới áp suất âm và tạo dòng rối cưỡng bức truyền nhiệt cao với tổn thất áp thấp.",
      anat_1_s: "Ngược chiều hoàn toàn, chênh lệch nhiệt đầu cuối tới 2 °C",
      anat_2_h: "Vùng áp suất thấp thuận lợi thông quan nhập khẩu",
      anat_2_p: "Tập trung hệ thường áp, chân không và áp thấp giúp nhà máy tại Việt Nam lắp đặt thay thế nhanh, không vướng thủ tục bình áp lực cao.",
      anat_2_s: "Dải tối ưu xuất khẩu: ≤ 0.7 bar (Việt Nam) · ≤ 0.5 bar (Châu Âu/UA)",
      cat_title: "Sáu dòng thiết bị gia công khớp chính xác mặt bích hiện hữu.",
      cat_sub: "Chuyển đổi trực tiếp giữa ảnh dựng studio đơn sắc và ảnh chụp thực tế chưa chỉnh sửa tại xưởng Vô Tích.",
      view_studio: "Ảnh dựng Studio",
      view_shop: "Ảnh thực tế tại xưởng",
      p1_h: "Trao đổi nhiệt xoắn ốc cho dịch đặc & nước thải",
      p1_p: "Chuyên dùng cho dịch bột sắn, nước thải nhuộm, dịch đen ngành giấy và dầu thực vật nơi bộ bản mỏng gioăng cao su dễ tắc.",
      p2_h: "Bộ sấy không khí thu hồi nhiệt khói lò hơi",
      p2_p: "Thu hồi nhiệt khói lò sinh khối, viên nén gỗ, trấu để gia nhiệt gió cấp đốt hoặc gió sấy với bước cánh chống bám muội.",
      p3_h: "Calorifer sấy hơi nước nắp hộp tháo rời vệ sinh",
      p3_p: "Nắp hộp đầu ống bắt bu-lông cho phép tháo mở thông rửa lòng ống và xả nước ngưng nhanh mà không cần cắt ống gió.",
      p4_h: "Bình ngưng tụ ống chùm chân không & thu hồi dung môi",
      p4_p: "Mặt sàng nong hàn kín TIG chính xác cho hơi đỉnh tháp chưng cất, ngưng tụ chiết xuất và làm mát tuần hoàn.",
      p5_h: "Dàn coil cánh tản nhiệt thay thế chuẩn kích thước",
      p5_p: "Gia công đúng kích thước mẫu cũ bị ăn mòn hoặc khung AHU, bàn giao kèm đồng hồ giữ áp kiểm tra kín.",
      p6_h: "Bồn khuấy trộn vỏ áo gia nhiệt thường áp",
      p6_p: "Bồn phối trộn inox 304/316L vỏ áo tổ ong hoặc bán ống đồng bộ cùng hệ trao đổi nhiệt, đóng kiện gỗ hun trùng xuất khẩu.",
      lbl_ref: "Mã dòng",
      lbl_area: "Dải thiết kế",
      lbl_alloy: "Vật liệu",
      btn_load_calc: "Đưa vào bảng tính nhiệt →",
      calc_title: "Ước tính công suất nhiệt và diện tích bề mặt trao đổi.",
      calc_sub: "Tính sơ bộ cân bằng nhiệt trước khi gửi thông số cho kỹ sư Vô Tích thiết kế chi tiết.",
      calc_equip_lbl: "Chọn cấu hình thiết bị",
      calc_medium_lbl: "Môi chất công nghệ",
      calc_flow_lbl: "Lưu lượng khối lượng (kg/h)",
      calc_tin_lbl: "Nhiệt độ vào (°C)",
      calc_tout_lbl: "Nhiệt độ ra mục tiêu (°C)",
      calc_lmtd_lbl: "Độ chênh nhiệt trung bình log ΔT (°C)",
      calc_alloy_lbl: "Vật liệu tiếp xúc môi chất",
      out_duty_lbl: "Công suất nhiệt tính toán",
      out_area_lbl: "Diện tích trao đổi sơ bộ",
      out_kcal_lbl: "Quy đổi nhiệt lượng",
      btn_attach_rfq: "Đính kèm kết quả vào phiếu RFQ",
      plant_title: "Sản xuất trực tiếp tại xưởng cơ khí hạng nặng Hồ Đãi, Vô Tích.",
      plant_sub: "Hình ảnh quay thực tế tại số 18 đường Đinh Hương Đông: cuốn lõi xoắn chốt định cự, hàn hồ quang cổ góp và cẩu lắp vỏ.",
      video_caption: "Xưởng Hồ Đãi Vô Tích · Cuốn lõi xoắn ốc, hàn ống góp & lắp ráp cẩu trục",
      proc_1_h: "Cắt laser CNC & chấn phôi tấm",
      proc_1_p: "Cắt laser và xén thủy lực tại xưởng đảm bảo độ phẳng mép hàn trước khi cuốn lõi.",
      proc_2_h: "Hàn chốt định cự & thử áp kín",
      proc_2_p: "Toàn bộ đường hàn kín và mặt bích đều được thử áp lực nước hoặc khí nén trước khi xuất xưởng.",
      proc_3_h: "Gia công mặt bích khớp đường ống cũ",
      proc_3_p: "Khoan mặt bích theo chuẩn EN 1092, ASME, JIS hoặc tọa độ ống hiện hữu tại nhà máy mua hàng.",
      proc_4_h: "Đóng kiện xuất khẩu & hồ sơ vật liệu",
      proc_4_p: "Cung cấp chứng chỉ thép (MTR), biên bản thử áp, bản vẽ tổng thể GA và kiện gỗ hun trùng.",
      rfq_title: "Gửi thông số vận hành hoặc bản vẽ để nhận báo giá gốc nhà máy.",
      rfq_sub: "Làm việc trực tiếp với phòng kỹ thuật chế tạo tại Vô Tích để nhận bản vẽ đề xuất GA và báo giá EXW/CIF.",
      cnt_plant: "Địa chỉ nhà máy",
      cnt_email: "Email kỹ thuật & báo giá",
      cnt_tel: "Điện thoại / WhatsApp trực tiếp",
      cnt_scope: "Phạm vi chế tạo & hồ sơ",
      cnt_scope_val: "Thiết bị trao đổi nhiệt thường áp, chân không và áp thấp kèm chứng chỉ vật liệu & biên bản thử áp",
      f_name: "Họ tên & chức vụ",
      f_company: "Tên công ty & quốc gia",
      f_email: "Email công việc",
      f_phone: "WhatsApp / Điện thoại (tùy chọn)",
      f_specs: "Thông số lưu lượng, nhiệt độ, môi chất & kích thước lắp đặt",
      btn_send_rfq: "Tạo email yêu cầu báo giá RFQ",
      btn_copy_rfq: "Sao chép tóm tắt RFQ",
      video_pause: "Tạm dừng",
      video_play: "Phát",
      err_required: "Vui lòng điền họ tên, công ty, email hợp lệ và thông số kỹ thuật.",
      status_copied: "Đã sao chép nội dung RFQ. Bạn có thể dán vào email hoặc WhatsApp (+86 187 9561 3962).",
      status_mailto: "Đang mở trình gửi email tới sales@wxjnhr.com…"
    },
    uk: {
      nav_anatomy: "Анатомія потоку",
      nav_equipment: "Обладнання",
      nav_sizing: "Тепловий розрахунок",
      nav_plant: "Завод в Усі",
      nav_cta: "Надіслати креслення",
      hero_title: "Незасмічувана рекуперація тепла за кресленнями вашого заводу.",
      hero_sub: "Спіральні, димогарні та кожухотрубні теплообмінники зі сталі 304, 316L і титану напряму з нашого цеху в Худай, Усі.",
      hero_cta: "Запитати тепловий та конструкторський розбір",
      anatomy_title: "Спроєктовано від геометрії каналу назовні.",
      anatomy_intro: "Прокрутіть або оберіть зону розрізу, щоб побачити, як одноканальна спіраль усуває забивання пульпою та застійні зони.",
      anat_0_h: "Самоочисний концентричний одинарний канал",
      anat_0_p: "При локальному осіданні шроту, суспензії чи клітковини швидкість потоку миттєво зростає і змиває відкладення до утворення кірки.",
      anat_0_s: "Міжлистовий зазор: 8–28 мм під фракцію твердих часток",
      anat_1_h: "Матриця дистанційних шпильок під вакуум і термоцикли",
      anat_1_p: "Рівномірно приварені нержавіючі шпильки тримають геометрію каналу під розрідженням і створюють інтенсивну турбулентність.",
      anat_1_s: "Чиста протитокова схема з температурним напором до 2 °C",
      anat_2_h: "Атмосферний і низькотисковий зелений коридор",
      anat_2_p: "Орієнтація на атмосферні, вакуумні контури та тиск ≤ 0,5 бар спрощує заміну зношених агрегатів на олійноекстракційних і біоенергетичних лініях.",
      anat_2_s: "Оптимум для Європи та України: ≤ 0,5 бар · вільне митне оформлення",
      cat_title: "Шість конфігурацій точно під ваші приєднувальні фланці.",
      cat_sub: "Перемикайтеся між студійною монохромною реконструкцією та реальними фото з цеху в Усі без ретуші.",
      view_studio: "Студійна реконструкція",
      view_shop: "Реальне фото з цеху",
      p1_h: "Спіральний теплообмінник для олії, браги та стоків",
      p1_p: "Надійно працює на нерафінованій соняшниковій олії, спиртовій барді та промислових стоках, де розбірні пластини забиваються.",
      p2_h: "Повітропідігрівач димових газів біопаливних котлів",
      p2_p: "Утилізує тепло вихлопу пелетних, лушпинних і газових котлів для підігріву дуття або сушильного агента.",
      p3_h: "Паровий калорифер сушарки зі знімними кришками",
      p3_p: "Болтові кришки колекторів дозволяють механічно чистити трубки та зливати конденсат взимку без демонтажу повітроводів.",
      p4_h: "Вакуумний кожухотрубний конденсатор парів і розчинників",
      p4_p: "Герметичне вальцювання й аргонно-дугове обварювання трубних решіток для дистиляції та екстракційних ліній.",
      p5_h: "Оребрені теплообмінні секції прямої заміни",
      p5_p: "Виготовлення строго за габаритами зношеної секції з поставкою під контролем манометричного тиску.",
      p6_h: "Атмосферні ємності змішування з тепловою сорочкою",
      p6_p: "Нержавіючі реактори та буферні баки 304/316L зі штрипсовою або напівтрубною сорочкою на експортній рамі.",
      lbl_ref: "Серія",
      lbl_area: "Діапазон",
      lbl_alloy: "Матеріал",
      btn_load_calc: "Перенести у розрахунок →",
      calc_title: "Оцініть теплову потужність та орієнтовну площу обміну.",
      calc_sub: "Виконайте попередній баланс перед відправкою ескізів нашим інженерам в Усі.",
      calc_equip_lbl: "Тип теплообмінника",
      calc_medium_lbl: "Робоче середовище",
      calc_flow_lbl: "Масова витрата (кг/год)",
      calc_tin_lbl: "Температура входу (°C)",
      calc_tout_lbl: "Цільова температура виходу (°C)",
      calc_lmtd_lbl: "Середній логарифмічний ΔT (°C)",
      calc_alloy_lbl: "Матеріал проточної частини",
      out_duty_lbl: "Розрахункове теплове навантаження",
      out_area_lbl: "Орієнтовна площа поверхні",
      out_kcal_lbl: "Тепловий еквівалент",
      btn_attach_rfq: "Додати розрахунок до запиту RFQ",
      plant_title: "Пряме виробництво у важкому прольоті Худай, Усі.",
      plant_sub: "Документальні кадри з вул. Дінсян Іст, 18: навивка шпилькової спіралі, зварювання патрубків і кранове складання корпусів.",
      video_caption: "Цех Худай, Усі · Навивка спірального сердечника, зварювання колекторів та монтаж",
      proc_1_h: "Лазерний розкрій ЧПК і гільйотина",
      proc_1_p: "Власне різання листа забезпечує точну геометрію кромок перед навивкою спіральних каналів.",
      proc_2_h: "Приварювання шпильок і гідровипробування",
      proc_2_p: "Кожен контур проходить опресування водою або повітрям із фіксацією тиску до пакування.",
      proc_3_h: "Прив’язка фланців під існуючі мережі",
      proc_3_p: "Виготовлення патрубків за EN 1092, ASME або замірними ескізами замінюваного апарата.",
      proc_4_h: "Морське та залізничне експортне пакування",
      proc_4_p: "Комплектація сертифікатами плавки металу, актами гідровипробувань, кресленнями GA та фумігованою тарою.",
      rfq_title: "Надішліть робочі параметри або креслення для прямого заводського розрахунку.",
      rfq_sub: "Прямий зв’язок із конструкторським відділом заводу в Усі. Надішліть витрати, середовища або ескіз для отримання креслення GA та ціни EXW/CIF.",
      cnt_plant: "Виробничий майданчик",
      cnt_email: "Інженерний відділ RFQ",
      cnt_tel: "Прямий телефон / WhatsApp",
      cnt_scope: "Спеціалізація та документація",
      cnt_scope_val: "Нестандартні атмосферні, вакуумні та низькотискові апарати із сертифікатами металу та актами опресування",
      f_name: "Ім’я та посада",
      f_company: "Компанія та країна",
      f_email: "Робочий email",
      f_phone: "WhatsApp / телефон (опційно)",
      f_specs: "Параметри режиму, середовища та габаритні обмеження",
      btn_send_rfq: "Сформувати інженерний запит Email",
      btn_copy_rfq: "Скопіювати текст запиту RFQ",
      video_pause: "Пауза",
      video_play: "Пуск",
      err_required: "Будь ласка, заповніть ім’я, компанію, коректний email та параметри режиму.",
      status_copied: "Зведення RFQ скопійовано. Вставте в лист або WhatsApp (+86 187 9561 3962).",
      status_mailto: "Відкривається поштовий клієнт для sales@wxjnhr.com…"
    },
    zh: {
      nav_anatomy: "流道解剖",
      nav_equipment: "核心设备",
      nav_sizing: "热工初算",
      nav_plant: "无锡工厂",
      nav_cta: "提交图纸询价",
      hero_title: "按图非标定制不堵塞工业热回收装备。",
      hero_sub: "无锡滨湖胡埭重工车间直造：304、316L 与钛材螺旋板换热器、锅炉烟气空预器、可拆盖散热器及列管冷凝器。",
      hero_cta: "申请热工核算与图纸评审",
      anatomy_title: "从内部单流道几何向外正向设计。",
      anatomy_intro: "滚动鼠标或点击右侧结构层，查看同心单通道如何消除高纤维浆料堵塞与传热死区。",
      anat_0_h: "自冲刷同心单流道核心",
      anat_0_p: "当木薯淀粉浆、印染废水或纤维悬浮物局部沉积时，通道截面流速瞬时升高自动冲刷管壁，拒绝板式垫片频繁堵死。",
      anat_0_s: "板间通道间距：8 mm 至 28 mm 按颗粒粒径定制",
      anat_1_h: "数控等距定距柱支撑矩阵",
      anat_1_p: "密集定距柱支撑板片耐受负压真空与冷热交变，同时在低阻力下诱导强烈边界层湍流强化传热。",
      anat_1_s: "纯逆流换热，末端温差可逼近 2 °C",
      anat_2_h: "常压、真空及低压绿区工程边界",
      anat_2_p: "聚焦常压、负压冷凝与低压工艺回路定制，帮助海外工厂快速完成老旧换热器原位替换与顺畅清关。",
      anat_2_s: "出口主力绿区：欧洲/乌克兰 ≤ 0.5 bar · 越南 ≤ 0.7 bar",
      cat_title: "六大成熟出口机型精准匹配现场管口包络。",
      cat_sub: "支持一键切换“无彩影棚重构图”与“无锡车间原生未修实拍图”，所见即所得。",
      view_studio: "影棚精修重构",
      view_shop: "车间原生实拍",
      p1_h: "防堵塞高固含螺旋板式换热器",
      p1_p: "适用于木薯浆、造纸黑液、印染废水及毛油加热冷却，解决传统可拆板换频繁停机拆洗痛点。",
      p2_h: "生物质/燃气锅炉烟气余热空预器",
      p2_p: "回收木屑颗粒、稻壳及燃气锅炉排烟余热预热助燃风或烘干新风，宽翅片距防积灰腐蚀。",
      p3_h: "可拆盖蒸汽与导热油烘干散热器",
      p3_p: "两端螺栓可拆闷盖结构，无需切割风道法兰即可机械通管清垢并排空冬季积水。",
      p4_h: "真空蒸馏与溶剂回收列管冷凝器",
      p4_p: "精密胀接加氩弧密封焊管板，用于化工塔顶蒸汽冷凝、植物提取回收与循环冷却。",
      p5_h: "原位替换非标翅片盘管总成",
      p5_p: "严格按腐蚀旧件实测尺寸或风柜空间非标复刻，出厂带压力表保压发运。",
      p6_h: "常压夹套搅拌配料与缓冲罐",
      p6_p: "304/316L 不锈钢蜂窝或半管夹套容器，配套换热回路与出口熏蒸木托底架。",
      lbl_ref: "型号序列",
      lbl_area: "设计范围",
      lbl_alloy: "过流材质",
      btn_load_calc: "载入热工初算器 →",
      calc_title: "快速估算换热量与初步换热面积。",
      calc_sub: "提交正式图纸前可先完成一阶热平衡试算，并将估算单直接附入工程询盘。",
      calc_equip_lbl: "目标换热器构型",
      calc_medium_lbl: "工艺侧介质",
      calc_flow_lbl: "质量流量 (kg/h)",
      calc_tin_lbl: "工艺进口温度 (°C)",
      calc_tout_lbl: "工艺目标出口温度 (°C)",
      calc_lmtd_lbl: "预估对数平均温差 ΔT (°C)",
      calc_alloy_lbl: "倾向过流材质",
      out_duty_lbl: "核算热负荷",
      out_area_lbl: "初步估算换热面积",
      out_kcal_lbl: "大卡当量",
      btn_attach_rfq: "将试算结果填入工程询盘",
      plant_title: "无锡滨湖区胡埭镇重工车间直属制造。",
      plant_sub: "丁香东路 18 号车间原生纪实镜头：定距柱螺旋芯体卷制、管箱手工电弧/氩弧焊与行车总装。",
      video_caption: "无锡胡埭车间实拍 · 定距柱螺旋卷制、管口焊接与壳体吊装",
      proc_1_h: "数控激光下料与剪折坡口",
      proc_1_p: "厂内自有激光切割与液压剪板折弯产线，严控卷制前板宽与焊缝坡口精度。",
      proc_2_h: "定距柱焊与水压气密保压",
      proc_2_p: "螺旋通道封口与法兰管箱出厂前逐台执行水压或气压保压检漏。",
      proc_3_h: "非标法兰与旧机管口复刻",
      proc_3_p: "支持按 EN 1092、美标 ASME、日标 JIS 或客户现场旧设备实测管口方位定制。",
      proc_4_h: "出口熏蒸木箱与材质追溯",
      proc_4_p: "随货提供炉批号材质书、试压记录、GA 总图、法兰盲板封堵及海铁联运包装。",
      rfq_title: "发送工况参数或图纸获取工厂直报核算。",
      rfq_sub: "直接对接无锡胡埭工厂技术报价组。提供流量、介质温差或草图，即可获取 GA 外形方案与出厂/到港报价。",
      cnt_plant: "工厂生产地址",
      cnt_email: "工程询盘邮箱",
      cnt_tel: "直线电话 / WhatsApp",
      cnt_scope: "制造边界与随货文件",
      cnt_scope_val: "专注常压、真空及低压非标换热装备，随附钢厂材质证明书与车间水压/气密检验记录",
      f_name: "您的姓名与职务",
      f_company: "公司名称与所在国家",
      f_email: "企业邮箱",
      f_phone: "WhatsApp / 联系电话（选填）",
      f_specs: "工艺流量、进出口温度、介质特性及安装尺寸要求",
      btn_send_rfq: "生成工程询盘邮件",
      btn_copy_rfq: "复制格式化询盘摘要",
      video_pause: "暂停",
      video_play: "播放",
      err_required: "请完整填写姓名、公司、有效邮箱及基本工况参数。",
      status_copied: "格式化询盘摘要已复制，可直接粘贴发送至邮件或 WhatsApp (+86 187 9561 3962)。",
      status_mailto: "正在唤起邮件客户端发送至 sales@wxjnhr.com…"
    }
  };

  let currentLang = "en";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Header Scroll State & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mainNav = document.getElementById("main-nav");

  function syncHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  }
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (mobileBtn && header && mainNav) {
    mobileBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Localization Switcher + URL Sync (?lang=vi|uk|zh|en)
     ------------------------------------------------------------------------ */
  const langSelect = document.getElementById("lang-switcher");

  function applyLanguage(lang) {
    const dict = I18N[lang] ? I18N[lang] : I18N.en;
    currentLang = I18N[lang] ? lang : "en";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const videoEl = document.getElementById("plant-video");
    const videoBtn = document.getElementById("video-toggle");
    if (videoEl && videoBtn) {
      videoBtn.textContent = videoEl.paused ? dict.video_play : dict.video_pause;
    }

    if (langSelect && langSelect.value !== currentLang) {
      langSelect.value = currentLang;
    }

    const url = new URL(window.location.href);
    if (currentLang === "en") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", currentLang);
    }
    window.history.replaceState({}, "", url.toString());
  }

  const initialUrlLang = new URLSearchParams(window.location.search).get("lang");
  if (initialUrlLang && I18N[initialUrlLang]) {
    applyLanguage(initialUrlLang);
  } else {
    const browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (browserLang === "vi" || browserLang === "uk" || browserLang === "zh") {
      applyLanguage(browserLang);
    }
  }

  if (langSelect) {
    langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
  }

  /* ------------------------------------------------------------------------
     3. 3D Cutaway Anatomy Stage (Interactive Tabs + GSAP ScrollTrigger / rAF)
     ------------------------------------------------------------------------ */
  const anatomySteps = Array.from(document.querySelectorAll(".anatomy-step"));
  const reticleNodes = Array.from(document.querySelectorAll(".reticle-node"));
  const cutawayImg = document.getElementById("cutaway-image");
  let activeAnatomyIdx = 0;

  function setActiveAnatomy(idx) {
    const clamped = Math.max(0, Math.min(anatomySteps.length - 1, idx));
    if (clamped === activeAnatomyIdx && anatomySteps[clamped].classList.contains("is-active")) {
      return;
    }
    activeAnatomyIdx = clamped;

    anatomySteps.forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    reticleNodes.forEach((node, i) => {
      node.classList.toggle("is-active", i === clamped);
    });

    if (cutawayImg && !reducedMotion) {
      const scales = [1.0, 1.045, 1.02];
      const origins = ["45% 52%", "62% 35%", "32% 18%"];
      cutawayImg.style.transformOrigin = origins[clamped] || "50% 50%";
      cutawayImg.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      cutawayImg.style.transform = `scale(${scales[clamped] || 1})`;
    }
  }

  anatomySteps.forEach((btn, idx) => {
    btn.addEventListener("click", () => setActiveAnatomy(idx));
  });

  function initMotionChoreography() {
    if (reducedMotion) return;

    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    if (hasGSAP) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      const mm = window.gsap.matchMedia();
      mm.add("(min-width: 1081px)", () => {
        window.ScrollTrigger.create({
          trigger: "#anatomy-pin-stage",
          start: "top 15%",
          end: "+=680",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const step = Math.min(2, Math.floor(self.progress * 3));
            setActiveAnatomy(step);
          }
        });
      });

      const heroImg = document.getElementById("hero-image");
      if (heroImg) {
        window.gsap.to(heroImg, {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-stage",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
    } else {
      /* Resilient native scroll-progress fallback if CDN/vendor script is blocked */
      const anatomySection = document.getElementById("anatomy");
      window.addEventListener(
        "scroll",
        () => {
          if (!anatomySection || window.innerWidth < 1081) return;
          const rect = anatomySection.getBoundingClientRect();
          const span = Math.max(1, rect.height - window.innerHeight * 0.5);
          const progress = Math.max(0, Math.min(0.999, -rect.top / span));
          if (rect.top < window.innerHeight * 0.35 && rect.bottom > window.innerHeight * 0.4) {
            setActiveAnatomy(Math.floor(progress * 3));
          }
        },
        { passive: true }
      );
    }
  }

  initMotionChoreography();

  /* ------------------------------------------------------------------------
     4. Studio Reconstruction vs. Unretouched Shop Photo Toggle
     ------------------------------------------------------------------------ */
  const photoRadios = document.querySelectorAll('input[name="photo-mode"]');
  const catalogImgs = document.querySelectorAll("#equipment-matrix img[data-studio]");

  photoRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const mode = e.target.value;
      catalogImgs.forEach((img) => {
        const nextSrc = mode === "shop" ? img.getAttribute("data-shop") : img.getAttribute("data-studio");
        if (nextSrc) img.src = nextSrc;
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive First-Order Thermal Pre-Sizing Workbench
     ------------------------------------------------------------------------ */
  const CP_MAP = {
    water: 4.18,
    slurry: 3.65,
    oil: 2.05,
    air: 1.05
  };

  /* Overall U-value (W/m2·K) conservative design midpoints per exchanger & medium */
  const U_MATRIX = {
    sphe: { water: 1150, slurry: 760, oil: 420, air: 65 },
    fgap: { water: 85, slurry: 70, oil: 65, air: 42 },
    srh: { water: 95, slurry: 75, oil: 70, air: 48 },
    stc: { water: 980, slurry: 520, oil: 360, air: 55 },
    coil: { water: 110, slurry: 80, oil: 75, air: 52 }
  };

  const MODEL_NAMES = {
    sphe: "MZL-SPHE Non-Clogging Spiral Plate Exchanger",
    fgap: "MZL-FGAP Boiler Flue-Gas Air Preheater",
    srh: "MZL-SRH Removable-Cover Drying Heater",
    stc: "MZL-STC Shell & Tube Vapor Condenser",
    coil: "MZL-COIL OEM Replacement Finned Coil"
  };

  const flowInput = document.getElementById("calc-flow");
  const tinInput = document.getElementById("calc-tin");
  const toutInput = document.getElementById("calc-tout");
  const lmtdInput = document.getElementById("calc-lmtd");
  const mediumSelect = document.getElementById("calc-medium");
  const alloySelect = document.getElementById("calc-alloy");
  const equipRadios = document.querySelectorAll('input[name="calc-equip"]');

  const outDuty = document.getElementById("out-duty");
  const outArea = document.getElementById("out-area");
  const outKcal = document.getElementById("out-kcal");
  const outRec = document.getElementById("out-recommendation");

  let latestCalcSummary = "";

  function getSelectedEquip() {
    const checked = document.querySelector('input[name="calc-equip"]:checked');
    return checked ? checked.value : "sphe";
  }

  function computeThermalEstimate() {
    if (!flowInput || !tinInput || !toutInput || !lmtdInput || !mediumSelect || !alloySelect) return;

    const equip = getSelectedEquip();
    const medium = mediumSelect.value || "water";
    const alloy = alloySelect.value || "SS316L";
    const massFlow = Math.max(10, parseFloat(flowInput.value) || 0);
    const tIn = parseFloat(tinInput.value) || 0;
    const tOut = parseFloat(toutInput.value) || 0;
    const deltaT = Math.max(1, Math.abs(tIn - tOut));
    const lmtd = Math.max(2, parseFloat(lmtdInput.value) || 15);

    const cp = CP_MAP[medium] || 4.18;
    const dutyKW = (massFlow * cp * deltaT) / 3600;
    const kcalH = dutyKW * 859.845;
    const uVal = (U_MATRIX[equip] && U_MATRIX[equip][medium]) || 650;
    const areaM2 = Math.max(1.5, (dutyKW * 1000) / (uVal * lmtd));

    const nf1 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const nf0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

    if (outDuty) outDuty.textContent = `${nf1.format(dutyKW)}\u00A0kW`;
    if (outArea) outArea.textContent = `${nf1.format(areaM2)}\u00A0m²`;
    if (outKcal) outKcal.textContent = `${nf0.format(kcalH)}\u00A0kcal/h`;

    if (outRec) {
      outRec.textContent = `Baseline U ≈ ${uVal} W/m²·K for ${MODEL_NAMES[equip]} in ${alloy}. Final geometry is verified against allowable pressure drop and solids content.`;
    }

    latestCalcSummary = [
      `Target Model: ${MODEL_NAMES[equip]} (${alloy})`,
      `Process Medium: ${medium} | Flow: ${massFlow} kg/h`,
      `Temperatures: Inlet ${tIn} °C -> Outlet ${tOut} °C (LMTD ${lmtd} °C)`,
      `Preliminary Duty: ${nf1.format(dutyKW)} kW (${nf0.format(kcalH)} kcal/h)`,
      `Estimated Surface Area: ~${nf1.format(areaM2)} m²`
    ].join("\n");
  }

  [flowInput, tinInput, toutInput, lmtdInput, mediumSelect, alloySelect].forEach((ctrl) => {
    if (ctrl) ctrl.addEventListener("input", computeThermalEstimate);
    if (ctrl) ctrl.addEventListener("change", computeThermalEstimate);
  });
  equipRadios.forEach((r) => r.addEventListener("change", computeThermalEstimate));
  computeThermalEstimate();

  /* Load catalog item directly into calculator */
  document.querySelectorAll("[data-select-model]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetModel = btn.getAttribute("data-select-model");
      const mapKey = targetModel === "mix" ? "sphe" : targetModel;
      const radio = document.querySelector(`input[name="calc-equip"][value="${mapKey}"]`);
      if (radio) {
        radio.checked = true;
        if (mapKey === "fgap" || mapKey === "srh" || mapKey === "coil") {
          mediumSelect.value = "air";
        } else if (mapKey === "sphe") {
          mediumSelect.value = "slurry";
        } else {
          mediumSelect.value = "water";
        }
        computeThermalEstimate();
      }
      const sizingEl = document.getElementById("sizing");
      if (sizingEl) sizingEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  /* Attach calculator summary into RFQ form */
  const attachBtn = document.getElementById("attach-calc-btn");
  const rfqSpecs = document.getElementById("rfq-specs");
  if (attachBtn && rfqSpecs) {
    attachBtn.addEventListener("click", () => {
      computeThermalEstimate();
      rfqSpecs.value = latestCalcSummary + "\nFlange / Envelope Notes: ";
      const rfqSection = document.getElementById("rfq");
      if (rfqSection) rfqSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      setTimeout(() => rfqSpecs.focus(), 420);
    });
  }

  /* ------------------------------------------------------------------------
     6. Accessible Workshop Video Control (Vercel Autoplay Rule)
     ------------------------------------------------------------------------ */
  const plantVideo = document.getElementById("plant-video");
  const videoToggle = document.getElementById("video-toggle");

  if (plantVideo && videoToggle) {
    if (reducedMotion) {
      plantVideo.pause();
      plantVideo.removeAttribute("autoplay");
      videoToggle.textContent = I18N[currentLang].video_play;
      videoToggle.setAttribute("aria-label", "Play workshop video");
    }

    videoToggle.addEventListener("click", () => {
      const dict = I18N[currentLang] || I18N.en;
      if (plantVideo.paused) {
        plantVideo.play();
        videoToggle.textContent = dict.video_pause;
        videoToggle.setAttribute("aria-label", "Pause workshop video");
      } else {
        plantVideo.pause();
        videoToggle.textContent = dict.video_play;
        videoToggle.setAttribute("aria-label", "Play workshop video");
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Direct Engineering RFQ Form Validation, Mailto & Clipboard Fallback
     ------------------------------------------------------------------------ */
  const rfqForm = document.getElementById("rfq-form");
  const copyBtn = document.getElementById("copy-rfq-btn");
  const errorBox = document.getElementById("rfq-error");
  const statusBox = document.getElementById("rfq-status");

  function buildRfqPayload() {
    const nameEl = document.getElementById("rfq-name");
    const compEl = document.getElementById("rfq-company");
    const emailEl = document.getElementById("rfq-email");
    const phoneEl = document.getElementById("rfq-phone");
    const specsEl = document.getElementById("rfq-specs");

    const name = nameEl ? nameEl.value.trim() : "";
    const company = compEl ? compEl.value.trim() : "";
    const email = emailEl ? emailEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const specs = specsEl ? specsEl.value.trim() : "";
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name) return { valid: false, focusEl: nameEl };
    if (!company) return { valid: false, focusEl: compEl };
    if (!emailValid) return { valid: false, focusEl: emailEl };
    if (!specs) return { valid: false, focusEl: specsEl };

    const bodyLines = [
      "MAZELU ENGINEERING RFQ | DIRECT FACTORY INQUIRY",
      "------------------------------------------------",
      `Contact: ${name}`,
      `Company / Country: ${company}`,
      `Email: ${email}`,
      `WhatsApp / Phone: ${phone || "N/A"}`,
      "",
      "Operating Duty & Dimensional Requirements:",
      specs
    ];

    return {
      valid: true,
      subject: `Engineering RFQ | ${company} (${name})`,
      body: bodyLines.join("\n")
    };
  }

  if (rfqForm) {
    rfqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = I18N[currentLang] || I18N.en;
      const res = buildRfqPayload();
      if (!res.valid) {
        if (errorBox) errorBox.textContent = dict.err_required;
        if (res.focusEl) res.focusEl.focus();
        return;
      }
      if (errorBox) errorBox.textContent = "";
      if (statusBox) statusBox.textContent = dict.status_mailto;
      const mailto = `mailto:sales@wxjnhr.com?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
      window.location.href = mailto;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const dict = I18N[currentLang] || I18N.en;
      const res = buildRfqPayload();
      if (!res.valid) {
        if (errorBox) errorBox.textContent = dict.err_required;
        if (res.focusEl) res.focusEl.focus();
        return;
      }
      if (errorBox) errorBox.textContent = "";
      try {
        await navigator.clipboard.writeText(res.body);
        if (statusBox) statusBox.textContent = dict.status_copied;
      } catch (_) {
        if (statusBox) statusBox.textContent = dict.status_copied;
      }
    });
  }
})();
