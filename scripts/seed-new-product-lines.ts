/**
 * One-off fix + seed, from the fuller company profile (Quoc-Bao-Ho-So-Nang-Luc.pdf, 51p):
 * - Corrects the FS-300 demo product: it was invented before the real profile was
 *   available and described a motorized rotating-disc screen, but the real "FINE_SCREEN"
 *   product (categories.ts) is a static, motor-free inclined screen. Renamed LRT-95.
 * - Seeds one demo product each for the two new categories this profile confirmed
 *   (RECTANGULAR_DAF, MECHANICAL_BAR_SCREEN) that had zero products on the site.
 * Run with: pnpm tsx scripts/seed-new-product-lines.ts
 */
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/quoc_bao_machinery"

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: DATABASE_URL }) })

const newProducts = [
  {
    category: "RECTANGULAR_DAF",
    nameVi: "Thiết bị tuyển nổi kiểu vuông",
    nameEn: "Rectangular DAF Tank",
    slugVi: "thiet-bi-tuyen-noi-kieu-vuong",
    slugEn: "rectangular-daf-tank",
    descriptionVi:
      "Thiết bị tuyển nổi khí hòa tan (DAF) dạng bể chữ nhật của Quốc Bảo, phù hợp với mặt bằng dạng dài hoặc khi cần cải tạo, nâng cấp bể lắng có sẵn. Quốc Bảo cung cấp thiết bị tuyển nổi kiểu vuông từ năm 2017.\nNước thải sau keo tụ – tạo bông được trộn với nước bão hòa khí từ bồn tạo áp tại buồng tiếp xúc. Vi bọt khí bám vào bông cặn, dầu mỡ và nâng chúng lên mặt bể tạo thành lớp váng; hệ gạt váng chạy dọc mặt bể đưa váng vào máng thu, cặn nặng lắng đáy được xả qua van xả đáy. Nước trong thu qua vách tràn ở cuối bể và chảy sang công đoạn tiếp theo.\nThiết bị tận dụng tốt mặt bằng hẹp, dài, dễ bố trí nhiều bể song song, hoạt động ổn định khi lưu lượng và tải lượng thay đổi, vận hành tự động theo tủ điện. Phù hợp cho nhà máy thực phẩm, thủy sản, giết mổ có nước thải nhiều dầu mỡ; nhà máy giấy, dệt nhuộm, cao su, khu công nghiệp công suất lớn; và các công trình cải tạo, nâng cấp hệ thống xử lý nước thải hiện hữu.\nCông suất, kích thước bể và mặt bằng được Quốc Bảo tính toán và thiết kế riêng theo từng công trình, không theo model cố định.",
    descriptionEn:
      "Quoc Bao's rectangular dissolved-air flotation (DAF) tank suits long, narrow sites or retrofitting/upgrading an existing settling tank. Quoc Bao has supplied rectangular DAF units since 2017.\nAfter coagulation-flocculation, the flocculated water mixes with air-saturated water from a pressure tank in the contact chamber. Micro-bubbles attach to floc, oil and grease and lift them to the surface as a scum layer; a scraper system running the length of the tank moves the scum into a collection trough, while heavier solids settle and are drained through a bottom valve. Clarified water passes over a weir at the tank's end to the next treatment stage.\nThe design makes good use of narrow, elongated sites and allows several tanks in parallel; it runs stably under varying flow and load, fully automated from the control cabinet. It suits food-processing, seafood and slaughterhouse plants with high oil/grease loads; paper, textile-dyeing and rubber plants and large industrial parks; and projects retrofitting or upgrading an existing treatment system.\nCapacity, tank size and layout are engineered individually for each project rather than sold as a fixed model.",
    specificationsVi:
      "Dạng bể: chữ nhật, tuyển nổi khí hòa tan (DAF)\nVật liệu: theo thiết kế công trình (thường Inox hoặc thép sơn phủ chống ăn mòn)\nCông suất và kích thước: thiết kế riêng theo công suất và mặt bằng từng công trình, không áp dụng model cố định\nVận hành: tự động theo tủ điện, hệ gạt váng và van xả đáy tự động",
    specificationsEn:
      "Tank type: rectangular dissolved-air flotation (DAF)\nMaterial: per project design (typically stainless steel or corrosion-coated steel)\nCapacity and size: engineered individually for each project's capacity and floor plan — not a fixed model\nOperation: fully automated from the control cabinet, with automatic scum scraper and bottom drain valve",
    faqsVi: [
      {
        question: "Thiết bị có bán theo model cố định không?",
        answer:
          "Không. Bể tuyển nổi kiểu vuông được Quốc Bảo thiết kế riêng theo công suất và mặt bằng từng công trình, không bán theo model đóng gói sẵn.",
      },
      {
        question: "Khi nào nên chọn bể vuông thay vì thiết bị tuyển nổi siêu nông?",
        answer:
          "Khi mặt bằng dạng dài, hẹp hoặc khi cần cải tạo, nâng cấp bể lắng có sẵn — bể chữ nhật dễ bố trí nhiều bể song song hơn.",
      },
    ],
    faqsEn: [
      {
        question: "Is this sold as a fixed model?",
        answer:
          "No. The rectangular DAF tank is engineered individually for each project's capacity and site layout, not sold as a pre-packaged model.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
  {
    category: "MECHANICAL_BAR_SCREEN",
    nameVi: "Máy lược rác thô",
    nameEn: "Mechanical Bar Screen",
    slugVi: "may-luoc-rac-tho",
    slugEn: "mechanical-bar-screen",
    descriptionVi:
      "Máy lược rác thô của Quốc Bảo được chế tạo bằng Inox SUS304 hoặc SUS316, gia công tại xưởng theo đúng kích thước mương dẫn của từng công trình. Thiết bị đặt tại mương dẫn hoặc hố thu đầu hệ thống, dùng cho nơi lưu lượng lớn, nhiều rác.\nNước thải chảy qua song chắn rác dạng thanh đặt nghiêng trong mương; rác thô bị giữ lại trên song chắn. Động cơ giảm tốc kéo hai dãy xích chạy vòng qua bánh xích trên và dưới; các thanh cào răng lược gắn trên xích luồn vào khe song chắn, gạt rác bám trên mặt lưới lên phía trên. Tại đỉnh máy, rác rơi vào máng xả, thùng chứa hoặc băng tải; máy chạy liên tục hoặc hẹn giờ theo tủ điện.\nThiết bị tự động gạt rác giúp giảm công nạo vét thủ công, hạn chế tắc nghẽn mương và bơm; khe song chắn được chọn vừa đủ để chặn rác cồng kềnh mà không làm dâng nước hay nghẹt dòng. Vật liệu SUS 304 dùng cho nước thải thông thường, SUS 316 cho nước mặn hoặc nhiều hóa chất ăn mòn.\nPhù hợp cho mương dẫn, hố thu đầu trạm xử lý nước thải tập trung, khu công nghiệp, trạm bơm, và các nhà máy thực phẩm, thủy sản, giấy, dệt nhuộm có lưu lượng lớn, nhiều rác.",
    descriptionEn:
      "Quoc Bao's mechanical bar screen is built in SUS304 or SUS316 stainless steel, machined in-house to fit each project's channel dimensions. It's installed in an intake channel or sump ahead of the system, for sites with high flow and heavy debris loads.\nWastewater flows through an inclined bar screen set in the channel, which holds back coarse debris. A geared motor drives two chains running over top and bottom sprockets; rake bars mounted on the chains reach into the gaps between the screen bars and lift debris up the screen face. At the top of the machine, debris drops into a chute, bin or conveyor; the unit runs continuously or on a timer from the control cabinet.\nAutomatic raking cuts manual channel-clearing work and reduces clogging in channels and pumps; the bar spacing is chosen to block bulky debris without raising water levels or restricting flow. SUS304 suits ordinary wastewater; SUS316 is used for saline water or where corrosive chemicals are present.\nIt suits intake channels and sumps at centralized wastewater stations, industrial parks, pump stations, and food-processing, seafood, paper and textile-dyeing plants with high flow and heavy debris.",
    specificationsVi:
      "Vật liệu: Inox SUS304 (nước thải thông thường) hoặc SUS316 (nước mặn, nhiều hóa chất ăn mòn)\nKích thước: gia công theo kích thước mương dẫn của từng công trình, không áp dụng model cố định\nTruyền động: động cơ giảm tốc + xích cào răng lược\nVận hành: chạy liên tục hoặc hẹn giờ theo tủ điện",
    specificationsEn:
      "Material: SUS304 stainless steel (ordinary wastewater) or SUS316 (saline water, corrosive chemicals)\nDimensions: machined to each project's channel size — not a fixed model\nDrive: geared motor + rake-bar chain\nOperation: continuous or timer-controlled from the control cabinet",
    faqsVi: [
      {
        question: "Khe song chắn có tùy chỉnh được không?",
        answer:
          "Có. Khe song chắn được chọn theo yêu cầu từng công trình — đủ chặn rác cồng kềnh nhưng không làm dâng nước hay nghẹt dòng.",
      },
      {
        question: "Khi nào nên dùng SUS316 thay vì SUS304?",
        answer:
          "Khi nước thải nhiễm mặn hoặc chứa nhiều hóa chất ăn mòn — SUS316 có khả năng chống ăn mòn tốt hơn SUS304.",
      },
    ],
    faqsEn: [
      {
        question: "Can the bar spacing be customized?",
        answer:
          "Yes. Bar spacing is chosen per project — wide enough to block bulky debris without raising water levels or restricting flow.",
      },
    ],
    rentable: false,
    rentalStatus: null,
  },
] as const

async function fixStaticScreenProduct() {
  const existing = await db.product.findFirst({ where: { slugVi: "thiet-bi-luoc-rac-tinh-fs-300-demo" } })
  if (!existing) {
    console.log("  FS-300 demo product not found (already fixed or removed) — skipping.")
    return
  }

  await db.product.update({
    where: { id: existing.id },
    data: {
      nameVi: "Thiết bị lược rác tĩnh LRT-95",
      nameEn: "Static Screen LRT-95",
      slugVi: "thiet-bi-luoc-rac-tinh-lrt-95",
      slugEn: "static-screen-lrt-95",
      descriptionVi:
        "LRT-95 là thiết bị lược rác tĩnh của Quốc Bảo, lắp đặt ở đầu hệ thống xử lý nước thải để giữ lại rác thô, sợi, vỏ, xương, mỡ vón… trước khi nước thải vào bể điều hòa và các thiết bị phía sau. Toàn bộ kết cấu bằng Inox 304, công suất xử lý đến 95 m³/giờ.\nNước thải được đưa vào hộp phân phối và tràn đều lên mặt lưới đặt nghiêng; nước lọt qua khe lưới xuống máng thu phía dưới, còn rác bị giữ lại trên mặt lưới, trượt dần xuống theo độ dốc và rơi vào thùng chứa. Thiết bị không dùng động cơ, không có bộ phận chuyển động, gần như không tốn điện, chỉ cần vệ sinh mặt lưới định kỳ.\nLRT-95 phù hợp cho nhà máy thực phẩm, thủy sản, giết mổ, cụm công nghiệp và trạm xử lý nước thải tập trung — nơi cần bảo vệ bơm, đường ống và thiết bị phía sau khỏi rác thô mà không muốn tốn chi phí vận hành cho một thiết bị có động cơ.",
      descriptionEn:
        "The LRT-95 is Quoc Bao's static screen, installed at the inlet of a wastewater system to catch coarse debris, fibers, shells, bone and congealed fat before the water reaches the equalization tank and downstream equipment. It's built entirely in SUS304 stainless steel, rated up to 95 m³/h.\nWastewater flows into a distribution box and spreads evenly across an inclined mesh screen; water passes through the mesh into a collection trough below, while debris is held on the screen surface, sliding down the slope into a collection bin. The unit has no motor and no moving parts — virtually no power draw — needing only periodic cleaning of the mesh surface.\nThe LRT-95 suits food-processing and seafood plants, slaughterhouses, industrial clusters and centralized treatment stations that need to protect downstream pumps, piping and equipment from coarse debris without the running cost of a motorized unit.",
      specificationsVi:
        "Công suất xử lý: đến 95 m³/giờ\nVật liệu: Inox 304\nNguyên lý: lược tĩnh, không động cơ, không bộ phận chuyển động\nBảo trì: vệ sinh mặt lưới định kỳ, không cần kiểm tra cơ khí thường xuyên",
      specificationsEn:
        "Processing capacity: up to 95 m³/h\nMaterial: SUS304 stainless steel\nPrinciple: static screen, no motor, no moving parts\nMaintenance: periodic mesh cleaning only, no routine mechanical checks",
      faqsVi: [
        {
          question: "Thiết bị có cần cấp điện không?",
          answer: "Không. LRT-95 hoạt động hoàn toàn tĩnh, không động cơ, không bộ phận chuyển động nên gần như không tốn điện.",
        },
        {
          question: "Bảo trì thiết bị có phức tạp không?",
          answer: "Rất đơn giản — chỉ cần vệ sinh mặt lưới định kỳ, không có bộ phận cơ khí chuyển động nên ít hư hỏng.",
        },
      ],
      faqsEn: [
        {
          question: "Does the unit need a power supply?",
          answer: "No. The LRT-95 runs entirely statically, with no motor and no moving parts, so it draws virtually no power.",
        },
      ],
    },
  })
  console.log(`  Fixed product #${existing.id}: FS-300 -> LRT-95 (static screen)`)
}

async function main() {
  console.log("Fixing FS-300 demo product and seeding new product lines...")
  await fixStaticScreenProduct()

  for (const p of newProducts) {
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
