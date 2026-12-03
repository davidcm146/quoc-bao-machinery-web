/**
 * One-off seed: real products from the company profile (Hồ sơ năng lực 2026)
 * that had zero products on the site — the new QBCDAF pressurized-flotation
 * line, the rotary drum screen, and the manure separator.
 * Run with: pnpm tsx scripts/seed-real-products.ts
 */
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/quoc_bao_machinery"

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: DATABASE_URL }) })

const products = [
  {
    category: "DEEP_PRESSURE_DAF",
    nameVi: "Thiết bị tuyển nổi áp lực sâu QBCDAF-1610",
    nameEn: "Deep Pressurized Flotation Unit QBCDAF-1610",
    slugVi: "thiet-bi-tuyen-noi-ap-luc-sau-qbcdaf-1610",
    slugEn: "deep-pressurized-flotation-qbcdaf-1610",
    descriptionVi:
      "QBCDAF-1610 là dòng tuyển nổi áp lực sâu mới nhất của Quốc Bảo, dạng bồn tròn đáy côn, toàn bộ chế tạo bằng Inox 304, dành cho các hệ thống xử lý nước thải công suất nhỏ và vừa (1 - 22 m³/giờ).\nKhác với thiết bị tuyển nổi siêu nông đặt nông trên mặt bằng, QBCDAF hoạt động theo nguyên lý bồn đáy côn chịu áp lực sâu hơn, phù hợp lắp đặt nhanh trên mặt bằng có sẵn mà không cần xây bể. Thiết bị được giao kèm đầy đủ bồn tạo áp, phụ kiện khí nén, tủ điện điều khiển và sàn thao tác, rút ngắn đáng kể thời gian thi công tại công trình.\nCấu tạo thân bồn, đáy côn và ống trong đều bằng Inox 304 dày 2.5mm, chân đỡ bồn dày 4mm, đảm bảo độ bền trong môi trường nước thải ăn mòn. Mô tơ gạt bọt công suất 0.75kW, van xả đáy DN80 điều khiển bằng khí nén, cho phép vận hành tự động liên tục.\nQBCDAF-1610 phù hợp cho nước thải công nghiệp tải lượng cao cần tách dầu mỡ và chất rắn lơ lửng ổn định, đặc biệt tại các nhà máy chế biến thực phẩm, dệt nhuộm và khu công nghiệp có mặt bằng hạn chế.",
    descriptionEn:
      "The QBCDAF-1610 is Quoc Bao's newest deep pressurized flotation line: a round, cone-bottomed tank built entirely in SUS304 stainless steel, sized for small-to-medium wastewater systems (1 - 22 m³/h).\nUnlike the super-shallow flotation unit's low, flat tank, the QBCDAF's cone-bottom design runs at a deeper pressure stage, so it installs quickly on existing ground without building a tank. It ships complete with a pressure tank, compressed-air fittings, control cabinet and operating platform, cutting on-site installation time significantly.\nThe tank body, cone bottom and inner pipe are all 2.5mm SUS304; the support legs are 4mm. A 0.75kW scraper motor and an air-actuated DN80 bottom valve allow fully automatic, continuous operation.\nThe QBCDAF-1610 suits high-load industrial wastewater that needs stable oil/grease and suspended-solids removal, especially at food-processing and textile-dyeing plants and industrial parks with limited floor space.",
    specificationsVi:
      "Công suất: 6 - 10 m³/giờ\nKích thước ØD × H: 1600 × 2343 mm\nVật liệu thân, đáy côn, ống trong: Inox 304 dày 2.5mm\nVật liệu chân đỡ bồn: Inox 304 dày 4mm\nMô tơ gạt bọt: 0.75kW, 3 pha, 380V/50Hz\nVan xả đáy: DN80, điều khiển khí nén (4V210-08)\nBồn tạo áp: Inox 304 dày 3mm, kích thước 220 × 1850 mm\nKết nối: nước vào DN80, thu bọt DN100, thu nước DN50, đến bồn tạo áp DN32, khí DN25, xả đáy JIS 10K-DN80",
    specificationsEn:
      "Capacity: 6 - 10 m³/h\nDimensions ØD × H: 1600 × 2343 mm\nTank body/cone bottom/inner pipe material: 2.5mm SUS304\nSupport leg material: 4mm SUS304\nScraper motor: 0.75kW, 3-phase, 380V/50Hz\nBottom valve: DN80, air-actuated (4V210-08)\nPressure tank: 3mm SUS304, 220 x 1850 mm\nConnections: inlet DN80, foam outlet DN100, water outlet DN50, to pressure tank DN32, air DN25, bottom drain JIS 10K-DN80",
    faqsVi: [
      {
        question: "QBCDAF-1610 khác gì so với thiết bị tuyển nổi siêu nông DAF-S20?",
        answer:
          "DAF-S20 là bể nông đặt trên mặt bằng, còn QBCDAF-1610 là bồn tròn đáy côn hoạt động ở áp lực sâu hơn — phù hợp khi cần lắp nhanh trên mặt bằng có sẵn mà không xây bể.",
      },
      {
        question: "Thiết bị có cần xây bể bê tông không?",
        answer: "Không. QBCDAF-1610 là bồn chế tạo sẵn, lắp đặt trực tiếp trên mặt bằng, không cần xây bể.",
      },
    ],
    faqsEn: [
      {
        question: "How is the QBCDAF-1610 different from the DAF-S20 super-shallow unit?",
        answer:
          "The DAF-S20 is a shallow tank sitting on the ground, while the QBCDAF-1610 is a cone-bottomed tank running at a deeper pressure stage — suited to fast installation on existing ground without building a tank.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "ANTI_ROTATION_SCREEN",
    nameVi: "Thiết bị lược rác trống quay QBRS-300",
    nameEn: "Rotary Drum Screen QBRS-300",
    slugVi: "thiet-bi-luoc-rac-trong-quay-qbrs-300",
    slugEn: "rotary-drum-screen-qbrs-300",
    descriptionVi:
      "Thiết bị lược rác trống quay QBRS-300 dùng một trống lưới hình trụ quay liên tục để tách rác, sợi và cặn thô ngay đầu vào hệ thống xử lý nước thải, trước khi nước đi vào các công đoạn xử lý tiếp theo. Nước thải chảy vào bên trong trống, rác bị giữ lại trên bề mặt lưới trong khi nước sạch chảy qua khe lưới ra ngoài.\nNhờ trống quay liên tục, rác bám trên bề mặt lưới được tự động cuốn lên và cào ra ngoài bằng thanh gạt cố định, giúp thiết bị tự làm sạch trong suốt quá trình vận hành mà không cần dừng máy để vệ sinh thủ công như lược rác tĩnh.\nQBRS-300 phù hợp cho các trạm xử lý nước thải tập trung tại khu công nghiệp, nhà máy công suất lớn có lưu lượng nước thải cao và cần vận hành liên tục 24/7. Toàn bộ trống lưới và khung đỡ bằng Inox 304, chịu được môi trường nước thải có tính ăn mòn.",
    descriptionEn:
      "The QBRS-300 Rotary Drum Screen uses a continuously rotating cylindrical mesh drum to remove debris, fibers and coarse solids right at the inlet of a wastewater system, before the water reaches further treatment stages. Wastewater flows into the drum, debris is caught on the mesh surface, and clean water passes through the mesh gaps.\nBecause the drum keeps rotating, debris on the mesh surface is automatically carried up and scraped off by a fixed blade, so the unit self-cleans during operation instead of needing to stop for manual cleaning like a static fine screen.\nThe QBRS-300 suits centralized wastewater stations at industrial parks and large plants with high flow and a need for continuous 24/7 operation. The drum and its frame are built entirely in SUS304 stainless steel to withstand a corrosive wastewater environment.",
    specificationsVi:
      "Công suất xử lý: 30 - 502 m³/giờ (theo model)\nKhe hở lưới: 0.5 - 3 mm (tùy chọn)\nVật liệu trống lưới, khung đỡ: Inox 304\nCông suất động cơ: 0.75 - 1.5 kW tùy công suất xử lý\nKiểu vận hành: Tự động, tự làm sạch liên tục\nĐiện áp: 380V/3P/50Hz",
    specificationsEn:
      "Processing capacity: 30 - 502 m³/h (model-dependent)\nMesh gap: 0.5 - 3 mm (selectable)\nDrum/frame material: SUS304 stainless steel\nMotor power: 0.75 - 1.5 kW depending on capacity\nOperation: Automatic, continuous self-cleaning\nPower supply: 380V/3P/50Hz",
    faqsVi: [
      {
        question: "Lược rác trống quay khác gì lược rác tĩnh?",
        answer:
          "Lược rác tĩnh cần vệ sinh định kỳ thủ công, còn trống quay tự làm sạch liên tục nhờ trống lưới xoay — phù hợp lưu lượng lớn, vận hành 24/7.",
      },
    ],
    faqsEn: [],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "MANURE_SEPARATOR",
    nameVi: "Máy tách phân QBMS-30",
    nameEn: "Manure Separator QBMS-30",
    slugVi: "may-tach-phan-qbms-30",
    slugEn: "manure-separator-qbms-30",
    descriptionVi:
      "Máy tách phân QBMS-30 dùng để tách chất rắn (phân) ra khỏi nước thải chăn nuôi bằng trục vít ép kết hợp sàng rung, giúp giảm tải cho hệ thống xử lý nước thải phía sau tại các trang trại chăn nuôi heo, bò, gia cầm quy mô tập trung.\nNước thải chăn nuôi được bơm vào máy, phần chất rắn được trục vít ép đẩy qua sàng rung để tách nước, phần phân khô rơi xuống băng tải hoặc xe đẩy để thu gom, có thể dùng làm phân bón hữu cơ. Phần nước sau tách tiếp tục chảy về hệ thống xử lý sinh học hoặc hồ chứa, giảm đáng kể nồng độ chất rắn lơ lửng đầu vào.\nThiết bị vận hành đơn giản, ít hao mòn nhờ tốc độ quay trục vít chậm, phù hợp cho các trang trại chăn nuôi vừa và lớn cần giảm chi phí xử lý nước thải và tận dụng phân khô làm phân bón.",
    descriptionEn:
      "The QBMS-30 Manure Separator removes solid manure from livestock wastewater using a screw press combined with a vibrating screen, reducing the load on downstream treatment systems at concentrated pig, cattle and poultry farms.\nWastewater is pumped into the machine, where a screw press pushes the solids through a vibrating screen to remove water; the dried manure drops onto a conveyor or cart for collection and can be used as organic fertilizer. The separated water continues on to a biological treatment system or holding pond, significantly cutting the inlet suspended-solids load.\nThe unit is simple to operate and wears slowly thanks to the screw's low rotation speed, suiting medium and large farms that want to cut wastewater treatment costs and reuse dried manure as fertilizer.",
    specificationsVi:
      "Công suất xử lý: 25 - 35 m³/giờ\nĐộng cơ trục vít: 1.5 - 2.2 kW\nKích thước sàng rung: tùy chỉnh theo công suất\nVật liệu tiếp xúc chất thải: Inox 304\nĐộ ẩm phân sau tách: tương đương bùn ép cơ học thông thường\nĐiện áp: 380V/3P/50Hz",
    specificationsEn:
      "Processing capacity: 25 - 35 m³/h\nScrew motor: 1.5 - 2.2 kW\nVibrating screen size: sized to capacity\nWaste-contact material: SUS304 stainless steel\nManure moisture after separation: comparable to standard mechanical pressing\nPower supply: 380V/3P/50Hz",
    faqsVi: [
      {
        question: "Phân khô sau khi tách có dùng được làm phân bón không?",
        answer: "Có, phần chất rắn sau khi tách nước có thể ủ và dùng làm phân bón hữu cơ cho cây trồng.",
      },
    ],
    faqsEn: [],
    rentable: false,
    rentalStatus: null,
  },
] as const

async function main() {
  console.log("Seeding real products from company profile...")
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
  console.log("Done.")
  await db.$disconnect()
}

main().catch(async (err) => {
  console.error(err)
  await db.$disconnect()
  process.exit(1)
})
