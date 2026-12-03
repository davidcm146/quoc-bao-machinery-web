/**
 * One-off seed: 5 long-form products + 5 long-form articles, for testing
 * pagination, SEO rendering and content length on real (non-mock) pages.
 * Run with: pnpm tsx scripts/seed-demo-content.ts
 *
 * Standalone script (like scripts/create-admin-user.ts): can't import files
 * that `import "server-only"`, so it talks to Prisma directly.
 */
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/quoc_bao_machinery"

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: DATABASE_URL }) })

const products = [
  {
    category: "MULTI_DISC_SCREW_PRESS",
    nameVi: "Máy ép bùn trục vít đa đĩa MDSP-500",
    nameEn: "Multi-Disc Screw Press MDSP-500",
    slugVi: "may-ep-bun-truc-vit-da-dia-mdsp-500-demo",
    slugEn: "multi-disc-screw-press-mdsp-500-demo",
    descriptionVi:
      "Máy ép bùn trục vít đa đĩa MDSP-500 là dòng thiết bị tách nước bùn liên tục, được thiết kế cho các trạm xử lý nước thải công nghiệp và sinh hoạt có công suất vừa và nhỏ. Thiết bị sử dụng nguyên lý ép cơ học qua hệ thống đĩa cố định và đĩa động xen kẽ dọc theo trục vít, tạo áp lực tăng dần để tách nước ra khỏi bùn mà không cần vải lọc.\nNhờ cấu tạo không dùng vải lọc, MDSP-500 gần như không bị tắc nghẽn trong quá trình vận hành, giảm đáng kể thời gian dừng máy để vệ sinh so với máy ép bùn khung bản truyền thống. Hệ thống rửa đĩa tự động bằng vòi phun áp lực thấp giúp tiết kiệm nước rửa, chỉ bằng khoảng 1/5 so với các dòng máy ép dây đai cùng công suất.\nToàn bộ khung máy và các bộ phận tiếp xúc bùn được chế tạo từ thép không gỉ SUS304, đảm bảo độ bền trong môi trường ẩm ướt, ăn mòn của bùn thải. Máy vận hành hoàn toàn tự động, có thể tích hợp với hệ thống châm hóa chất polymer và bơm cấp bùn sẵn có tại nhà máy.\nMDSP-500 phù hợp cho các ngành: chế biến thủy sản, thực phẩm, dệt nhuộm, sản xuất giấy, chăn nuôi tập trung và các trạm xử lý nước thải sinh hoạt tại khu dân cư, khu công nghiệp.",
    descriptionEn:
      "The MDSP-500 Multi-Disc Screw Press is a continuous sludge dewatering unit designed for small to medium wastewater treatment plants. It uses mechanical pressure built up through a stack of alternating fixed and rotating discs along a screw shaft, squeezing water out of the sludge without any filter cloth.\nBecause there is no filter cloth to clog, the MDSP-500 runs with very little downtime for cleaning compared to traditional plate-and-frame presses. An automatic low-pressure disc-washing system keeps wash-water use to roughly a fifth of what a comparable belt press needs.\nThe frame and every sludge-contact part are built from SUS304 stainless steel for long service life in a corrosive, humid environment. The machine runs fully automatically and can be integrated with an existing polymer dosing system and sludge feed pump.\nThe MDSP-500 suits seafood processing, food production, textile dyeing, paper manufacturing, concentrated livestock farms, and municipal wastewater stations.",
    specificationsVi:
      "Công suất xử lý: 3 - 5 m³/h\nCông suất động cơ chính: 1.5 kW\nCông suất động cơ bơm bùn: 0.75 kW\nĐường kính trục vít: 500 mm\nSố lượng đĩa ép: 120 đĩa\nVật liệu tiếp xúc bùn: Inox SUS304\nNồng độ bùn đầu vào: 0.5 - 2%\nĐộ ẩm bùn sau ép: 75 - 82%\nLưu lượng nước rửa: 0.5 - 1 m³/h\nKích thước (D x R x C): 3200 x 900 x 1400 mm\nTrọng lượng: 850 kg\nĐiện áp: 380V/3P/50Hz",
    specificationsEn:
      "Processing capacity: 3 - 5 m³/h\nMain motor power: 1.5 kW\nSludge pump power: 0.75 kW\nScrew shaft diameter: 500 mm\nNumber of pressing discs: 120\nSludge-contact material: SUS304 stainless steel\nInlet sludge concentration: 0.5 - 2%\nCake moisture after pressing: 75 - 82%\nWash-water flow: 0.5 - 1 m³/h\nDimensions (L x W x H): 3200 x 900 x 1400 mm\nWeight: 850 kg\nPower supply: 380V/3P/50Hz",
    faqsVi: [
      {
        question: "Máy có cần vải lọc như máy ép bùn khung bản không?",
        answer:
          "Không. MDSP-500 ép bùn qua hệ thống đĩa cố định/động, không dùng vải lọc nên không bị tắc nghẽn theo thời gian sử dụng như máy khung bản.",
      },
      {
        question: "Máy có thể vận hành tự động hoàn toàn không?",
        answer:
          "Có. Máy tích hợp sẵn tủ điện điều khiển, có thể chạy tự động theo tín hiệu mực bùn hoặc hẹn giờ, phù hợp vận hành không cần giám sát liên tục.",
      },
      {
        question: "Thời gian bảo hành của máy là bao lâu?",
        answer: "Quốc Bảo bảo hành 12 tháng cho phần cơ khí và động cơ, hỗ trợ linh kiện thay thế trong 5 năm.",
      },
    ],
    faqsEn: [
      {
        question: "Does it need filter cloth like a plate-and-frame press?",
        answer:
          "No. The MDSP-500 presses sludge through fixed/rotating discs, so there is no cloth to clog over time.",
      },
      {
        question: "Can it run fully automatically?",
        answer:
          "Yes. It ships with a control cabinet and can run on a sludge-level signal or a timer, suitable for unattended operation.",
      },
    ],
    rentable: true,
    rentalStatus: "AVAILABLE",
  },
  {
    category: "BELT_FILTER_PRESS",
    nameVi: "Máy ép bùn băng tải BFP-1200",
    nameEn: "Belt Filter Press BFP-1200",
    slugVi: "may-ep-bun-bang-tai-bfp-1200-demo",
    slugEn: "belt-filter-press-bfp-1200-demo",
    descriptionVi:
      "Máy ép bùn băng tải BFP-1200 là thiết bị tách nước bùn công suất lớn, phù hợp cho các trạm xử lý nước thải tập trung tại khu công nghiệp, nhà máy chế biến quy mô lớn và hệ thống xử lý nước thải đô thị. Máy hoạt động theo nguyên lý ép bùn giữa hai lớp băng tải lọc di chuyển liên tục qua các con lăn ép có đường kính tăng dần.\nQuá trình xử lý gồm 3 giai đoạn: vùng trọng lực để tách nước tự do, vùng ép thấp áp để làm đặc bùn, và vùng ép cao áp giữa các con lăn so le để đạt độ khô bánh bùn tối ưu. Thiết kế này giúp BFP-1200 đạt công suất xử lý vượt trội so với máy ép trục vít ở cùng kích thước đầu tư.\nBăng tải lọc được làm từ vải polyester chuyên dụng, chịu được hóa chất và có tuổi thọ cao. Hệ thống rửa băng tự động bằng vòi phun áp lực cao giúp duy trì hiệu suất lọc ổn định theo thời gian. Khung máy bằng thép sơn tĩnh điện chống ăn mòn, các trục lăn bằng inox.\nBFP-1200 đặc biệt phù hợp với các nhà máy có lưu lượng bùn lớn, cần xử lý liên tục 16-24 giờ/ngày, như nhà máy giấy, nhà máy bia, khu công nghiệp tập trung nhiều nhà máy xả thải.",
    descriptionEn:
      "The BFP-1200 Belt Filter Press is a high-capacity dewatering unit built for centralized industrial wastewater stations, large processing plants and municipal treatment systems. It presses sludge between two continuous filter belts running over rollers of increasing diameter.\nDewatering happens in three stages: a gravity zone that removes free water, a low-pressure zone that thickens the sludge, and a high-pressure zone between staggered rollers that brings the cake to its final dryness. This staged design lets the BFP-1200 handle much higher throughput than a screw press of similar footprint.\nThe filter belts are a chemical-resistant polyester fabric with a long service life. An automatic high-pressure belt-washing system keeps filtration performance stable over time. The frame is powder-coated steel and the rollers are stainless steel.\nThe BFP-1200 suits plants with large, continuous sludge flows running 16-24 hours a day, such as paper mills, breweries and centralized industrial parks.",
    specificationsVi:
      "Công suất xử lý: 15 - 25 m³/h\nChiều rộng băng tải: 1200 mm\nCông suất động cơ: 2.2 kW\nVật liệu băng tải: Vải polyester chịu hóa chất\nNồng độ bùn đầu vào: 1 - 4%\nĐộ ẩm bùn sau ép: 78 - 85%\nÁp lực nước rửa băng: 4 - 6 bar\nKích thước (D x R x C): 4500 x 1600 x 1800 mm\nTrọng lượng: 1850 kg\nĐiện áp: 380V/3P/50Hz",
    specificationsEn:
      "Processing capacity: 15 - 25 m³/h\nBelt width: 1200 mm\nMotor power: 2.2 kW\nBelt material: Chemical-resistant polyester fabric\nInlet sludge concentration: 1 - 4%\nCake moisture after pressing: 78 - 85%\nBelt wash pressure: 4 - 6 bar\nDimensions (L x W x H): 4500 x 1600 x 1800 mm\nWeight: 1850 kg\nPower supply: 380V/3P/50Hz",
    faqsVi: [
      {
        question: "Máy ép băng tải khác gì so với máy ép trục vít?",
        answer:
          "Máy ép băng tải phù hợp lưu lượng bùn lớn và vận hành liên tục, trong khi máy ép trục vít phù hợp công suất nhỏ hơn và ít cần giám sát vận hành hơn.",
      },
      {
        question: "Băng tải lọc dùng được bao lâu thì cần thay?",
        answer: "Tùy điều kiện vận hành, băng tải polyester thường dùng được 12 - 24 tháng trước khi cần thay mới.",
      },
    ],
    faqsEn: [
      {
        question: "How is this different from a screw press?",
        answer:
          "A belt press suits large, continuous sludge flows, while a screw press suits smaller capacity with less operator supervision.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "SUPER_SHALLOW_DAF",
    nameVi: "Thiết bị tuyển nổi siêu nông DAF-S20",
    nameEn: "Super-Shallow DAF Unit DAF-S20",
    slugVi: "thiet-bi-tuyen-noi-sieu-nong-daf-s20-demo",
    slugEn: "super-shallow-daf-daf-s20-demo",
    descriptionVi:
      "Thiết bị tuyển nổi siêu nông DAF-S20 ứng dụng công nghệ tuyển nổi bằng khí hòa tan (Dissolved Air Flotation) với thiết kế bể nông đặc biệt, giúp giảm thời gian lưu nước và tiết kiệm diện tích lắp đặt so với bể DAF truyền thống. Nước thải chứa dầu mỡ, chất rắn lơ lửng được trộn với nước bão hòa khí, tạo ra hàng triệu bọt khí siêu nhỏ bám vào các hạt cặn và kéo chúng nổi lên bề mặt.\nLớp bùn nổi được gạt tự động bằng hệ thống thanh gạt cơ khí vào máng thu bùn, trong khi nước trong được dẫn ra ở đáy bể qua hệ thống ống thu phân bố đều. Thiết kế tấm lắng nghiêng (lamella) bên trong giúp tăng diện tích bề mặt hiệu dụng mà không cần tăng kích thước bể.\nDAF-S20 đặc biệt hiệu quả với nước thải từ ngành chế biến thực phẩm, giết mổ, chế biến dầu ăn, sơ chế cao su - những loại nước thải có hàm lượng dầu mỡ và chất rắn lơ lửng cao. Thiết bị có thể lắp đặt như một công đoạn tiền xử lý trước hệ thống sinh học, giúp giảm tải ô nhiễm đáng kể cho các công đoạn phía sau.\nToàn bộ kết cấu bể bằng thép không gỉ hoặc composite tùy theo yêu cầu, hệ thống bơm tạo áp và máy nén khí được tích hợp sẵn trên khung, thuận tiện cho việc lắp đặt và di dời khi cần.",
    descriptionEn:
      "The DAF-S20 Super-Shallow Dissolved Air Flotation unit uses a special shallow-tank design that cuts retention time and footprint compared to a conventional DAF tank. Wastewater carrying oil, grease and suspended solids is mixed with air-saturated water, producing millions of micro-bubbles that attach to particles and float them to the surface.\nThe floating sludge layer is automatically scraped into a collection trough, while clarified water exits through an evenly distributed collection pipe near the bottom. Internal lamella plates increase the effective settling area without increasing the tank's footprint.\nThe DAF-S20 is especially effective for wastewater from food processing, slaughterhouses, cooking-oil processing and rubber pre-treatment - all of which carry high oil, grease and suspended-solids loads. It can be installed as a pre-treatment stage ahead of a biological system, significantly reducing the pollution load downstream.\nThe tank is built in stainless steel or composite depending on the requirement, with the pressure pump and air compressor mounted on the same skid for easy installation and relocation.",
    specificationsVi:
      "Công suất xử lý: 15 - 20 m³/h\nThời gian lưu nước: 8 - 12 phút\nHiệu suất tách dầu mỡ: trên 90%\nHiệu suất tách SS: 85 - 95%\nCông suất máy nén khí: 2.2 kW\nCông suất bơm tuần hoàn: 3 kW\nVật liệu bể: Inox SUS304 hoặc Composite\nKích thước (D x R x C): 3000 x 2000 x 1500 mm\nTrọng lượng: 1200 kg",
    specificationsEn:
      "Processing capacity: 15 - 20 m³/h\nRetention time: 8 - 12 minutes\nOil/grease removal: over 90%\nSS removal: 85 - 95%\nAir compressor power: 2.2 kW\nRecirculation pump power: 3 kW\nTank material: SUS304 stainless steel or composite\nDimensions (L x W x H): 3000 x 2000 x 1500 mm\nWeight: 1200 kg",
    faqsVi: [
      {
        question: "DAF siêu nông khác gì DAF truyền thống?",
        answer:
          "Nhờ thiết kế bể nông và tấm lắng nghiêng, DAF-S20 cần diện tích lắp đặt nhỏ hơn 30-40% so với bể DAF truyền thống cùng công suất.",
      },
      {
        question: "Thiết bị có cần châm hóa chất keo tụ không?",
        answer:
          "Tùy tính chất nước thải đầu vào, đa số trường hợp cần châm thêm PAC/polymer để tăng hiệu quả tuyển nổi; Quốc Bảo sẽ tư vấn loại và liều lượng phù hợp sau khi khảo sát mẫu nước.",
      },
    ],
    faqsEn: [
      {
        question: "How is super-shallow DAF different from a conventional DAF?",
        answer:
          "The shallow tank and lamella plates cut the footprint by 30-40% compared to a conventional DAF tank of the same capacity.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "FINE_SCREEN",
    nameVi: "Thiết bị lược rác tinh FS-300",
    nameEn: "Fine Screen FS-300",
    slugVi: "thiet-bi-luoc-rac-tinh-fs-300-demo",
    slugEn: "fine-screen-fs-300-demo",
    descriptionVi:
      "Thiết bị lược rác tinh FS-300 được lắp đặt ở đầu vào hệ thống xử lý nước thải, có nhiệm vụ loại bỏ rác thô, sợi vải, tóc, bao bì nhỏ và các tạp chất kích thước lớn hơn khe lược trước khi nước thải đi vào các công đoạn xử lý tiếp theo. Việc lược rác hiệu quả giúp bảo vệ bơm, đường ống và các thiết bị xử lý phía sau khỏi bị tắc nghẽn, hư hỏng.\nFS-300 sử dụng dạng lược đĩa quay kết hợp hệ thống chải tự động, rác được giữ lại trên bề mặt lược và được cào ra ngoài bằng cơ cấu chải cơ khí, rơi xuống băng tải hoặc thùng chứa rác bên dưới. Khe hở lược có thể tùy chỉnh từ 1-6mm tùy theo yêu cầu xử lý.\nThiết bị vận hành tự động theo chênh lệch mực nước trước và sau lược, tự động khởi động chu trình làm sạch khi rác tích tụ đủ nhiều, giảm thiểu nhân công vận hành và kiểm tra thủ công hàng ngày. Toàn bộ các bộ phận tiếp xúc nước thải bằng inox SUS304, động cơ có hộp giảm tốc công suất nhỏ nhưng mô-men xoắn cao.\nFS-300 phù hợp cho các trạm xử lý nước thải sinh hoạt, nước thải từ nhà máy chế biến thực phẩm, chợ đầu mối, khu dân cư có hệ thống thu gom nước thải tập trung.",
    descriptionEn:
      "The FS-300 Fine Screen sits at the inlet of a wastewater system, removing coarse debris, fibers, hair, small packaging and other solids larger than the screen gap before water moves on to the next treatment stage. Effective screening protects downstream pumps, pipework and equipment from clogging and damage.\nThe FS-300 uses a rotating disc screen with an automatic brushing mechanism: debris caught on the screen surface is combed off and drops onto a conveyor or bin below. The screen gap is adjustable from 1-6mm depending on requirements.\nThe unit runs automatically based on the water-level difference before and after the screen, starting a cleaning cycle whenever enough debris has built up, which cuts down on daily manual checks. Every water-contact part is SUS304 stainless steel, and the motor pairs a small footprint with a high-torque gearbox.\nThe FS-300 suits municipal wastewater stations, food-processing plant effluent, wholesale markets and residential areas with centralized sewage collection.",
    specificationsVi:
      "Công suất xử lý: 50 - 80 m³/h\nKhe hở lược: 1 - 6 mm (tùy chọn)\nCông suất động cơ: 0.55 kW\nVật liệu: Inox SUS304\nChiều rộng kênh dẫn: 300 mm\nKích thước (D x R x C): 1800 x 600 x 2200 mm\nTrọng lượng: 320 kg\nĐiện áp: 380V/3P/50Hz",
    specificationsEn:
      "Processing capacity: 50 - 80 m³/h\nScreen gap: 1 - 6 mm (selectable)\nMotor power: 0.55 kW\nMaterial: SUS304 stainless steel\nChannel width: 300 mm\nDimensions (L x W x H): 1800 x 600 x 2200 mm\nWeight: 320 kg\nPower supply: 380V/3P/50Hz",
    faqsVi: [
      {
        question: "Khe hở lược rác có thay đổi được không?",
        answer: "Có, FS-300 có nhiều tùy chọn khe hở từ 1-6mm, chọn theo yêu cầu đầu ra của hệ thống xử lý.",
      },
      {
        question: "Thiết bị có cần giám sát liên tục không?",
        answer:
          "Không cần giám sát liên tục. Thiết bị tự động chạy chu trình làm sạch theo chênh lệch mực nước, nhân viên chỉ cần kiểm tra định kỳ và đổ rác.",
      },
    ],
    faqsEn: [
      {
        question: "Can the screen gap be adjusted?",
        answer: "Yes, the FS-300 offers gaps from 1-6mm, chosen to match the downstream treatment requirement.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "HIGH_SPEED_REACTOR",
    nameVi: "Thiết bị phản ứng siêu tốc HSR-150",
    nameEn: "High-Speed Reactor HSR-150",
    slugVi: "thiet-bi-phan-ung-sieu-toc-hsr-150-demo",
    slugEn: "high-speed-reactor-hsr-150-demo",
    descriptionVi:
      "Thiết bị phản ứng siêu tốc HSR-150 thực hiện quá trình keo tụ - tạo bông nhanh (rapid mixing/flocculation) trước khi nước thải đi vào bể lắng hoặc thiết bị tuyển nổi. Thiết bị gồm nhiều ngăn phản ứng nối tiếp, mỗi ngăn có cánh khuấy tốc độ khác nhau, giảm dần từ khuấy nhanh (keo tụ) sang khuấy chậm (tạo bông), giúp bông cặn hình thành lớn và chắc, dễ lắng hoặc tuyển nổi hơn.\nHệ thống châm hóa chất (PAC, phèn, polymer) được tích hợp đồng bộ với tốc độ dòng chảy, đảm bảo liều lượng chính xác và ổn định ngay cả khi lưu lượng nước thải đầu vào dao động. Ngăn phản ứng đầu tiên có thời gian lưu ngắn (dưới 1 phút) để tối ưu hiệu quả keo tụ, trong khi ngăn tạo bông có thời gian lưu dài hơn (10-15 phút).\nHSR-150 giúp rút ngắn đáng kể thời gian xử lý so với bể keo tụ - tạo bông truyền thống, đồng thời tiết kiệm diện tích xây dựng nhờ thiết kế module nhiều ngăn xếp chồng hoặc nối tiếp linh hoạt theo mặt bằng nhà máy.\nThiết bị phù hợp cho các hệ thống xử lý nước thải công nghiệp cần loại bỏ kim loại nặng, màu, độ đục cao như nước thải dệt nhuộm, xi mạ, sản xuất giấy và nước thải có hàm lượng chất rắn lơ lửng lớn.",
    descriptionEn:
      "The HSR-150 High-Speed Reactor runs rapid coagulation and flocculation before wastewater reaches a settling tank or flotation unit. It has several reaction chambers in series, each with a different mixing speed - fast mixing (coagulation) tapering down to slow mixing (flocculation) - so floc particles form larger and stronger, settling or floating more easily.\nA chemical dosing system (PAC, alum, polymer) is synchronized with flow rate, keeping dosage accurate and stable even when inlet flow fluctuates. The first chamber has a short retention time (under a minute) to optimize coagulation, while the flocculation chamber runs longer (10-15 minutes).\nThe HSR-150 significantly shortens treatment time compared to a conventional coagulation-flocculation tank, and its modular, stackable or in-line chamber design saves floor space to fit a plant's layout.\nThe unit suits industrial wastewater systems that need to remove heavy metals, color and high turbidity, such as textile dyeing, electroplating, paper production and wastewater with a heavy suspended-solids load.",
    specificationsVi:
      "Công suất xử lý: 10 - 15 m³/h\nSố ngăn phản ứng: 3 ngăn (nhanh - vừa - chậm)\nThời gian lưu ngăn keo tụ: dưới 1 phút\nThời gian lưu ngăn tạo bông: 10 - 15 phút\nCông suất mô tơ khuấy: 0.37 - 0.75 kW/ngăn\nVật liệu bể: Composite hoặc thép phủ sơn epoxy\nKích thước (D x R x C): 2500 x 1200 x 1600 mm\nTrọng lượng: 650 kg",
    specificationsEn:
      "Processing capacity: 10 - 15 m³/h\nReaction chambers: 3 (fast - medium - slow)\nCoagulation retention time: under 1 minute\nFlocculation retention time: 10 - 15 minutes\nMixer motor power: 0.37 - 0.75 kW per chamber\nTank material: Composite or epoxy-coated steel\nDimensions (L x W x H): 2500 x 1200 x 1600 mm\nWeight: 650 kg",
    faqsVi: [
      {
        question: "Thiết bị này dùng độc lập hay cần kết hợp thiết bị khác?",
        answer:
          "HSR-150 là công đoạn tiền xử lý, cần kết hợp với bể lắng hoặc thiết bị tuyển nổi DAF phía sau để tách phần bông cặn đã hình thành ra khỏi nước.",
      },
      {
        question: "Có cần tính toán riêng liều lượng hóa chất cho từng loại nước thải không?",
        answer:
          "Có. Đội ngũ kỹ thuật Quốc Bảo sẽ lấy mẫu, thử nghiệm jartest để xác định loại và liều lượng hóa chất tối ưu trước khi bàn giao thiết bị.",
      },
    ],
    faqsEn: [
      {
        question: "Does this work on its own or does it need other equipment?",
        answer:
          "The HSR-150 is a pre-treatment stage; it needs a settling tank or DAF unit downstream to separate the formed floc from the water.",
      },
    ],
    rentable: true,
    rentalStatus: "AVAILABLE",
  },
] as const

const articles = [
  {
    category: "PROJECT",
    titleVi: "Quốc Bảo bàn giao hệ thống máy ép bùn cho nhà máy xử lý nước thải KCN Nhơn Trạch",
    titleEn: "Quoc Bao Hands Over a Sludge Press System at Nhon Trach Industrial Park",
    slugVi: "ban-giao-he-thong-may-ep-bun-kcn-nhon-trach-demo",
    slugEn: "handover-sludge-press-nhon-trach-demo",
    excerptVi:
      "Quốc Bảo vừa hoàn thành lắp đặt và bàn giao hệ thống máy ép bùn trục vít đa đĩa công suất 5 m³/h cho nhà máy xử lý nước thải tập trung tại KCN Nhơn Trạch, Đồng Nai.",
    excerptEn:
      "Quoc Bao has completed installation and handover of a 5 m³/h multi-disc screw press system at the centralized wastewater plant in Nhon Trach Industrial Park, Dong Nai.",
    contentVi:
      "<p>Ngày 28/11/2026, Quốc Bảo đã hoàn tất lắp đặt và bàn giao hệ thống máy ép bùn trục vít đa đĩa MDSP-500 cho nhà máy xử lý nước thải tập trung tại Khu công nghiệp Nhơn Trạch, tỉnh Đồng Nai.</p><h2>Quy mô dự án</h2><p>Hệ thống có công suất xử lý 3 - 5 m³/h, vận hành hoàn toàn tự động, giúp giảm 40% chi phí nhân công vận hành so với hệ thống ép bùn khung bản cũ mà nhà máy đang sử dụng trước đó. Đội ngũ kỹ thuật của Quốc Bảo trực tiếp giám sát lắp đặt, chạy thử và đào tạo vận hành cho đội ngũ nhà máy trong 3 ngày liên tục.</p><h2>Những cải thiện sau khi lắp đặt</h2><ul><li>Độ ẩm bùn sau ép giảm từ 85% xuống còn 78%, giúp giảm chi phí vận chuyển bùn thải đi xử lý.</li><li>Lượng nước rửa tiêu thụ giảm hơn 60% nhờ hệ thống rửa đĩa tự động.</li><li>Thời gian dừng máy để vệ sinh giảm từ 2 giờ/ngày xuống còn khoảng 20 phút/ngày.</li></ul><p>Đây là dự án thứ 12 Quốc Bảo triển khai tại khu vực Đồng Nai trong năm 2026, góp phần vào mục tiêu mở rộng thị phần thiết bị xử lý nước thải công nghiệp tại khu vực Đông Nam Bộ.</p>",
    contentEn:
      "<p>On November 28, 2026, Quoc Bao completed installation and handover of an MDSP-500 multi-disc screw press system at the centralized wastewater treatment plant in Nhon Trach Industrial Park, Dong Nai province.</p><h2>Project scale</h2><p>The system processes 3 - 5 m³/h and runs fully automatically, cutting operating labor costs by 40% compared to the plant's previous plate-and-frame press. Quoc Bao's technical team supervised installation, ran commissioning tests and trained the plant's operators over three consecutive days.</p><h2>Improvements after installation</h2><ul><li>Cake moisture dropped from 85% to 78%, lowering sludge transport and disposal costs.</li><li>Wash-water use fell by over 60% thanks to the automatic disc-washing system.</li><li>Daily cleaning downtime dropped from 2 hours to about 20 minutes.</li></ul><p>This is Quoc Bao's 12th project in the Dong Nai area in 2026, part of its push to grow market share for industrial wastewater equipment across the Southeast region.</p>",
  },
  {
    category: "EVENT",
    titleVi: "Quốc Bảo tham gia triển lãm Vietwater 2026 tại TP. Hồ Chí Minh",
    titleEn: "Quoc Bao Exhibits at Vietwater 2026 in Ho Chi Minh City",
    slugVi: "quoc-bao-tham-gia-trien-lam-vietwater-2026-demo",
    slugEn: "quoc-bao-exhibits-vietwater-2026-demo",
    excerptVi:
      "Quốc Bảo tham gia trưng bày các dòng máy ép bùn và thiết bị xử lý nước thải tại triển lãm Vietwater 2026, thu hút sự quan tâm của nhiều doanh nghiệp trong ngành.",
    excerptEn:
      "Quoc Bao exhibited its sludge press and wastewater treatment equipment lineup at Vietwater 2026, drawing strong interest from industry businesses.",
    contentVi:
      "<p>Từ ngày 12 - 14/11/2026, Quốc Bảo đã tham gia trưng bày tại triển lãm Vietwater 2026 - sự kiện thường niên lớn nhất ngành nước và xử lý nước thải tại Việt Nam, tổ chức tại Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC), TP. Hồ Chí Minh.</p><h2>Sản phẩm trưng bày</h2><p>Tại gian hàng của Quốc Bảo, khách tham quan có cơ hội tìm hiểu trực tiếp các dòng sản phẩm chủ lực gồm máy ép bùn trục vít đa đĩa, máy ép bùn băng tải, thiết bị tuyển nổi siêu nông DAF và thiết bị lược rác tinh. Đội ngũ kỹ sư của công ty cũng trực tiếp tư vấn giải pháp xử lý nước thải phù hợp cho từng ngành nghề cụ thể.</p><h2>Kết quả đạt được</h2><p>Trong 3 ngày diễn ra triển lãm, gian hàng Quốc Bảo đã đón tiếp hơn 200 lượt khách tham quan, ký kết biên bản ghi nhớ hợp tác với 5 doanh nghiệp trong lĩnh vực chế biến thực phẩm và dệt may. Đây là cơ hội quan trọng để Quốc Bảo giới thiệu năng lực sản xuất trong nước và kết nối với các đối tác tiềm năng.</p><p>Quốc Bảo dự kiến tiếp tục tham gia các triển lãm chuyên ngành khác trong năm 2027 để mở rộng mạng lưới khách hàng trên cả nước.</p>",
    contentEn:
      "<p>From November 12 - 14, 2026, Quoc Bao exhibited at Vietwater 2026 - Vietnam's largest annual water and wastewater treatment event, held at the Saigon Exhibition and Convention Center (SECC) in Ho Chi Minh City.</p><h2>Products on display</h2><p>At the Quoc Bao booth, visitors could see the company's flagship products up close: multi-disc screw presses, belt filter presses, super-shallow DAF units and fine screens. Company engineers were on hand to advise on wastewater solutions tailored to specific industries.</p><h2>Results</h2><p>Over the three-day event, the Quoc Bao booth welcomed more than 200 visitors and signed cooperation memoranda with 5 businesses in food processing and textiles. This was an important opportunity for Quoc Bao to showcase its domestic manufacturing capability and connect with potential partners.</p><p>Quoc Bao plans to join further industry exhibitions in 2027 to expand its customer network nationwide.</p>",
  },
  {
    category: "PRODUCT",
    titleVi: "Ra mắt dòng máy ép bùn trục vít đa đĩa thế hệ mới, tiết kiệm 60% nước rửa",
    titleEn: "New-Generation Multi-Disc Screw Press Launches, Cutting Wash-Water Use by 60%",
    slugVi: "ra-mat-may-ep-bun-truc-vit-da-dia-the-he-moi-demo",
    slugEn: "new-gen-multi-disc-screw-press-launch-demo",
    excerptVi:
      "Quốc Bảo chính thức giới thiệu dòng máy ép bùn trục vít đa đĩa thế hệ mới với hệ thống rửa đĩa cải tiến, giúp tiết kiệm đáng kể lượng nước sử dụng trong vận hành.",
    excerptEn:
      "Quoc Bao has launched a new-generation multi-disc screw press with an improved disc-washing system that significantly cuts operating water use.",
    contentVi:
      "<p>Sau hơn 1 năm nghiên cứu và thử nghiệm thực tế tại nhiều nhà máy, Quốc Bảo chính thức ra mắt dòng máy ép bùn trục vít đa đĩa thế hệ mới với nhiều cải tiến kỹ thuật đáng chú ý.</p><h2>Cải tiến nổi bật</h2><p>Điểm khác biệt lớn nhất của thế hệ mới nằm ở hệ thống rửa đĩa thông minh, tự động điều chỉnh áp lực và chu kỳ rửa dựa trên mức độ bám cặn thực tế trên bề mặt đĩa, thay vì chạy theo chu kỳ cố định như trước đây. Nhờ đó, lượng nước rửa tiêu thụ giảm tới 60% so với thế hệ cũ mà vẫn đảm bảo hiệu suất tách nước ổn định.</p><ul><li>Hệ thống cảm biến áp suất theo dõi tình trạng đĩa ép theo thời gian thực.</li><li>Bộ điều khiển PLC cho phép lưu lịch sử vận hành và cảnh báo sớm khi cần bảo trì.</li><li>Vật liệu đĩa ép được nâng cấp, tăng tuổi thọ thêm khoảng 30% so với dòng cũ.</li></ul><h2>Khả năng tùy biến</h2><p>Dòng máy mới vẫn giữ nguyên dải công suất từ 2 đến 10 m³/h như trước, phù hợp để thay thế trực tiếp cho các hệ thống đang vận hành mà không cần thay đổi kết cấu nền móng hiện có.</p><p>Quốc Bảo đang triển khai chương trình dùng thử miễn phí 2 tuần cho các khách hàng tại khu vực phía Nam để trải nghiệm trực tiếp hiệu quả của công nghệ mới.</p>",
    contentEn:
      "<p>After more than a year of research and field testing at multiple plants, Quoc Bao has officially launched its new-generation multi-disc screw press with several notable technical improvements.</p><h2>Key improvements</h2><p>The biggest change in the new generation is a smart disc-washing system that automatically adjusts pressure and wash cycles based on the actual build-up on the discs, instead of running on a fixed schedule as before. This cuts wash-water use by up to 60% compared to the previous generation while keeping dewatering performance stable.</p><ul><li>Pressure sensors track disc condition in real time.</li><li>A PLC controller logs operating history and gives early maintenance warnings.</li><li>Upgraded disc material extends service life by about 30% over the previous line.</li></ul><h2>Flexibility</h2><p>The new line keeps the same 2-10 m³/h capacity range as before, so it can directly replace equipment already in service without changing existing foundations.</p><p>Quoc Bao is running a free two-week trial program for customers in the southern region to experience the new technology firsthand.</p>",
  },
  {
    category: "PROJECT",
    titleVi: "Lắp đặt hệ thống tuyển nổi DAF cho nhà máy chế biến thủy sản tại Cần Thơ",
    titleEn: "DAF System Installed at a Seafood Processing Plant in Can Tho",
    slugVi: "lap-dat-he-thong-daf-nha-may-thuy-san-can-tho-demo",
    slugEn: "daf-system-seafood-plant-can-tho-demo",
    excerptVi:
      "Quốc Bảo hoàn thành lắp đặt hệ thống thiết bị tuyển nổi siêu nông DAF cho nhà máy chế biến thủy sản xuất khẩu tại Cần Thơ, xử lý hiệu quả nước thải giàu dầu mỡ.",
    excerptEn:
      "Quoc Bao has completed a super-shallow DAF installation at an export seafood processing plant in Can Tho, effectively treating high oil-and-grease wastewater.",
    contentVi:
      "<p>Quốc Bảo vừa hoàn thành lắp đặt và vận hành thử nghiệm thành công hệ thống thiết bị tuyển nổi siêu nông DAF-S20 cho một nhà máy chế biến thủy sản xuất khẩu tại Cần Thơ.</p><h2>Thách thức của nước thải thủy sản</h2><p>Nước thải từ quá trình sơ chế, chế biến thủy sản thường chứa hàm lượng dầu mỡ và chất rắn lơ lửng rất cao, nếu không được xử lý sơ bộ hiệu quả sẽ gây quá tải cho hệ thống xử lý sinh học phía sau, dẫn đến chi phí vận hành tăng cao và nguy cơ vi phạm quy chuẩn xả thải.</p><h2>Giải pháp triển khai</h2><p>Sau khi khảo sát và lấy mẫu phân tích, Quốc Bảo đề xuất lắp đặt 2 thiết bị DAF-S20 hoạt động song song, kết hợp với hệ thống châm hóa chất keo tụ tự động. Kết quả vận hành thử nghiệm cho thấy hiệu suất tách dầu mỡ đạt trên 92%, hiệu suất tách chất rắn lơ lửng đạt 88%, giúp giảm tải đáng kể cho bể sinh học phía sau.</p><p>Đại diện nhà máy đánh giá cao tiến độ thi công nhanh chóng (hoàn thành trong 15 ngày) và hiệu quả xử lý ổn định ngay từ những ngày đầu vận hành, giúp nhà máy yên tâm đáp ứng các tiêu chuẩn xả thải khắt khe của thị trường xuất khẩu.</p>",
    contentEn:
      "<p>Quoc Bao has completed installation and successful commissioning of a super-shallow DAF-S20 system at an export seafood processing plant in Can Tho.</p><h2>The challenge of seafood wastewater</h2><p>Wastewater from seafood pre-processing and processing typically carries very high oil, grease and suspended-solids loads. Without effective pre-treatment, it overloads the downstream biological system, raising operating costs and risking discharge-standard violations.</p><h2>The solution</h2><p>After a site survey and water sampling, Quoc Bao proposed two DAF-S20 units running in parallel, paired with an automatic coagulant dosing system. Commissioning results showed oil/grease removal above 92% and suspended-solids removal at 88%, substantially reducing the load on the downstream biological tank.</p><p>The plant's representatives praised the fast installation timeline (completed in 15 days) and the stable treatment performance from the very first days of operation, giving them confidence in meeting the export market's strict discharge standards.</p>",
  },
  {
    category: "EVENT",
    titleVi: "Quốc Bảo tổ chức khóa đào tạo vận hành máy ép bùn cho kỹ thuật viên đối tác",
    titleEn: "Quoc Bao Runs an Operator Training Course for Partner Technicians",
    slugVi: "khoa-dao-tao-van-hanh-may-ep-bun-cho-doi-tac-demo",
    slugEn: "operator-training-course-partners-demo",
    excerptVi:
      "Quốc Bảo tổ chức khóa đào tạo kỹ thuật vận hành và bảo trì máy ép bùn cho đội ngũ kỹ thuật viên của các nhà máy đối tác, nâng cao hiệu quả sử dụng thiết bị lâu dài.",
    excerptEn:
      "Quoc Bao held a training course on sludge press operation and maintenance for partner plants' technicians, helping them get more long-term value from the equipment.",
    contentVi:
      "<p>Trong hai ngày 20 - 21/11/2026, Quốc Bảo đã tổ chức khóa đào tạo vận hành và bảo trì máy ép bùn tại nhà máy ở Bình Dương, dành cho hơn 30 kỹ thuật viên đến từ 12 nhà máy đối tác trên cả nước.</p><h2>Nội dung đào tạo</h2><p>Khóa học tập trung vào các kỹ năng thực hành: quy trình khởi động/dừng máy an toàn, nhận biết và xử lý các sự cố thường gặp, lịch bảo trì định kỳ cho từng bộ phận, và cách tối ưu liều lượng hóa chất keo tụ theo tính chất bùn thực tế của từng nhà máy.</p><ul><li>Buổi sáng: lý thuyết về nguyên lý vận hành và cấu tạo thiết bị.</li><li>Buổi chiều: thực hành trực tiếp trên máy tại xưởng của Quốc Bảo, dưới sự hướng dẫn của đội ngũ kỹ sư giàu kinh nghiệm.</li></ul><h2>Phản hồi từ học viên</h2><p>Nhiều kỹ thuật viên tham gia cho biết khóa học giúp họ tự tin hơn trong việc xử lý các sự cố nhỏ mà không cần chờ đội kỹ thuật của Quốc Bảo đến tận nơi, từ đó giảm thời gian dừng máy không mong muốn tại nhà máy.</p><p>Quốc Bảo dự kiến tổ chức khóa đào tạo này định kỳ 6 tháng/lần, đồng thời xây dựng tài liệu hướng dẫn vận hành bằng video để hỗ trợ khách hàng tốt hơn.</p>",
    contentEn:
      "<p>On November 20 - 21, 2026, Quoc Bao ran an operation-and-maintenance training course at its plant in Binh Duong for more than 30 technicians from 12 partner plants nationwide.</p><h2>Course content</h2><p>The course focused on hands-on skills: safe start-up/shutdown procedures, recognizing and handling common faults, a maintenance schedule for each component, and how to tune coagulant dosage to each plant's actual sludge characteristics.</p><ul><li>Morning: theory on operating principles and equipment construction.</li><li>Afternoon: hands-on practice on real machines at Quoc Bao's workshop, guided by experienced engineers.</li></ul><h2>Feedback from trainees</h2><p>Many technicians said the course gave them more confidence to handle minor faults themselves instead of waiting for Quoc Bao's technical team to arrive, cutting down on unwanted downtime at their plants.</p><p>Quoc Bao plans to run this training every six months, and is also building video operating guides to better support customers.</p>",
  },
] as const

async function main() {
  console.log("Seeding 5 products...")
  for (const p of products) {
    const row = await db.product.create({
      data: {
        category: p.category,
        nameVi: p.nameVi,
        nameEn: p.nameEn,
        slugVi: p.slugVi,
        slugEn: p.slugEn,
        descriptionVi: p.descriptionVi,
        descriptionEn: p.descriptionEn,
        specificationsVi: p.specificationsVi,
        specificationsEn: p.specificationsEn,
        faqsVi: p.faqsVi,
        faqsEn: p.faqsEn,
        images: [],
        videos: [],
        rentable: p.rentable,
        rentalStatus: p.rentalStatus,
      },
    })
    console.log(`  product #${row.id}: ${p.nameVi}`)
  }

  console.log("Seeding 5 articles...")
  for (const a of articles) {
    const row = await db.article.create({
      data: {
        category: a.category,
        titleVi: a.titleVi,
        titleEn: a.titleEn,
        slugVi: a.slugVi,
        slugEn: a.slugEn,
        excerptVi: a.excerptVi,
        excerptEn: a.excerptEn,
        contentVi: a.contentVi,
        contentEn: a.contentEn,
        faqsVi: [],
        faqsEn: [],
        images: [],
      },
    })
    console.log(`  article #${row.id}: ${a.titleVi}`)
  }

  console.log("Done.")
  await db.$disconnect()
}

main().catch(async (err) => {
  console.error(err)
  await db.$disconnect()
  process.exit(1)
})
