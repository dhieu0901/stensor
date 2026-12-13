export type Lang = 'vi' | 'en';
export type ThemeMode = 'dark' | 'light';
export type PillarId = 'operations' | 'education' | 'commerce';

export interface SNodeChapter {
  id: string;
  code: string;
  shortLabel: string;
}

export interface PillarItem {
  id: PillarId;
  code: string;
  regionHint: string;
  title: string;
  audience: string;
  summary: string;
  handNote: string;
  useCases: string[];
  techTags: string[];
}

export interface CapabilityItem {
  id: 'agent' | 'vision' | 'ocr' | 'data' | 'speech' | 'consulting';
  title: string;
  description: string;
  domains: string;
}

export interface DeploymentOption {
  code: string;
  title: string;
  tag: string;
  description: string;
  fitFor: string;
}

export interface NewsItem {
  category: string;
  title: string;
  summary: string;
  format: string;
}

export interface CareerRole {
  title: string;
  domain: string;
  summary: string;
}

export interface SiteDictionary {
  sNodes: SNodeChapter[];
  nav: {
    story: string;
    solutions: string;
    capabilities: string;
    workflow: string;
    studio: string;
    contact: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    langName: string;
    langCode: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    globeCaption: string;
    hanoiStarNote: string;
    clickNodeHint: string;
    seedLabel: string;
    mutateBtn: string;
    domainPins: {
      id: PillarId;
      region: string;
      label: string;
      hook: string;
    }[];
  };
  story: {
    eyebrow: string;
    title: string;
    quote: string;
    p1: string;
    p2: string;
    mapNote: string;
    pillarsMini: { num: string; label: string; text: string }[];
  };
  solutions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    audienceLabel: string;
    useCasesLabel: string;
    consultBtn: string;
    items: PillarItem[];
    workbench: {
      opsTitle: string;
      opsDocName: string;
      opsFields: { k: string; v: string; status: string }[];
      opsStampBtn: string;
      opsStampedLabel: string;
      opsHandNote: string;
      eduTitle: string;
      eduEssaySnippet: string;
      eduRubricItems: { criterion: string; score: string; note: string }[];
      eduApproveHint: string;
      comTitle: string;
      comSliderLabel: string;
      comMoments: {
        time: string;
        phase: string;
        cue: string;
        autoReply: string;
        orders: string;
      }[];
    };
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    appliedLabel: string;
    items: CapabilityItem[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    handNote: string;
    steps: { num: string; title: string; detail: string }[];
    deployTitle: string;
    deploySubtitle: string;
    deployOptions: DeploymentOption[];
    newsTitle: string;
    newsFbLink: string;
    news: NewsItem[];
  };
  studio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deskHint: string;
    deskReset: string;
    hqLabel: string;
    address: string;
    hoursLabel: string;
    hoursValue: string;
    mapCta: string;
    careersEyebrow: string;
    careersTitle: string;
    careersSubtitle: string;
    applyBtn: string;
    roles: CareerRole[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    quickChipsLabel: string;
    quickChips: { label: string; branch: PillarId; text: string }[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    branchLabel: string;
    generalOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    validationMsg: string;
    readyTitle: string;
    readyBody: string;
    openMailBtn: string;
    copyBtn: string;
    copiedBtn: string;
    editBtn: string;
  };
  footer: {
    motto: string;
    companyCol: string;
    solutionsCol: string;
    connectCol: string;
    seedPrefix: string;
    redrawBtn: string;
    copyright: string;
  };
}

export const STENSOR_CONTACT = {
  companyLegal: 'Công ty TNHH Stensor Software',
  addressVi:
    'Tòa nhà CEO Tower, Lô HH2-1, Đường Phạm Hùng, Phường Mễ Trì, Quận Nam Từ Liêm, Hà Nội',
  addressEn:
    'CEO Tower, Lot HH2-1, Pham Hung Street, Me Tri, Nam Tu Liem, Hanoi, Vietnam',
  phoneDisplay: '0333 888 605',
  phoneHref: 'tel:0333888605',
  email: 'hr@stensor.com.vn',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596665802633',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=CEO+Tower+Pham+Hung+Me+Tri+Ha+Noi',
};

export const SITE_CONTENT: Record<Lang, SiteDictionary> = {
  vi: {
    sNodes: [
      { id: 'top', code: '01', shortLabel: 'Trái Đất & Chữ S' },
      { id: 'story', code: '02', shortLabel: 'Câu chuyện Stensor' },
      { id: 'solutions', code: '03', shortLabel: '3 Nhánh giải pháp' },
      { id: 'capabilities', code: '04', shortLabel: '6 Công nghệ lõi' },
      { id: 'workflow', code: '05', shortLabel: 'Cách làm & Tin tức' },
      { id: 'studio', code: '06', shortLabel: 'Hà Nội & Tuyển dụng' },
      { id: 'contact', code: '07', shortLabel: 'Khởi động dự án' },
    ],
    nav: {
      story: 'Về chúng tôi',
      solutions: 'Giải pháp',
      capabilities: 'Công nghệ',
      workflow: 'Quy trình & Tin tức',
      studio: 'Văn phòng & Tuyển dụng',
      contact: 'Liên hệ',
      themeDarkLabel: 'Giao diện tối',
      themeLightLabel: 'Giao diện sáng',
      langName: 'Tiếng Việt',
      langCode: 'VN',
    },
    hero: {
      kicker: 'VIETNAM · AI · TENSOR',
      titleLine1: 'Make AI',
      titleLine2: 'Work for People.',
      subtitle:
        'Stensor xây dựng sản phẩm Trí tuệ nhân tạo cho doanh nghiệp Việt trong ba lĩnh vực: vận hành doanh nghiệp, giáo dục đào tạo và thương mại điện tử. Máy gánh phần lặp lại, con người nắm quyền quyết định.',
      primaryCta: 'Thử trên 3 nhánh giải pháp',
      secondaryCta: 'Trao đổi bài toán của bạn',
      globeCaption: 'Kéo nhẹ quả cầu để xoay · Bấm 3 mốc trên chữ S để xem từng mảng',
      hanoiStarNote: 'Hà Nội ở dấu ★ trong lòng chữ S!',
      clickNodeHint: 'Bấm vào 3 mốc Đầu · Giữa · Cuối trên chữ S',
      seedLabel: 'Mạch ngẫu nhiên',
      mutateBtn: 'Đổi biến tấu',
      domainPins: [
        {
          id: 'operations',
          region: 'Mốc 01 · Miền Bắc',
          label: 'AI Vận hành doanh nghiệp',
          hook: 'Đọc hóa đơn, đối chiếu hợp đồng & tra cứu SOP nội bộ cho SME.',
        },
        {
          id: 'education',
          region: 'Mốc 02 · Miền Trung',
          label: 'AI Giáo dục & Đào tạo',
          hook: 'Chấm nháp tự luận theo rubric & trợ giảng tiếng Việt bám sát giáo trình.',
        },
        {
          id: 'commerce',
          region: 'Mốc 03 · Miền Nam',
          label: 'AI Thương mại điện tử',
          hook: 'Kịch bản giữ chân phiên live & trực tin nhắn chốt đơn đồng bộ đa sàn.',
        },
      ],
    },
    story: {
      eyebrow: 'Câu chuyện của chúng tôi',
      title: 'Công nghệ với trái tim con người',
      quote: '“AI không thay thế con người. AI giải phóng con người khỏi việc lặp đi lặp lại.”',
      p1: 'Stensor ra đời tại Hà Nội với niềm tin rằng AI cần dễ tiếp cận, minh bạch và đo được giá trị thật ngay trong công việc hằng ngày. Hình ảnh chữ S trên logo được nối từ 7 nút mạch dữ liệu chạy dọc bản đồ Việt Nam, ôm lấy ngôi sao Hà Nội ở phía Bắc và hướng ra hai quần đảo Hoàng Sa, Trường Sa.',
      p2: 'Đội ngũ kỹ sư và nhà nghiên cứu của chúng tôi kết hợp mô hình ngôn ngữ lớn (LLM), thị giác máy tính (Computer Vision), xử lý giọng nói và dữ liệu doanh nghiệp — đồng hành từ bước khảo sát nhỏ đến khi hệ thống vận hành thực tế.',
      mapNote: '7 nút trên chữ S tương ứng với 7 chặng trên trang này',
      pillarsMini: [
        { num: '01', label: 'Dùng được ngay', text: 'Đi từ một khâu nhỏ tốn sức nhất, chạy thật sau 2–3 tuần.' },
        { num: '02', label: 'Đo bằng con số', text: 'Tính rõ số giờ công thu hồi, độ chính xác và chi phí tiết kiệm.' },
        { num: '03', label: 'Người duyệt cuối', text: 'AI chuẩn bị sẵn 90% dữ liệu sạch, người phụ trách bấm chốt.' },
      ],
    },
    solutions: {
      eyebrow: 'Ba nhánh giải pháp trọng tâm',
      title: 'Tập trung đúng 3 bài toán sát sườn nhất',
      subtitle:
        'Chọn từng nhánh bên dưới và thao tác trực tiếp trên bảng mô phỏng để xem cách công cụ Stensor phối hợp cùng nhân sự của bạn.',
      audienceLabel: 'Khách hàng trọng tâm',
      useCasesLabel: 'Triển khai thực tế',
      consultBtn: 'Nhận lộ trình cho nhánh này',
      items: [
        {
          id: 'operations',
          code: '01',
          regionHint: 'Mốc Bắc chữ S',
          title: 'AI vận hành doanh nghiệp',
          audience: 'CEO, COO, chủ doanh nghiệp vừa và nhỏ (SME)',
          summary:
            'Công cụ AI dùng được ngay trong quy trình kế toán, nhân sự và điều hành; đo được ROI rõ ràng và triển khai theo từng bước nhỏ.',
          handNote: 'AI đọc chứng từ, kế toán trưởng đóng dấu chốt!',
          useCases: [
            'Bóc tách hóa đơn VAT, phiếu nhập kho và hợp đồng tiếng Việt sang Excel / ERP',
            'Trợ lý tra cứu quy chế, quy trình chuẩn (SOP) nội bộ có trích dẫn đúng trang văn bản gốc',
            'Sàng lọc sơ bộ hồ sơ ứng viên theo tiêu chí chuyên môn và tổng hợp báo cáo tuần',
          ],
          techTags: ['Document AI / OCR', 'AI Agent & Chatbot', 'Data & Analytics', 'AI Consulting'],
        },
        {
          id: 'education',
          code: '02',
          regionHint: 'Mốc Trung chữ S',
          title: 'AI giáo dục & đào tạo',
          audience: 'Trung tâm đào tạo, trường tư thục, phòng đào tạo nội bộ (L&D)',
          summary:
            'Quy trình dạy và học có AI hỗ trợ được chuẩn hóa bằng tiếng Việt tự nhiên, bám đúng khung chương trình cho người Việt.',
          handNote: 'giáo viên gạt nút duyệt nhận xét trước khi gửi học viên!',
          useCases: [
            'Chấm nháp bài viết theo biểu điểm (Rubric) riêng của trường và gợi ý cách sửa chi tiết',
            'Trợ giảng ảo giải đáp bài học 24/7, chuyển giáo trình sẵn có thành bộ đề luyện tập phân hóa',
            'Luyện phát âm, gỡ băng bài giảng trên lớp và đánh giá mức độ tương tác học viên',
          ],
          techTags: ['AI Agent & Chatbot', 'Speech AI', 'Document AI / OCR', 'AI Consulting'],
        },
        {
          id: 'commerce',
          code: '03',
          regionHint: 'Mốc Nam chữ S',
          title: 'AI thương mại điện tử',
          audience: 'Chủ shop đa sàn, thương hiệu bán lẻ (Brand), agency livestream',
          summary:
            'Biến mỗi phiên live thành một kịch bản bán hàng cuốn hút, cắt clip ngắn tự động và vận hành chăm sóc khách đa sàn.',
          handNote: 'kéo thử thanh thời gian phiên live bên dưới nhé!',
          useCases: [
            'Điều phối kịch bản phiên livestream theo tồn kho thực, gợi ý câu mở đầu và nhịp tung deal',
            'Cắt lọc đoạn chốt đơn nổi bật từ phiên live dài thành video ngắn kèm phụ đề tiếng Việt',
            'Trực tin nhắn báo size, kiểm kho tức thời trên Shopee, TikTok Shop, Facebook và chuyển đơn sỉ cho sale',
          ],
          techTags: ['AI Agent & Chatbot', 'Computer Vision', 'Speech AI', 'Data & Analytics'],
        },
      ],
      workbench: {
        opsTitle: 'Bàn kiểm thử chứng từ & quy chế SME',
        opsDocName: 'HD_GTGT_LamSon_1226.pdf · Trang 1/2',
        opsFields: [
          { k: 'Đơn vị cung cấp', v: 'Công ty CP Thực phẩm Lam Sơn', status: 'Khớp MST' },
          { k: 'Đối chiếu đơn mua (PO)', v: 'PO-2026-089 · 14 hạng mục', status: 'Khớp 100%' },
          { k: 'Tổng thanh toán (gồm VAT 8%)', v: '48.960.000 VNĐ', status: 'Chờ người duyệt' },
        ],
        opsStampBtn: 'Kế toán bấm duyệt chứng từ',
        opsStampedLabel: 'ĐÃ DUYỆT HẠCH TOÁN',
        opsHandNote: 'người duyệt ở bước cuối!',
        eduTitle: 'Bàn chấm nháp theo Rubric giáo trình Việt',
        eduEssaySnippet:
          'Bài nộp học viên (Lớp B2): “Việc ứng dụng tự động hóa giúp nhân sự bớt áp lực giấy tờ cuối tháng, tuy nhiên doanh nghiệp cần quy định rõ bước kiểm tra chéo...”',
        eduRubricItems: [
          { criterion: 'Bố cục & lập luận', score: '8.5 / 10', note: 'Luận điểm rõ, có nêu cả hai mặt thuận lợi và kiểm soát.' },
          { criterion: 'Từ vựng chuyên ngành', score: '8.0 / 10', note: 'Gợi ý thay “áp lực giấy tờ” bằng “tải công việc hành chính”.' },
          { criterion: 'Bài tập bổ trợ đề xuất', score: '+2 câu', note: 'Sinh tự động 2 bài viết lại câu dựa trên giáo trình Bài 4.' },
        ],
        eduApproveHint: 'Bấm tích chọn các dòng nhận xét giảng viên đồng ý gửi cho học viên:',
        comTitle: 'Bàn điều phối phiên Livestream đa sàn',
        comSliderLabel: 'Kéo thanh thời lượng phiên live',
        comMoments: [
          {
            time: '00:03:20',
            phase: 'Mở phiên & Giữ chân 3 giây đầu',
            cue: 'Nhắc Host: Giơ mẫu áo khoác gió chống nước test trực tiếp dưới vòi xịt; ghim mã giảm 25k cho 30 mắt xem đầu.',
            autoReply: 'Bot trực chat: Đã trả lời tự động 42 câu hỏi bảng size theo chiều cao/cân nặng.',
            orders: '19 đơn tạo mới · Tồn kho đồng bộ 3 sàn',
          },
          {
            time: '00:24:15',
            phase: 'Cao điểm Flash Sale giữa phiên',
            cue: 'Nhắc Host: Mã màu Rêu size L chỉ còn 11 chiếc trên kho tổng — ưu tiên đẩy combo 2 chiếc giảm phí ship.',
            autoReply: 'Bot trực chat: Phát hiện 3 khách hỏi lấy sỉ > 50 chiếc → Đã gắn thẻ chuyển thẳng Zalo bạn Sale trực.',
            orders: '84 đơn chốt thành công · 03 lead sỉ nóng',
          },
          {
            time: '01:12:40',
            phase: 'Khép phiên & Tái sử dụng video',
            cue: 'Hệ thống tự đánh dấu 6 đoạn hỏi–đáp sôi nổi nhất, tách sẵn clip dọc 9:16 kèm phụ đề tiếng Việt chờ duyệt đăng.',
            autoReply: 'Bot trực chat: Tự động nhắc 14 giỏ hàng chưa thanh toán trên TikTok Shop & Shopee.',
            orders: '162 đơn toàn phiên · 06 clip ngắn sẵn sàng',
          },
        ],
      },
    },
    capabilities: {
      eyebrow: 'Nền tảng kỹ thuật',
      title: 'Sáu năng lực công nghệ lõi',
      subtitle:
        'Từ tư vấn chiến lược đến triển khai sản xuất, Stensor làm chủ trọn vòng đời các công nghệ AI nền tảng đứng sau ba nhánh giải pháp.',
      appliedLabel: 'Ứng dụng trong',
      items: [
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'Trợ lý ảo dựa trên mô hình ngôn ngữ lớn (LLM), kết nối kho tài liệu nội bộ để tự động hóa quy trình nghiệp vụ và chăm sóc khách hàng.',
          domains: 'Vận hành · Giáo dục · Thương mại điện tử',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Nhận diện hình ảnh, kiểm tra lỗi ngoại quan sản phẩm, đối soát khâu đóng gói đơn hàng và phân tích video thời gian thực.',
          domains: 'Vận hành nhà máy · Kho vận & Bán lẻ',
        },
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'Trích xuất dữ liệu có cấu trúc độ chính xác cao từ hóa đơn đỏ, hợp đồng, bảng kê và biểu mẫu tiếng Việt chụp nghiêng hoặc bản scan.',
          domains: 'Kế toán SME · Hồ sơ học vụ',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Xây dựng nền tảng dữ liệu tập trung, mô hình dự báo nhu cầu nhập hàng theo mùa vụ và phát hiện sớm bất thường doanh thu.',
          domains: 'Điều hành SME · Chuỗi cửa hàng đa sàn',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Chuyển giọng nói tiếng Việt đa vùng miền thành văn bản, xây dựng voicebot tổng đài và phân tích chất lượng cuộc gọi tư vấn.',
          domains: 'Đào tạo ngôn ngữ · Tổng đài CSKH',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'Khảo sát mức độ sẵn sàng về dữ liệu, thiết kế lộ trình chuyển đổi từng bước vừa sức doanh nghiệp và huấn luyện đội ngũ sử dụng.',
          domains: 'Đồng hành cùng cả 3 nhánh giải pháp',
        },
      ],
    },
    workflow: {
      eyebrow: 'Cách chúng tôi triển khai',
      title: 'Bắt đầu nhỏ, dữ liệu an toàn và bạn luôn giữ quyền duyệt cuối',
      subtitle:
        'Không bắt doanh nghiệp đập bỏ phần mềm đang chạy ổn định. Mỗi dự án khởi động bằng một bản chạy thử gọn gàng để đo hiệu quả thực trước khi nhân rộng.',
      handNote: 'hạ tầng linh hoạt tùy chính sách bảo mật của từng công ty',
      steps: [
        {
          num: '01',
          title: 'Khảo sát 1 điểm nghẽn',
          detail: 'Cùng đội vận hành chọn đúng 1 tác vụ lặp lại tốn nhiều giờ công nhất để đo chỉ số gốc ban đầu.',
        },
        {
          num: '02',
          title: 'Chạy Pilot sau 2–3 tuần',
          detail: 'Dựng luồng xử lý trên mẫu dữ liệu thật, gắn chốt chặn kiểm tra chéo để hạn chế tối đa sai sót.',
        },
        {
          num: '03',
          title: 'Người duyệt & Bàn giao',
          detail: 'Đào tạo nhân sự nội bộ làm chủ công cụ, nghiệm thu bằng con số tiết kiệm thực tế rồi mới mở rộng.',
        },
      ],
      deployTitle: 'Dữ liệu đặt ở nơi doanh nghiệp bạn chọn',
      deploySubtitle: 'Ba phương án hạ tầng rõ ràng ngay từ ngày đầu triển khai:',
      deployOptions: [
        {
          code: '01',
          title: 'Đám mây quản trị bởi Stensor',
          tag: 'Khởi chạy trong 48 giờ',
          description:
            'Môi trường mã hóa cô lập theo từng khách hàng, không dùng dữ liệu doanh nghiệp để huấn luyện lại mô hình chung, chi phí ban đầu nhẹ nhất.',
          fitFor: 'Phù hợp: Shop đa sàn, trung tâm đào tạo, SME cần chạy ngay.',
        },
        {
          code: '02',
          title: 'Máy chủ riêng của khách hàng (Private Cloud / VPC)',
          tag: 'Toàn quyền kiểm soát mạng',
          description:
            'Triển khai trực tiếp trên tài khoản AWS, GCP, Azure hoặc Viettel Cloud của doanh nghiệp bạn với phân quyền IAM và nhật ký truy cập đầy đủ.',
          fitFor: 'Phù hợp: Chuỗi bán lẻ lớn, hệ thống trường học, doanh nghiệp có đội IT.',
        },
        {
          code: '03',
          title: 'Đặt tại chỗ (On-Premise Server)',
          tag: 'Dữ liệu không rời nội mạng',
          description:
            'Chạy mô hình mã nguồn mở tinh chỉnh riêng ngay trên máy chủ vật lý đặt tại văn phòng hoặc nhà máy của bạn, ngắt hoàn toàn kết nối ngoài nếu cần.',
          fitFor: 'Phù hợp: Hồ sơ tài chính, pháp lý, sản xuất yêu cầu bảo mật nghiêm ngặt.',
        },
      ],
      newsTitle: 'Góc nhìn & tình huống thực tế từ kênh Stensor',
      newsFbLink: 'Theo dõi trên Facebook Stensor',
      news: [
        {
          category: 'Thương mại điện tử',
          title: 'Có chatbot AI rồi, sao nhân viên trực fanpage vẫn quá tải?',
          summary:
            'Khi kịch bản trả lời không nối với bảng tồn kho thực tế và thiếu luồng chuyển người chốt đơn, chatbot lại tạo thêm việc kiểm tra lại cho nhân viên.',
          format: 'Reels thực tế',
        },
        {
          category: 'Vận hành doanh nghiệp',
          title: '200 hóa đơn cuối tháng hay 500 CV tuyển dụng: nên giao việc nào cho máy trước?',
          summary:
            'Cách bóc tách phần sơ chế dữ liệu lặp lại cho Document AI, giữ nguyên quyền ra quyết định cho kế toán và nhân sự.',
          format: 'Thảo luận',
        },
        {
          category: 'Hồ sơ AI · Số 01',
          title: 'Cả cuộc họp video trực tuyến chỉ có đúng 1 người là thật?',
          summary:
            'Phân tích vụ giả mạo lãnh đạo bằng Deepfake và quy tắc xác thực chéo khi phê duyệt thanh toán trong doanh nghiệp.',
          format: 'Video 2 phút',
        },
      ],
    },
    studio: {
      eyebrow: 'Văn phòng Hà Nội & Văn hóa tự do',
      title: 'Góc làm việc của tụi mình tại Mễ Trì, Hà Nội',
      subtitle:
        'Stensor đề cao màu sắc cá nhân và sự tự do sáng tạo của mỗi thành viên. Bạn có thể kéo thử mấy món đồ quen thuộc trên mặt bàn kỹ sư bên dưới.',
      deskHint: 'bàn làm việc ở CEO Tower — kéo thử các món đồ nhé!',
      deskReset: 'Xếp gọn lại bàn',
      hqLabel: 'Trụ sở chính',
      address: STENSOR_CONTACT.addressVi,
      hoursLabel: 'Giờ làm việc',
      hoursValue: '09:00 – 17:00 (Thứ Hai – Thứ Sáu)',
      mapCta: 'Mở vị trí trên Google Maps',
      careersEyebrow: 'Tuyển dụng',
      careersTitle: 'Cùng xây dựng sản phẩm AI thực tế',
      careersSubtitle:
        'Năm vị trí kỹ thuật và sản phẩm đang mở tại Hà Nội dành cho những người thích giải bài toán thật, không ngại thử cái mới.',
      applyBtn: 'Gửi CV ứng tuyển',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLM · Agent · RAG',
          summary: 'Xây dựng và đưa vào vận hành các hệ thống AI Agent, Chatbot kết nối dữ liệu và luồng xử lý tài liệu cho khách hàng.',
        },
        {
          title: 'ML Researcher',
          domain: 'NLP · Speech · Vision',
          summary: 'Nghiên cứu tinh chỉnh độ chính xác mô hình ngôn ngữ, nhận dạng giọng nói và thị giác máy tính trên dữ liệu tiếng Việt.',
        },
        {
          title: 'Data Engineer',
          domain: 'Data Platform · Forecasting',
          summary: 'Thiết kế hạ tầng thu thập, chuẩn hóa dữ liệu và mô hình phân tích dự báo phục vụ điều hành doanh nghiệp.',
        },
        {
          title: 'Product Manager',
          domain: 'SME · Education · Commerce',
          summary: 'Làm việc sát với khách hàng ở 3 nhánh giải pháp để định hình sản phẩm gọn, dễ dùng và đo được hiệu quả.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Interactive Web · Design Engineering',
          summary: 'Chế tác giao diện ứng dụng web giàu tính tương tác, mượt mà và mang đậm dấu ấn sáng tạo của Stensor.',
        },
      ],
    },
    contact: {
      eyebrow: 'Liên hệ',
      title: 'Bắt đầu dự án AI của bạn',
      subtitle:
        'Chọn nhanh một bài toán mẫu hoặc mô tả quy trình của đơn vị bạn. Đội ngũ Stensor sẽ phản hồi trong vòng 24 giờ.',
      quickChipsLabel: 'Điền nhanh bài toán thường gặp:',
      quickChips: [
        {
          label: 'Đối soát hóa đơn & tra cứu SOP',
          branch: 'operations',
          text: 'Công ty mình muốn tự động hóa khâu đọc hóa đơn chứng từ tiếng Việt và tra cứu quy trình nội bộ cho nhân viên.',
        },
        {
          label: 'Trợ giảng & chấm bài tiếng Việt',
          branch: 'education',
          text: 'Đơn vị mình muốn chuẩn hóa quy trình chấm nháp bài tập theo rubric và tạo học liệu ôn tập từ giáo trình riêng.',
        },
        {
          label: 'Livestream & trực chat đa sàn',
          branch: 'commerce',
          text: 'Shop/thương hiệu mình cần hỗ trợ kịch bản phiên live, cắt clip ngắn và tự động trả lời tồn kho trên Shopee, TikTok, Facebook.',
        },
      ],
      nameLabel: 'Họ và tên',
      namePlaceholder: 'Nguyễn Văn A',
      emailLabel: 'Email công việc',
      emailPlaceholder: 'ban@congty.vn',
      companyLabel: 'Công ty / Trường / Thương hiệu',
      companyPlaceholder: 'Tên đơn vị của bạn',
      phoneLabel: 'Số điện thoại',
      phonePlaceholder: '0912 xxx xxx',
      branchLabel: 'Nhánh giải pháp quan tâm',
      generalOption: 'Tư vấn lộ trình chung / Khác',
      messageLabel: 'Bạn cần giải quyết bài toán gì?',
      messagePlaceholder: 'Mô tả ngắn đầu việc đang lặp lại nhiều nhất ở đơn vị bạn...',
      submitBtn: 'Chuẩn bị yêu cầu gửi Stensor',
      validationMsg: 'Vui lòng điền thông tin mục này.',
      readyTitle: 'Phiếu yêu cầu của bạn đã sẵn sàng',
      readyBody:
        'Bấm nút bên dưới để mở ứng dụng Email gửi thẳng tới hr@stensor.com.vn, hoặc sao chép nội dung để nhắn nhanh qua Fanpage / Zalo.',
      openMailBtn: 'Mở Email gửi ngay',
      copyBtn: 'Sao chép nội dung',
      copiedBtn: 'Đã sao chép',
      editBtn: 'Sửa lại thông tin',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Công ty',
      solutionsCol: 'Giải pháp',
      connectCol: 'Kết nối',
      seedPrefix: 'Bản vẽ mạch số',
      redrawBtn: 'Vẽ lại mạch',
      copyright: '© 2026 Công ty TNHH Stensor Software (STENSOR). All rights reserved.',
    },
  },
  en: {
    sNodes: [
      { id: 'top', code: '01', shortLabel: 'Earth & Vietnam S' },
      { id: 'story', code: '02', shortLabel: 'Our Story' },
      { id: 'solutions', code: '03', shortLabel: '3 Solution Branches' },
      { id: 'capabilities', code: '04', shortLabel: '6 Core Capabilities' },
      { id: 'workflow', code: '05', shortLabel: 'Process & Insights' },
      { id: 'studio', code: '06', shortLabel: 'Hanoi Studio & Careers' },
      { id: 'contact', code: '07', shortLabel: 'Start a Project' },
    ],
    nav: {
      story: 'About Us',
      solutions: 'Solutions',
      capabilities: 'Technology',
      workflow: 'Process & News',
      studio: 'Office & Careers',
      contact: 'Contact',
      themeDarkLabel: 'Dark theme',
      themeLightLabel: 'Light theme',
      langName: 'English',
      langCode: 'EN',
    },
    hero: {
      kicker: 'VIETNAM · AI · TENSOR',
      titleLine1: 'Make AI',
      titleLine2: 'Work for People.',
      subtitle:
        'Stensor builds applied Artificial Intelligence products across three domains: business operations, education, and e-commerce. Software handles the repetitive grind; people make the final call.',
      primaryCta: 'Try our 3 interactive sandboxes',
      secondaryCta: 'Discuss your workflow',
      globeCaption: 'Drag the globe to spin · Click the 3 Vietnam S-nodes to inspect each domain',
      hanoiStarNote: 'Hanoi sits at the ★ inside the northern curve!',
      clickNodeHint: 'Click North · Central · South nodes along the S',
      seedLabel: 'Generative seed',
      mutateBtn: 'Mutate field',
      domainPins: [
        {
          id: 'operations',
          region: 'Node 01 · North',
          label: 'AI for Business Operations',
          hook: 'VAT invoice extraction, contract checks & internal SOP search for SMEs.',
        },
        {
          id: 'education',
          region: 'Node 02 · Central',
          label: 'AI for Education & Training',
          hook: 'Rubric-aligned Vietnamese draft grading & 24/7 syllabus-grounded tutoring.',
        },
        {
          id: 'commerce',
          region: 'Node 03 · South',
          label: 'AI for E-Commerce',
          hook: 'Livestream pacing cues, highlight clipping & multi-marketplace order replies.',
        },
      ],
    },
    story: {
      eyebrow: 'Our story',
      title: 'Technology with a human heart',
      quote: '“AI does not replace people. AI frees people from repetitive routine work.”',
      p1: 'Founded in Hanoi, Stensor is built on a straightforward conviction: AI should be accessible, transparent, and measurable in everyday operations. Our S-emblem connects 7 tensor nodes tracing Vietnam’s coastline, framing Hanoi’s golden star in the north and reaching toward the Hoàng Sa and Trường Sa archipelagos.',
      p2: 'Our engineers and researchers combine Large Language Models, Computer Vision, Speech processing, and enterprise data systems to walk alongside clients from a focused 2-week pilot to daily production.',
      mapNote: 'The 7 nodes on our S-mark map to the 7 chapters of this page',
      pillarsMini: [
        { num: '01', label: 'Immediate utility', text: 'Start on one high-friction bottleneck and ship a live pilot in 2–3 weeks.' },
        { num: '02', label: 'Tracked in plain numbers', text: 'Measure hours recovered, extraction accuracy, and payback clearly.' },
        { num: '03', label: 'Human final sign-off', text: 'AI prepares clean structured drafts; your specialists approve the commit.' },
      ],
    },
    solutions: {
      eyebrow: 'Three core business branches',
      title: 'Focused on three operational fronts',
      subtitle:
        'Select any branch below and test the live interactive workbench to see how Stensor tools collaborate with your team.',
      audienceLabel: 'Built for',
      useCasesLabel: 'Production workflows',
      consultBtn: 'Plan a pilot for this branch',
      items: [
        {
          id: 'operations',
          code: '01',
          regionHint: 'Northern S-Node',
          title: 'AI for business operations',
          audience: 'CEOs, COOs, small and medium business owners (SMEs)',
          summary:
            'Practical AI workflows for finance, HR, and daily management—deployed incrementally with clear ROI tracking.',
          handNote: 'AI reads the paperwork; your chief accountant stamps final approval!',
          useCases: [
            'Extract Vietnamese VAT invoices, delivery notes, and contracts straight into Excel or ERP',
            'Internal SOP & policy assistant returning exact clause answers with page citations',
            'First-pass CV screening against job requirements and automated weekly ops digests',
          ],
          techTags: ['Document AI / OCR', 'AI Agent & Chatbot', 'Data & Analytics', 'AI Consulting'],
        },
        {
          id: 'education',
          code: '02',
          regionHint: 'Central S-Node',
          title: 'AI for education & training',
          audience: 'Training centers, private schools, corporate L&D teams',
          summary:
            'Standardized AI-assisted teaching and learning workflows designed natively in Vietnamese for local curricula.',
          handNote: 'instructors toggle which rubric notes get sent to the student!',
          useCases: [
            'Preliminary essay & assignment feedback scored strictly against your school’s rubric',
            '24/7 virtual teaching assistant & automated leveled quiz generation from existing slides',
            'Speech AI pronunciation practice, lecture transcription, and classroom engagement insights',
          ],
          techTags: ['AI Agent & Chatbot', 'Speech AI', 'Document AI / OCR', 'AI Consulting'],
        },
        {
          id: 'commerce',
          code: '03',
          regionHint: 'Southern S-Node',
          title: 'AI for e-commerce & livestreaming',
          audience: 'Multi-channel shops, retail brands, livestream agencies',
          summary:
            'Turn every livestream into a well-paced selling show while automating short-clip cutting and multi-storefront chat.',
          handNote: 'drag the livestream timeline scrubber below to test!',
          useCases: [
            'Real-time livestream run-of-show cues synced with live SKU inventory levels',
            'Automatic extraction of top-converting stream moments into captioned vertical clips',
            '24/7 stock, sizing, and shipping replies across Shopee, TikTok Shop & Facebook with wholesale lead routing',
          ],
          techTags: ['AI Agent & Chatbot', 'Computer Vision', 'Speech AI', 'Data & Analytics'],
        },
      ],
      workbench: {
        opsTitle: 'SME Invoice & Internal SOP Workbench',
        opsDocName: 'VAT_Invoice_LamSon_1226.pdf · Page 1/2',
        opsFields: [
          { k: 'Supplier entity', v: 'Lam Son Foods JSC', status: 'Tax ID verified' },
          { k: 'Purchase order match', v: 'PO-2026-089 · 14 line items', status: '100% matched' },
          { k: 'Total payable (incl. 8% VAT)', v: '48,960,000 VND', status: 'Awaiting sign-off' },
        ],
        opsStampBtn: 'Accountant: Stamp final approval',
        opsStampedLabel: 'APPROVED FOR LEDGER',
        opsHandNote: 'human approves the final step!',
        eduTitle: 'Rubric-Aligned Vietnamese Grading Desk',
        eduEssaySnippet:
          'Student draft (Class B2): “Automating routine data entry relieves month-end clerical stress, provided companies keep clear cross-checking rules...”',
        eduRubricItems: [
          { criterion: 'Structure & reasoning', score: '8.5 / 10', note: 'Clear thesis weighing both efficiency gains and operational controls.' },
          { criterion: 'Domain vocabulary', score: '8.0 / 10', note: 'Suggests refining “clerical stress” to “administrative workload”.' },
          { criterion: 'Follow-up drill generated', score: '+2 drills', note: 'Auto-generated 2 sentence-refinement exercises from Unit 4 syllabus.' },
        ],
        eduApproveHint: 'Toggle which AI-drafted notes the teacher approves to release:',
        comTitle: 'Multi-Marketplace Livestream Command Desk',
        comSliderLabel: 'Scrub livestream session timeline',
        comMoments: [
          {
            time: '00:03:20',
            phase: 'Opening Hook & First-3-Second Retention',
            cue: 'Host cue: Demo water-repellent jacket live on camera; pin 25k VND voucher for first 30 buyers.',
            autoReply: 'Inbox bot: Answered 42 height/weight sizing questions automatically.',
            orders: '19 new orders · SKU stock synced across 3 stores',
          },
          {
            time: '00:24:15',
            phase: 'Mid-Stream Flash Deal Peak',
            cue: 'Host cue: Olive Green size L down to 11 units in warehouse—push 2-item bundle offer.',
            autoReply: 'Inbox bot: Detected 3 wholesale inquiries (>50 units) → Routed directly to sales rep Zalo.',
            orders: '84 orders confirmed · 03 wholesale leads routed',
          },
          {
            time: '01:12:40',
            phase: 'Wrap-Up & Short-Clip Repurposing',
            cue: 'System bookmarked 6 peak Q&A moments and sliced 9:16 vertical clips with Vietnamese captions.',
            autoReply: 'Inbox bot: Sent gentle checkout reminders to 14 uncompleted TikTok Shop & Shopee carts.',
            orders: '162 session orders · 06 captioned clips ready',
          },
        ],
      },
    },
    capabilities: {
      eyebrow: 'Core engineering',
      title: 'Six foundational AI capabilities',
      subtitle:
        'From strategy consulting to production deployment, Stensor owns the six core technologies powering our three business branches.',
      appliedLabel: 'Applied in',
      items: [
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'LLM virtual assistants wired into internal documents and tools to automate multi-step workflows and customer inquiries.',
          domains: 'Operations · Education · E-Commerce',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Visual defect inspection, parcel packing verification, and real-time video analytics for factories and retail.',
          domains: 'Manufacturing QC · Fulfillment & Retail',
        },
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'High-precision structured field extraction from Vietnamese VAT invoices, contracts, and photographed forms.',
          domains: 'SME Finance · Academic Records',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Unified data pipelines, seasonal demand forecasting, and real-time operational anomaly alerts.',
          domains: 'Executive Ops · Multi-Store Retail',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Multi-accent Vietnamese speech-to-text, automated call-center voicebots, and conversation quality analytics.',
          domains: 'Language Training · Contact Centers',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'Data readiness audits, incremental rollout roadmaps, and hands-on workshops so your staff own the tools.',
          domains: 'Across all 3 business branches',
        },
      ],
    },
    workflow: {
      eyebrow: 'How we deploy',
      title: 'Start small, keep data where you choose, and stay in control',
      subtitle:
        'No rip-and-replace disruption. Every engagement begins with a focused pilot measured on real operational data before scaling.',
      handNote: 'flexible hosting matched to your security policy',
      steps: [
        {
          num: '01',
          title: 'Pinpoint 1 bottleneck',
          detail: 'Shadow your team to select one repetitive workflow with clear before-and-after metrics.',
        },
        {
          num: '02',
          title: 'Live pilot in 2–3 weeks',
          detail: 'Run on real operational samples with verification checks and role-scoped permissions.',
        },
        {
          num: '03',
          title: 'Human sign-off & scale',
          detail: 'Train internal operators, verify time saved, and expand smoothly to adjacent workflows.',
        },
      ],
      deployTitle: 'Your data stays where you choose',
      deploySubtitle: 'Three clear infrastructure models available from day one:',
      deployOptions: [
        {
          code: '01',
          title: 'Stensor Managed Cloud',
          tag: 'Live within 48 hours',
          description:
            'Encrypted single-tenant workspace isolation. Your business records are never used to train shared external models.',
          fitFor: 'Best for: Online sellers, training centers, fast-moving SMEs.',
        },
        {
          code: '02',
          title: 'Customer Private Cloud (VPC)',
          tag: 'Full network governance',
          description:
            'Deployed inside your own AWS, GCP, Azure, or Viettel Cloud environment with full IAM access control and audit logs.',
          fitFor: 'Best for: Retail chains, private school groups, IT-managed enterprises.',
        },
        {
          code: '03',
          title: 'On-Premise Dedicated Server',
          tag: 'Zero external data egress',
          description:
            'Fine-tuned open-weights models running directly on hardware inside your office or plant, air-gapped if required.',
          fitFor: 'Best for: Strict financial, legal, and industrial environments.',
        },
      ],
      newsTitle: 'Field notes from Stensor’s channel',
      newsFbLink: 'Follow Stensor on Facebook',
      news: [
        {
          category: 'E-Commerce',
          title: 'You installed an AI chatbot, so why is your support desk still swamped?',
          summary:
            'Disconnected auto-replies create extra cleanup work unless grounded in live SKU inventory and clear human escalation.',
          format: 'Short video',
        },
        {
          category: 'SME Operations',
          title: '200 monthly supplier invoices or 500 CVs: which task goes to AI first?',
          summary:
            'Separating first-pass document extraction from human judgment across finance and recruiting.',
          format: 'Discussion',
        },
        {
          category: 'AI Dossier · #01',
          title: 'When everyone else on a corporate video call is a deepfake',
          summary:
            'Breaking down a real video-conference impersonation case and multi-factor payment approval rules.',
          format: '2-min Reel',
        },
      ],
    },
    studio: {
      eyebrow: 'Hanoi Studio & Creative Culture',
      title: 'Our workspace in Me Tri, Hanoi',
      subtitle:
        'Stensor values individual craft and creative freedom. Feel free to drag the everyday items around our engineering desk below.',
      deskHint: 'our desk at CEO Tower — drag the items around!',
      deskReset: 'Tidy up desk',
      hqLabel: 'Headquarters',
      address: STENSOR_CONTACT.addressEn,
      hoursLabel: 'Office hours',
      hoursValue: '09:00 – 17:00 (Monday – Friday)',
      mapCta: 'Open in Google Maps',
      careersEyebrow: 'Careers',
      careersTitle: 'Build practical AI products with us',
      careersSubtitle:
        'Five engineering and product roles open in Hanoi for builders who care about real-world utility and creative craftsmanship.',
      applyBtn: 'Apply via Email',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLM · Agent · RAG',
          summary: 'Architect and ship production AI Agents, knowledge retrieval pipelines, and Document AI systems.',
        },
        {
          title: 'ML Researcher',
          domain: 'NLP · Speech · Vision',
          summary: 'Improve model accuracy across Vietnamese text, multi-accent speech, and visual inspection tasks.',
        },
        {
          title: 'Data Engineer',
          domain: 'Data Platform · Forecasting',
          summary: 'Design resilient data ingestion platforms and demand-forecasting models for enterprise clients.',
        },
        {
          title: 'Product Manager',
          domain: 'SME · Education · Commerce',
          summary: 'Partner directly with customers across our 3 branches to scope high-ROI workflows and ship clean tools.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Interactive Web · Design Engineering',
          summary: 'Craft expressive, responsive web applications and operational interfaces with real personality.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Start your AI project',
      subtitle:
        'Pick a common workflow template below or describe your bottleneck. Our team replies within 24 hours.',
      quickChipsLabel: 'Quick-fill a common scenario:',
      quickChips: [
        {
          label: 'Invoice OCR & internal SOPs',
          branch: 'operations',
          text: 'We want to automate Vietnamese invoice/contract extraction and internal SOP lookup for our operations team.',
        },
        {
          label: 'Vietnamese rubric grading & tutor',
          branch: 'education',
          text: 'We want to standardize rubric-based draft grading and generate practice materials from our own syllabus.',
        },
        {
          label: 'Livestream & multi-shop inbox',
          branch: 'commerce',
          text: 'We want livestream script support, highlight clip slicing, and inventory-synced replies across Shopee, TikTok & Facebook.',
        },
      ],
      nameLabel: 'Full name',
      namePlaceholder: 'Nguyen Van A',
      emailLabel: 'Work email',
      emailPlaceholder: 'you@company.vn',
      companyLabel: 'Company / School / Brand',
      companyPlaceholder: 'Your organization name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+84 912 xxx xxx',
      branchLabel: 'Solution branch',
      generalOption: 'General AI Consulting / Other',
      messageLabel: 'What problem are you looking to solve?',
      messagePlaceholder: 'Briefly describe the repetitive workflow you want to streamline...',
      submitBtn: 'Prepare project brief',
      validationMsg: 'Please fill in this field.',
      readyTitle: 'Your project brief is ready',
      readyBody:
        'Click below to send straight through your email app to hr@stensor.com.vn, or copy the brief text.',
      openMailBtn: 'Open in Email app',
      copyBtn: 'Copy brief',
      copiedBtn: 'Copied',
      editBtn: 'Edit details',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Company',
      solutionsCol: 'Solutions',
      connectCol: 'Connect',
      seedPrefix: 'Tensor sketch',
      redrawBtn: 'Regenerate sketch',
      copyright: '© 2026 Stensor Software Co., Ltd. (STENSOR). All rights reserved.',
    },
  },
};
