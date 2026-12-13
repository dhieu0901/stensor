export type Lang = 'vi' | 'en';
export type ThemeMode = 'dark' | 'light';
export type PillarId = 'operations' | 'education' | 'commerce';

export interface WorkflowRow {
  context: string;
  beforeText: string;
  beforeCost: string;
  afterSystem: string;
  afterText: string;
  afterGain: string;
}

export interface PillarItem {
  id: PillarId;
  regionLabel: string;
  shortTab: string;
  title: string;
  audience: string;
  summary: string;
  useCases: string[];
  techTags: string[];
  beforeHeading: string;
  afterHeading: string;
  rows: WorkflowRow[];
}

export interface CapabilityItem {
  id: 'ocr' | 'vision' | 'speech' | 'agent' | 'data' | 'consulting';
  title: string;
  description: string;
  domains: string;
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
  nav: {
    story: string;
    solutions: string;
    capabilities: string;
    news: string;
    studio: string;
    contact: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    langName: string;
  };
  hero: {
    lead: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    canvasCaption: string;
    stationsHeading: string;
    inspectBranchCta: string;
    stations: {
      id: PillarId;
      positionLabel: string;
      shortLabel: string;
      title: string;
      brief: string;
    }[];
  };
  story: {
    lead: string;
    title: string;
    quote: string;
    p1: string;
    p2: string;
    principles: { title: string; detail: string }[];
  };
  solutions: {
    lead: string;
    title: string;
    subtitle: string;
    sliderLabel: string;
    beforeColLabel: string;
    afterColLabel: string;
    audienceLabel: string;
    useCasesLabel: string;
    consultBtn: string;
    items: PillarItem[];
  };
  capabilities: {
    lead: string;
    title: string;
    subtitle: string;
    ocrActionLabel: string;
    ocrLines: { raw: string; field: string; val: string }[];
    visionStatusLabel: string;
    speechSamples: { quote: string; dialect: string; score: string }[];
    agentNodes: { stage: string; detail: string }[];
    forecastPoints: { month: string; demand: string; note: string }[];
    consultingPhases: { time: string; phase: string; desc: string }[];
    items: CapabilityItem[];
  };
  news: {
    lead: string;
    title: string;
    subtitle: string;
    fbLink: string;
    readPostLabel: string;
    items: NewsItem[];
  };
  studio: {
    lead: string;
    title: string;
    subtitle: string;
    hqLabel: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hoursValue: string;
    mapCta: string;
    careersLead: string;
    careersTitle: string;
    careersSubtitle: string;
    applyBtn: string;
    roles: CareerRole[];
  };
  contact: {
    lead: string;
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
    copyright: string;
  };
}

export const STENSOR_CONTACT = {
  companyLegal: 'Công ty TNHH Stensor Software',
  addressVi:
    'Tòa nhà CEO Tower, Lô HH2-1, Đường Phạm Hùng, Phường Mễ Trì, Quận Nam Từ Liêm, Hà Nội',
  addressEn:
    'CEO Tower, Lot HH2-1, Pham Hung Street, Me Tri Ward, Nam Tu Liem District, Hanoi, Vietnam',
  phoneDisplay: '0333 888 605',
  phoneHref: 'tel:0333888605',
  email: 'hr@stensor.com.vn',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596665802633',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=CEO+Tower+Pham+Hung+Me+Tri+Ha+Noi',
};

export const SITE_CONTENT: Record<Lang, SiteDictionary> = {
  vi: {
    nav: {
      story: 'Về chúng tôi',
      solutions: 'Giải pháp',
      capabilities: 'Công nghệ',
      news: 'Tin tức',
      studio: 'Văn phòng & Tuyển dụng',
      contact: 'Liên hệ',
      themeDarkLabel: 'Chuyển sang giao diện tối',
      themeLightLabel: 'Chuyển sang giao diện sáng',
      langName: 'Tiếng Việt',
    },
    hero: {
      lead: 'Trí tuệ nhân tạo ứng dụng cho doanh nghiệp Việt',
      titleLine1: 'Make AI',
      titleLine2: 'Work for People.',
      subtitle:
        'Stensor phát triển các hệ thống Trí tuệ nhân tạo đi thẳng vào vận hành thực tế, giúp đội ngũ của bạn bớt gánh nặng việc lặp lại để tập trung cho những quyết định quan trọng.',
      primaryCta: 'So sánh quy trình 3 giải pháp',
      secondaryCta: 'Trao đổi bài toán của bạn',
      canvasCaption:
        'Rê chuột qua dải sợi quang chữ S hoặc chọn trực tiếp 3 mốc Đầu, Giữa, Cuối trên hình',
      stationsHeading: 'Ba hướng giải pháp trọng tâm dọc theo chữ S',
      inspectBranchCta: 'Xem đối chiếu trước và sau',
      stations: [
        {
          id: 'operations',
          positionLabel: 'Đầu chữ S',
          shortLabel: 'Doanh nghiệp',
          title: 'AI vận hành doanh nghiệp',
          brief:
            'Công cụ AI dùng được ngay cho CEO, COO và SME; triển khai từng bước nhỏ và đo rõ hiệu quả hoàn vốn.',
        },
        {
          id: 'education',
          positionLabel: 'Giữa chữ S',
          shortLabel: 'Giáo dục',
          title: 'AI giáo dục & đào tạo',
          brief:
            'Quy trình dạy và học có AI hỗ trợ được chuẩn hóa tiếng Việt cho trung tâm đào tạo, trường tư và bộ phận L&D.',
        },
        {
          id: 'commerce',
          positionLabel: 'Cuối chữ S',
          shortLabel: 'Thương mại điện tử',
          title: 'AI thương mại điện tử',
          brief:
            'Biến mỗi phiên livestream thành kịch bản bán hàng cuốn hút và đồng bộ chăm sóc khách đa sàn.',
        },
      ],
    },
    story: {
      lead: 'Câu chuyện Stensor',
      title: 'Công nghệ với trái tim con người',
      quote:
        '“AI không thay thế con người. AI giải phóng con người khỏi những việc lặp đi lặp lại.”',
      p1: 'Stensor ra đời từ niềm tin rằng Trí tuệ nhân tạo cần dễ tiếp cận, minh bạch và tạo ra giá trị đo đếm được ngay trong công việc hằng ngày. Biểu trưng chữ S của Stensor nối các nút mạch dữ liệu chạy dọc dải đất Việt Nam, ôm lấy ngôi sao Hà Nội ở vòng cung phía Bắc và hướng ra hai quần đảo Hoàng Sa, Trường Sa.',
      p2: 'Đội ngũ kỹ sư và nhà nghiên cứu của chúng tôi kết hợp chuyên môn về mô hình ngôn ngữ lớn (LLM), thị giác máy tính, xử lý tiếng nói và nền tảng dữ liệu doanh nghiệp để giải quyết trọn vẹn từng bài toán cụ thể.',
      principles: [
        {
          title: 'Triển khai từng bước nhỏ',
          detail:
            'Giữ nguyên nhịp vận hành hiện tại, bắt đầu từ một khâu tốn công nhất và kiểm chứng kết quả thực tế sau 2 đến 3 tuần.',
        },
        {
          title: 'Đo lường hiệu quả rõ ràng',
          detail:
            'Mọi hạng mục đều quy chiếu trực tiếp ra số giờ công tiết kiệm, tốc độ xử lý hồ sơ và tỉ lệ chuyển đổi đơn hàng.',
        },
        {
          title: 'Sát văn hóa và tiếng Việt',
          detail:
            'Mỗi luồng xử lý đều được tinh chỉnh riêng theo thuật ngữ ngành, giáo trình hoặc danh mục sản phẩm thực của đơn vị bạn.',
        },
      ],
    },
    solutions: {
      lead: 'Ba nhánh giải pháp trọng tâm',
      title: 'Kéo vách quét để đối chiếu trước và sau khi đưa AI vào quy trình',
      subtitle:
        'Chọn một trong ba lĩnh vực Stensor tập trung nhất, sau đó kéo thanh chia dọc sang trái hoặc phải để xem từng đầu việc hằng ngày thay đổi như thế nào.',
      sliderLabel: 'Vị trí vách đối chiếu',
      beforeColLabel: 'Trước khi áp dụng: Xử lý thủ công rời rạc',
      afterColLabel: 'Qua luồng Stensor: Tự động hóa có kiểm soát',
      audienceLabel: 'Nhóm khách hàng trọng tâm',
      useCasesLabel: 'Hạng mục triển khai thực tế',
      consultBtn: 'Trao đổi riêng về nhánh này',
      items: [
        {
          id: 'operations',
          regionLabel: 'Mốc Đầu chữ S / Khối doanh nghiệp & SME',
          shortTab: 'Vận hành doanh nghiệp',
          title: 'AI vận hành doanh nghiệp',
          audience: 'CEO, COO, chủ doanh nghiệp vừa và nhỏ (SME)',
          summary:
            'Bộ công cụ AI gắn trực tiếp vào luồng chứng từ kế toán, sàng lọc nhân sự và tra cứu quy chế nội bộ; dùng được ngay mà không cần đập đi xây lại phần mềm cũ.',
          useCases: [
            'Bóc tách tự động hóa đơn GTGT, hợp đồng và biểu mẫu tiếng Việt qua Document AI / OCR rồi đối chiếu đơn mua hàng',
            'Trợ lý AI Agent tra cứu quy trình SOP nội bộ, trả lời kèm trích dẫn đúng trang và điều khoản văn bản gốc',
            'Tổng hợp số liệu điều hành, dự báo nhu cầu nhập hàng và cảnh báo sớm sai lệch giữa các bộ phận',
          ],
          techTags: [
            'Document AI / OCR',
            'AI Agent & Chatbot',
            'Data & Analytics',
            'AI Consulting',
          ],
          beforeHeading: 'Cuối tháng dồn ứ chứng từ và câu hỏi lặp lại',
          afterHeading: 'Dữ liệu khớp tự động, sẵn sàng chờ người phụ trách duyệt',
          rows: [
            {
              context: 'Phòng kế toán (18:45 cuối tháng)',
              beforeText:
                '214 hóa đơn PDF và ảnh chụp nghiêng từ nhà cung cấp nằm chờ nhân viên gõ tay từng dòng vào phần mềm.',
              beforeCost: 'Mất khoảng 2,5 ngày nhập liệu',
              afterSystem: 'Document AI hoàn tất sau 14 phút',
              afterText:
                '208/214 hóa đơn khớp đơn mua hàng 100%; tách riêng 6 chứng từ lệch chiết khấu để kế toán kiểm tra.',
              afterGain: 'Độ chính xác trường 99,2%',
            },
            {
              context: 'Nhóm chat vận hành nội bộ',
              beforeText:
                'Nhân viên liên tục nhắn hỏi biểu mẫu hoàn ứng công tác phí bản mới nhất nằm ở thư mục nào.',
              beforeCost: 'Ngắt quãng mạch làm việc cả phòng',
              afterSystem: 'Trợ lý SOP nội bộ phản hồi trong 2 giây',
              afterText:
                'Gửi ngay biểu mẫu Hoàn ứng v3.2 kèm trích dẫn Điều 4 Quy chế Tài chính công ty hiện hành.',
              afterGain: 'Luôn kèm nguồn văn bản gốc',
            },
            {
              context: 'Đợt tuyển dụng nhân sự mới',
              beforeText:
                '480 tệp CV đủ định dạng đổ về hòm thư chỉ để lọc ra 12 ứng viên phù hợp mời phỏng vấn vòng đầu.',
              beforeCost: 'Quá tải đọc sàng lọc thủ công',
              afterSystem: 'Luồng chấm hồ sơ theo tiêu chí kỹ thuật',
              afterText:
                'Xếp hạng 15 ứng viên sát yêu cầu nhất kèm bản tóm tắt kinh nghiệm thực tế cho trưởng bộ phận duyệt.',
              afterGain: 'Tiết kiệm ~45 giờ công/tháng',
            },
          ],
        },
        {
          id: 'education',
          regionLabel: 'Mốc Giữa chữ S / Khối giáo dục & đào tạo',
          shortTab: 'Giáo dục & đào tạo',
          title: 'AI giáo dục & đào tạo',
          audience: 'Trung tâm đào tạo, trường tư thục, bộ phận L&D doanh nghiệp',
          summary:
            'Quy trình dạy và học có AI đồng hành được chuẩn hóa bằng tiếng Việt tự nhiên, bám sát khung giáo trình và thang chấm điểm riêng của từng đơn vị.',
          useCases: [
            'Chấm nháp bài tự luận theo biểu điểm (Rubric) của trường, chỉ rõ lỗi diễn đạt để giảng viên duyệt trước khi trả bài',
            'Chuyển đổi giáo trình PDF và slide bài giảng thành ngân hàng bài tập phân hóa theo 3 mức năng lực',
            'Ứng dụng Speech AI luyện phát âm, gỡ băng bài giảng và trợ giảng giải đáp thắc mắc 24/7 theo đúng tài liệu học phần',
          ],
          techTags: [
            'AI Agent & Chatbot',
            'Speech AI',
            'Document AI / OCR',
            'AI Consulting',
          ],
          beforeHeading: 'Giảng viên thức khuya chấm bài, học viên chờ phản hồi lâu',
          afterHeading: 'Phản hồi sát giáo trình tức thì dưới sự kiểm soát của thầy cô',
          rows: [
            {
              context: 'Giảng viên chấm bài cuối tuần (23:15)',
              beforeText:
                'Chồng 120 bài viết tự luận cần nhận xét chi tiết từng lỗi lập luận và ngữ pháp cho kịp buổi học giữa tuần.',
              beforeCost: 'Học viên chờ 3 đến 4 ngày mới nhận bài',
              afterSystem: 'Trợ lý chấm nháp theo Rubric (45 giây/bài)',
              afterText:
                'Chấm nháp theo đúng 4 tiêu chí của trường, gạch chân câu cần sửa và gợi ý nhận xét để thầy cô duyệt gửi.',
              afterGain: 'Giảm 70% thời gian chấm lặp lại',
            },
            {
              context: 'Tổ chuyên môn biên soạn đề ôn tập',
              beforeText:
                'Mỗi khóa mới phải ngồi cắt dán thủ công từng chương PDF để soạn lại đề luyện tập cho 3 nhóm trình độ.',
              beforeCost: 'Tốn khoảng 8 giờ cho mỗi bộ đề',
              afterSystem: 'Tạo học liệu phân hóa từ giáo trình gốc',
              afterText:
                'Sinh tự động 3 bộ bài tập Cơ bản, Vận dụng và Nâng cao bám sát nội dung Bài 5 trong giáo trình chính thức.',
              afterGain: 'Văn phong tiếng Việt chuẩn sư phạm',
            },
            {
              context: 'Học viên tự ôn bài lúc 22:00 tối',
              beforeText:
                'Tin nhắn hỏi cấu trúc ngữ pháp và cách phát âm gửi muộn không có trợ giảng trực giải đáp kịp thời.',
              beforeCost: 'Học viên dễ hụt nhịp tự học tại nhà',
              afterSystem: 'Trợ giảng học phần & Speech AI 24/7',
              afterText:
                'Giải thích ngay quy tắc theo đúng slide lớp học và chấm độ chuẩn phát âm tới từng âm tiết.',
              afterGain: 'Đồng hành tự học suốt 24/7',
            },
          ],
        },
        {
          id: 'commerce',
          regionLabel: 'Mốc Cuối chữ S / Khối thương mại điện tử',
          shortTab: 'Thương mại điện tử',
          title: 'AI thương mại điện tử',
          audience: 'Chủ shop bán lẻ, thương hiệu (Brand), agency livestream',
          summary:
            'Biến mỗi phiên livestream thành chương trình bán hàng có kịch bản giữ chân rõ nhịp, kết hợp tự động cắt video ngắn và trực tin nhắn đồng bộ đa sàn.',
          useCases: [
            'Lên kịch bản livestream gắn trực tiếp với số lượng tồn kho thực, nhắc nhịp tung ưu đãi giữ mắt xem',
            'Tự động dò khoảnh khắc chốt đơn cao điểm từ video live dài để cắt thành chuỗi clip dọc 9:16 kèm phụ đề tiếng Việt',
            'Trợ lý bán hàng trả lời tư vấn size, màu sắc và phí giao hàng tức thời trên Shopee, TikTok Shop và Facebook',
          ],
          techTags: [
            'AI Agent & Chatbot',
            'Computer Vision',
            'Speech AI',
            'Data & Analytics',
          ],
          beforeHeading: 'Phiên live tụt mắt xem, tin nhắn ba sàn dồn ứ buổi tối',
          afterHeading: 'Nhịp live khớp tồn kho thực, chốt đơn đồng bộ trên mọi kênh',
          rows: [
            {
              context: 'Đang phát Livestream giờ cao điểm',
              beforeText:
                'Người dẫn nói lan man 12 phút liền về một mẫu áo đã hết sạch size M trong kho làm mắt xem tụt nhanh.',
              beforeCost: 'Lỡ khung giờ vàng chuyển đổi đơn',
              afterSystem: 'Điều phối kịch bản Live theo tồn kho SKU',
              afterText:
                'Nhắc Host chuyển sang mã Áo khoác Rêu còn 68 chiếc và đếm ngược mở mã giảm giá giữ chân ở phút thứ 15.',
              afterGain: 'Kịch bản bám sát kho hàng thật',
            },
            {
              context: 'Hộp thư Shopee, TikTok Shop và Facebook',
              beforeText:
                '340 tin nhắn đổ dồn lúc 21h hỏi chiều cao cân nặng mặc size gì, còn màu kem không, giao nội thành bao lâu.',
              beforeCost: 'Khách rời đi vì chờ phản hồi lâu',
              afterSystem: 'Trợ lý tư vấn đơn hàng đa sàn',
              afterText:
                'Tư vấn đúng size M theo bảng số đo thật trong 3 giây trên cả 3 kênh; lọc riêng 4 khách hỏi sỉ chuyển cho sale.',
              afterGain: 'Xử lý gọn 82% hội thoại lặp lại',
            },
            {
              context: 'Hậu kỳ sau phiên Live dài 4 tiếng',
              beforeText:
                'Tệp ghi hình nặng 8GB nằm im trong ổ cứng vì đội dựng video không kịp xem lại từ đầu để cắt clip ngắn.',
              beforeCost: 'Bỏ phí nguồn tư liệu bán hàng thật',
              afterSystem: 'Tự động trích xuất clip ngắn 9:16',
              afterText:
                'Tách 10 đoạn giới thiệu sản phẩm sôi động nhất kèm phụ đề tiếng Việt hoàn chỉnh để đăng rải trong tuần.',
              afterGain: '1 phiên live tạo 10 video ngắn',
            },
          ],
        },
      ],
    },
    capabilities: {
      lead: 'Sáu năng lực công nghệ cốt lõi',
      title: 'Tương tác trực tiếp với sáu nền tảng kỹ thuật tại Stensor',
      subtitle:
        'Từ khâu tư vấn chiến lược đến vận hành thực tế, bạn có thể bấm chọn hoặc rê chuột ngay trên từng mô-đun bên dưới để kiểm nghiệm cách hệ thống xử lý dữ liệu.',
      ocrActionLabel: 'Đọc trường',
      ocrLines: [
        {
          raw: 'Đơn vị bán: CÔNG TY CP DƯỢC PHẨM HÀ TÂY | MST: 0500391400',
          field: 'tax_vendor_id',
          val: '"0500391400" (Đã đối chiếu)',
        },
        {
          raw: 'Hợp đồng cung ứng số: 148/2026/HĐKT-ST ký ngày 08/12/2026',
          field: 'contract_code',
          val: '"148/2026/HĐKT-ST"',
        },
        {
          raw: 'Tổng thanh toán (đã gồm thuế GTGT 8%): 126.360.000 VNĐ',
          field: 'amount_payable_vnd',
          val: '126360000',
        },
      ],
      visionStatusLabel: 'Khóa mục tiêu kiểm định',
      speechSamples: [
        {
          quote: '“Cho anh kiểm tra lịch giao đơn hàng mã HN-4092 chiều nay nhé”',
          dialect: 'Phương ngữ Bắc Bộ',
          score: 'Độ chính xác 99,1%',
        },
        {
          quote: '“Dạ em muốn đăng ký lớp luyện phát âm buổi tối cho người đi làm”',
          dialect: 'Phương ngữ Nam Bộ',
          score: 'Độ chính xác 98,8%',
        },
        {
          quote: '“Nhờ hệ thống tổng hợp biên bản cuộc họp giao ban sáng thứ Hai”',
          dialect: 'Phương ngữ Trung Bộ',
          score: 'Độ chính xác 98,5%',
        },
      ],
      agentNodes: [
        {
          stage: 'Bước 1: Phân tích câu hỏi & phân quyền',
          detail: 'Hiểu đúng ý định tiếng Việt tự nhiên và kiểm tra phạm vi truy cập theo phòng ban',
        },
        {
          stage: 'Bước 2: Đối chiếu kho tri thức gốc',
          detail: 'Tra cứu trực tiếp văn bản quy chế, bảng tồn kho SKU hoặc giáo trình đã phê duyệt',
        },
        {
          stage: 'Bước 3: Phản hồi kèm trích dẫn minh bạch',
          detail: 'Trả kết quả có dẫn nguồn trang gốc hoặc tạo bản nháp chờ nhân sự xác nhận',
        },
      ],
      forecastPoints: [
        { month: 'Tháng 9', demand: '1.240 đơn', note: 'Tăng 8% so với tháng trước' },
        { month: 'Tháng 10', demand: '1.580 đơn', note: 'Tăng 27% đầu quý IV' },
        { month: 'Tháng 11', demand: '2.190 đơn', note: 'Tăng 38% mùa lễ hội' },
        { month: 'Tháng 12', demand: '2.860 đơn', note: 'Đỉnh nhu cầu cuối năm (+31%)' },
        { month: 'Tháng 1', demand: '3.120 đơn', note: 'Khuyến nghị bổ sung tồn kho sớm' },
      ],
      consultingPhases: [
        {
          time: 'Tuần 1',
          phase: 'Khảo sát dữ liệu & chọn điểm nghẽn',
          desc: 'Rà soát quy trình hiện tại và chọn đúng một đầu việc hoàn vốn nhanh nhất để làm trước.',
        },
        {
          time: 'Tuần 2 – 3',
          phase: 'Chạy thử nghiệm trên dữ liệu thật',
          desc: 'Triển khai bản Pilot ngay trên chứng từ, học liệu hoặc giỏ hàng thực của đơn vị bạn.',
        },
        {
          time: 'Tuần 4 trở đi',
          phase: 'Chuyển giao & đào tạo đội ngũ nội bộ',
          desc: 'Hướng dẫn nhân sự vận hành chủ động, đo lường chỉ số thực tế và mở rộng sang phòng ban khác.',
        },
      ],
      items: [
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'Trích xuất thông tin từ hóa đơn, hợp đồng và hồ sơ tiếng Việt với độ chính xác cao kể cả trên ảnh chụp nghiêng.',
          domains: 'Ứng dụng trong Vận hành SME và Giáo dục',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Nhận diện hình ảnh, kiểm tra ngoại quan sản phẩm và phân tích luồng video thời gian thực cho nhà máy lẫn bán lẻ.',
          domains: 'Ứng dụng trong Kiểm định và Thương mại điện tử',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Chuyển giọng nói tiếng Việt đa vùng miền thành văn bản, xây dựng tổng đài tự động và phân tích chất lượng cuộc gọi.',
          domains: 'Ứng dụng trong Đào tạo ngôn ngữ và CSKH',
        },
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'Trợ lý thông minh dựa trên LLM kết nối dữ liệu nội bộ để tự động hóa tra cứu nghiệp vụ và chăm sóc khách hàng.',
          domains: 'Triển khai xuyên suốt cả 3 nhánh giải pháp',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Xây dựng nền tảng dữ liệu tập trung, dự báo nhu cầu thị trường và phát hiện sớm sai lệch trong vận hành.',
          domains: 'Ứng dụng cho Ban điều hành và Bán lẻ đa kênh',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'Đánh giá mức độ sẵn sàng dữ liệu, thiết kế lộ trình ứng dụng từng bước và đào tạo đội ngũ nhân sự làm chủ công cụ.',
          domains: 'Đồng hành xuyên suốt vòng đời chuyển đổi',
        },
      ],
    },
    news: {
      lead: 'Góc nhìn & tình huống thực tế',
      title: 'Chia sẻ hằng tuần từ đội ngũ Stensor',
      subtitle:
        'Những bài toán vận hành đời thường và kinh nghiệm đưa AI vào công việc được Stensor đăng tải công khai trên kênh chính thức.',
      fbLink: 'Theo dõi trang Facebook Stensor',
      readPostLabel: 'Xem trên Facebook Stensor',
      items: [
        {
          category: 'Thương mại điện tử',
          title: 'Có chatbot AI rồi, sao nhân viên trực page vẫn bận?',
          summary:
            'Lý do các kịch bản trả lời mẫu tách rời dữ liệu tồn kho thường gây thêm việc, và cách nối trực tiếp vào danh mục sản phẩm thật.',
          format: 'Video ngắn thực tế',
        },
        {
          category: 'Vận hành doanh nghiệp',
          title: 'Cuối tháng nhập 200 hóa đơn hay lọc 500 CV: giao việc nào cho AI trước?',
          summary:
            'Cách chọn đúng tác vụ lặp lại có quy tắc rõ ràng để tự động hóa trước, giúp phòng kế toán và nhân sự nhẹ tải ngay tháng đầu.',
          format: 'Bài phân tích',
        },
        {
          category: 'An toàn thông tin',
          title: 'Cả cuộc họp trực tuyến chỉ có đúng một người là thật?',
          summary:
            'Phân tích tình huống mạo danh lãnh đạo qua video Deepfake và nguyên tắc xác thực nhiều lớp dành cho doanh nghiệp.',
          format: 'Hồ sơ AI số 1',
        },
      ],
    },
    studio: {
      lead: 'Trụ sở làm việc',
      title: 'Gặp gỡ đội ngũ Stensor tại Hà Nội',
      subtitle:
        'Văn phòng nghiên cứu phát triển sản phẩm và tư vấn triển khai của Stensor đặt tại tòa nhà CEO Tower, trung tâm khu vực phía Tây Hà Nội.',
      hqLabel: 'Trụ sở chính tại Hà Nội',
      addressLabel: 'Địa chỉ văn phòng',
      address: STENSOR_CONTACT.addressVi,
      hoursLabel: 'Khung giờ làm việc',
      hoursValue: '09:00 – 17:00 (Thứ Hai đến Thứ Sáu)',
      mapCta: 'Xem vị trí trên Google Maps',
      careersLead: 'Cơ hội nghề nghiệp',
      careersTitle: 'Gia nhập đội ngũ kỹ thuật tại Hà Nội',
      careersSubtitle:
        'Môi trường đề cao cá tính sáng tạo, quyền tự chủ kỹ thuật và giá trị thực tế mang lại cho người dùng cuối.',
      applyBtn: 'Ứng tuyển qua Email',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLM, AI Agent, Hệ thống RAG',
          summary:
            'Thiết kế, phát triển và đưa vào vận hành thực tế các luồng AI Agent, trợ lý tri thức nội bộ và hệ thống xử lý tài liệu.',
        },
        {
          title: 'ML Researcher',
          domain: 'Xử lý ngôn ngữ, Tiếng nói, Thị giác máy tính',
          summary:
            'Nghiên cứu tối ưu độ chính xác và tốc độ suy luận cho các mô hình tiếng Việt đa phương thức trong điều kiện dữ liệu thực.',
        },
        {
          title: 'Data Engineer',
          domain: 'Hạ tầng dữ liệu & Phân tích dự báo',
          summary:
            'Xây dựng đường ống thu thập, làm sạch dữ liệu và kiến trúc lưu trữ phục vụ báo cáo điều hành lẫn mô hình dự báo.',
        },
        {
          title: 'Product Manager',
          domain: 'Doanh nghiệp SME, Giáo dục, Thương mại điện tử',
          summary:
            'Làm việc sát cùng khách hàng để bóc tách điểm nghẽn nghiệp vụ, định hình sản phẩm gọn sắc và đo lường hiệu quả hoàn vốn.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Giao diện ứng dụng & Trải nghiệm tương tác',
          summary:
            'Chế tác giao diện phần mềm trực quan, phản hồi nhanh và mang bản sắc thiết kế riêng của các sản phẩm Stensor.',
        },
      ],
    },
    contact: {
      lead: 'Kết nối dự án',
      title: 'Bắt đầu dự án AI của bạn cùng Stensor',
      subtitle:
        'Điền ngắn gọn đầu việc bạn muốn tháo gỡ hoặc chọn nhanh một kịch bản mẫu bên dưới. Đội ngũ kỹ sư giải pháp sẽ phản hồi trong vòng 24 giờ làm việc.',
      quickChipsLabel: 'Điền nhanh theo bài toán phổ biến:',
      quickChips: [
        {
          label: 'Đọc hóa đơn & tra cứu SOP nội bộ',
          branch: 'operations',
          text: 'Doanh nghiệp mình muốn trao đổi về giải pháp tự động đọc hóa đơn chứng từ tiếng Việt và trợ lý tra cứu quy trình nội bộ.',
        },
        {
          label: 'Trợ giảng tiếng Việt & chấm bài Rubric',
          branch: 'education',
          text: 'Đơn vị đào tạo của mình muốn tìm hiểu hệ thống trợ giảng AI bám sát giáo trình riêng và hỗ trợ chấm bài tự luận theo rubric.',
        },
        {
          label: 'Kịch bản Livestream & trực chat đa sàn',
          branch: 'commerce',
          text: 'Thương hiệu/shop mình muốn tư vấn giải pháp hỗ trợ kịch bản livestream theo tồn kho, cắt clip ngắn và trực tin nhắn đa sàn.',
        },
      ],
      nameLabel: 'Họ và tên',
      namePlaceholder: 'Nguyễn Văn A',
      emailLabel: 'Email công việc',
      emailPlaceholder: 'ban@congty.vn',
      companyLabel: 'Tên doanh nghiệp / Đơn vị',
      companyPlaceholder: 'Công ty, trường học hoặc thương hiệu bán lẻ',
      phoneLabel: 'Số điện thoại',
      phonePlaceholder: '0912 xxx xxx',
      branchLabel: 'Nhánh giải pháp quan tâm',
      generalOption: 'Tư vấn lộ trình ứng dụng AI tổng thể',
      messageLabel: 'Quy trình nào đang làm đội ngũ của bạn tốn nhiều thời gian nhất?',
      messagePlaceholder: 'Mô tả ngắn đầu việc lặp lại hoặc kết quả bạn mong muốn đạt được...',
      submitBtn: 'Tạo bản tóm tắt gửi Stensor',
      validationMsg: 'Vui lòng điền thông tin tại mục này.',
      readyTitle: 'Bản tóm tắt yêu cầu đã sẵn sàng gửi đi',
      readyBody:
        'Bấm nút bên dưới để mở trình gửi thư trực tiếp tới hr@stensor.com.vn hoặc sao chép toàn bộ nội dung để gửi nhanh.',
      openMailBtn: 'Mở Email gửi tới Stensor',
      copyBtn: 'Sao chép nội dung',
      copiedBtn: 'Đã sao chép',
      editBtn: 'Chỉnh sửa lại thông tin',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Về Stensor',
      solutionsCol: 'Ba nhánh giải pháp',
      connectCol: 'Liên hệ trực tiếp',
      copyright: '© 2026 Công ty TNHH Stensor Software. Bảo lưu mọi quyền.',
    },
  },
  en: {
    nav: {
      story: 'About Us',
      solutions: 'Solutions',
      capabilities: 'Technology',
      news: 'Field Notes',
      studio: 'Office & Careers',
      contact: 'Contact',
      themeDarkLabel: 'Switch to dark theme',
      themeLightLabel: 'Switch to light theme',
      langName: 'English',
    },
    hero: {
      lead: 'Applied Artificial Intelligence from Hanoi',
      titleLine1: 'Make AI',
      titleLine2: 'Work for People.',
      subtitle:
        'Stensor builds practical Artificial Intelligence systems wired straight into daily operations, freeing your team from repetitive manual work for decisions that require human judgment.',
      primaryCta: 'Compare 3 branch workflows',
      secondaryCta: 'Discuss your project',
      canvasCaption:
        'Move across the Vietnam S-curve optical strands or click the 3 milestones directly',
      stationsHeading: 'Three core business branches along the S-backbone',
      inspectBranchCta: 'Inspect before and after workflow',
      stations: [
        {
          id: 'operations',
          positionLabel: 'Northern Arc',
          shortLabel: 'Enterprise & SME',
          title: 'AI for business operations',
          brief:
            'Immediate-utility AI tools for CEOs, COOs, and SMEs deployed incrementally with clear ROI tracking.',
        },
        {
          id: 'education',
          positionLabel: 'Central Waist',
          shortLabel: 'Education',
          title: 'AI for education & training',
          brief:
            'Standardized Vietnamese AI-assisted teaching and learning workflows for training centers, private schools, and L&D.',
        },
        {
          id: 'commerce',
          positionLabel: 'Southern Delta',
          shortLabel: 'E-Commerce',
          title: 'AI for e-commerce',
          brief:
            'Turn livestream sessions into high-retention selling shows paired with synced multi-marketplace customer care.',
        },
      ],
    },
    story: {
      lead: 'Our story',
      title: 'Technology with a human heart',
      quote:
        '“AI does not replace people. AI frees people from repetitive routine work.”',
      p1: 'Stensor was founded on the conviction that Artificial Intelligence should be transparent, approachable, and accountable to real operational outcomes. Our S-emblem links tensor circuit nodes along Vietnam’s coastline, framing Hanoi’s golden star inside the northern curve and reaching out to Hoàng Sa and Trường Sa.',
      p2: 'Our engineers and researchers combine Large Language Models (LLMs), Computer Vision, Speech AI, and enterprise data engineering to solve concrete operational bottlenecks end to end.',
      principles: [
        {
          title: 'Step-by-step deployment',
          detail:
            'Keep existing software intact. Start on one high-friction bottleneck and verify measurable gains within 2 to 3 weeks.',
        },
        {
          title: 'Accountable ROI metrics',
          detail:
            'Every rollout is tracked against staff hours recovered, document turnaround speed, and order conversion lift.',
        },
        {
          title: 'Tuned to Vietnamese context',
          detail:
            'Workflows are adapted natively to Vietnamese documents, regional speech accents, syllabi, and your team’s operating habits.',
        },
      ],
    },
    solutions: {
      lead: 'Three core business branches',
      title: 'Drag the split curtain to compare manual work against Stensor AI',
      subtitle:
        'Select any of Stensor’s three focus domains, then slide the vertical divider left and right to inspect how everyday operational bottlenecks change row by row.',
      sliderLabel: 'Comparison split position',
      beforeColLabel: 'Before AI: Fragmented manual workload',
      afterColLabel: 'With Stensor: Human-verified automated flow',
      audienceLabel: 'Primary customers',
      useCasesLabel: 'Production deliverables',
      consultBtn: 'Discuss this branch with us',
      items: [
        {
          id: 'operations',
          regionLabel: 'Northern Arc / Enterprise & SME Operations',
          shortTab: 'Business Operations',
          title: 'AI for business operations',
          audience: 'CEOs, COOs, small and medium business owners (SMEs)',
          summary:
            'Practical AI workflows plugged directly into accounting documents, HR candidate screening, and internal SOP lookup without disrupting your existing software stack.',
          useCases: [
            'Automated field extraction from Vietnamese VAT invoices, contracts, and forms via Document AI / OCR matched against purchase orders',
            'Internal SOP Agents grounded in company policies that answer staff questions with exact page and clause citations',
            'Executive operational dashboards, inventory demand forecasting, and cross-department discrepancy alerts',
          ],
          techTags: [
            'Document AI / OCR',
            'AI Agent & Chatbot',
            'Data & Analytics',
            'AI Consulting',
          ],
          beforeHeading: 'Month-end paperwork backlogs and repetitive policy questions',
          afterHeading: 'Auto-reconciled records staged cleanly for human sign-off',
          rows: [
            {
              context: 'Accounting desk (6:45 PM at month-end)',
              beforeText:
                '214 supplier PDFs and angled smartphone invoice photos waiting to be keyed line by line into accounting software.',
              beforeCost: 'Roughly 2.5 days of manual entry',
              afterSystem: 'Document AI completed in 14 minutes',
              afterText:
                '208/214 invoices auto-matched 100% to POs; 6 discount variances isolated cleanly for an accountant to review.',
              afterGain: '99.2% field extraction accuracy',
            },
            {
              context: 'Internal operations group chat',
              beforeText:
                'Staff repeatedly pinging channels to ask where the latest travel reimbursement form lives on the shared drive.',
              beforeCost: 'Constant context-switching across teams',
              afterSystem: 'Internal SOP Agent reply in 2 seconds',
              afterText:
                'Delivers Travel Reimbursement Form v3.2 immediately with a direct citation to Clause 4 of Finance Policy.',
              afterGain: 'Every answer cites source pages',
            },
            {
              context: 'Specialist hiring intake',
              beforeText:
                '480 differently formatted CV files arriving in email just to shortlist 12 candidates for first-round interviews.',
              beforeCost: 'Days lost to manual resume reading',
              afterSystem: 'Criteria-grounded HR screening flow',
              afterText:
                'Shortlists the 15 closest technical matches with structured evidence summaries for hiring manager review.',
              afterGain: '~45 staff hours saved monthly',
            },
          ],
        },
        {
          id: 'education',
          regionLabel: 'Central Waist / Education & Corporate L&D',
          shortTab: 'Education & Training',
          title: 'AI for education & training',
          audience: 'Training centers, private schools, corporate L&D departments',
          summary:
            'Standardized AI-assisted teaching and learning workflows crafted in natural Vietnamese, aligned strictly with your institution’s syllabus and grading rubrics.',
          useCases: [
            'Rubric-aligned draft essay grading with line-level Vietnamese revision notes staged for instructor approval',
            'Automated conversion of textbook PDFs and lecture slides into 3-tier differentiated practice sets',
            'Speech AI pronunciation coaching, lecture transcription, and 24/7 syllabus-grounded tutoring assistants',
          ],
          techTags: [
            'AI Agent & Chatbot',
            'Speech AI',
            'Document AI / OCR',
            'AI Consulting',
          ],
          beforeHeading: 'Late-night grading stacks and multi-day student feedback delays',
          afterHeading: 'Instant syllabus-faithful guidance under instructor oversight',
          rows: [
            {
              context: 'Weekend essay grading (11:15 PM)',
              beforeText:
                '120 student essays needing detailed structure and phrasing feedback before Wednesday’s follow-up session.',
              beforeCost: '3 to 4 day turnaround lag',
              afterSystem: 'Rubric Grading Copilot (45s per essay)',
              afterText:
                'Scores drafts across your 4 institutional rubric criteria, underlines weak clauses, and stages notes for teacher sign-off.',
              afterGain: '70% less repetitive marking load',
            },
            {
              context: 'Academic curriculum team',
              beforeText:
                'Manually copying and rewriting PDF textbook chapters to prepare practice drills for three learner tiers.',
              beforeCost: '8 hours per new exercise pack',
              afterSystem: 'Syllabus-grounded exercise generator',
              afterText:
                'Produces Foundation, Practice, and Advanced drill sets directly from Unit 5 approved courseware.',
              afterGain: 'Pedagogically natural Vietnamese',
            },
            {
              context: 'Evening self-study at 10:00 PM',
              beforeText:
                'Late-evening student questions on grammar rules and pronunciation sit unanswered until the next class.',
              beforeCost: 'Learners lose study momentum',
              afterSystem: '24/7 Course Tutor & Speech AI',
              afterText:
                'Explains rules strictly from class slides and scores spoken pronunciation down to individual syllables.',
              afterGain: '24/7 guided learner practice',
            },
          ],
        },
        {
          id: 'commerce',
          regionLabel: 'Southern Delta / Retail & Livestream E-Commerce',
          shortTab: 'E-Commerce',
          title: 'AI for e-commerce',
          audience: 'Online retail shops, consumer brands, livestream agencies',
          summary:
            'Turn every livestream into a structured selling show synced with real SKU stock, paired with automated short-clip cutting and multi-marketplace customer responses.',
          useCases: [
            'Inventory-aware livestream scripts, viewer retention hooks, and timed promotional voucher cues',
            'Automated detection of peak conversion moments from long streams cut into captioned 9:16 short videos',
            'Instant sizing, stock, and shipping replies across Shopee, TikTok Shop, and Facebook with wholesale escalation',
          ],
          techTags: [
            'AI Agent & Chatbot',
            'Computer Vision',
            'Speech AI',
            'Data & Analytics',
          ],
          beforeHeading: 'Mid-stream viewer drop-offs and flooded evening shop inboxes',
          afterHeading: 'SKU-synced live show pacing and unified 3-channel order closing',
          rows: [
            {
              context: 'Prime-time livestream broadcast',
              beforeText:
                'Host spends 12 minutes pitching a jacket already sold out in size M while live viewer count drops 40%.',
              beforeCost: 'Missed peak conversion window',
              afterSystem: 'SKU-synced Livestream Show Copilot',
              afterText:
                'Prompts host to pivot to the Olive Windbreaker (68 units ready) and cues a minute-15 retention voucher drop.',
              afterGain: 'Live script synced to real stock',
            },
            {
              context: 'Shopee, TikTok Shop, and Facebook inboxes',
              beforeText:
                '340 messages piling up at 9 PM asking height-weight sizing, color availability, and Hanoi delivery times.',
              beforeCost: 'Shoppers leave before replies arrive',
              afterSystem: 'Omnichannel Sales Assistant',
              afterText:
                'Replies with verified size-M fit in 3 seconds across all 3 channels and routes 4 wholesale inquiries to sales.',
              afterGain: 'Resolves 82% of routine chats',
            },
            {
              context: 'Post-stream 4-hour video recording',
              beforeText:
                'An 8GB raw replay sits unused on disk because editors lack time to scrub four hours for short social clips.',
              beforeCost: 'High-converting footage wasted',
              afterSystem: 'Automated 9:16 Highlight Clipper',
              afterText:
                'Extracts 10 peak product demonstrations into vertical videos with Vietnamese captions ready for weekly scheduling.',
              afterGain: '1 stream yields 10 short videos',
            },
          ],
        },
      ],
    },
    capabilities: {
      lead: 'Six core technologies',
      title: 'Test Stensor’s six production capabilities firsthand',
      subtitle:
        'From roadmap consulting to production deployment, click or move across each module below to inspect how our underlying engines process real inputs.',
      ocrActionLabel: 'Inspect',
      ocrLines: [
        {
          raw: 'Vendor: HA TAY PHARMACEUTICAL JSC | Tax ID: 0500391400',
          field: 'tax_vendor_id',
          val: '"0500391400" (Verified)',
        },
        {
          raw: 'Supply Contract No: 148/2026/HDKT-ST signed 08/12/2026',
          field: 'contract_code',
          val: '"148/2026/HDKT-ST"',
        },
        {
          raw: 'Total Payable (incl. 8% VAT): 126,360,000 VND',
          field: 'amount_payable_vnd',
          val: '126360000',
        },
      ],
      visionStatusLabel: 'Optical target locked',
      speechSamples: [
        {
          quote: '“Check afternoon delivery schedule for order HN-4092 please”',
          dialect: 'Northern Vietnamese accent',
          score: '99.1% word accuracy',
        },
        {
          quote: '“I want to join evening pronunciation classes for working adults”',
          dialect: 'Southern Vietnamese accent',
          score: '98.8% word accuracy',
        },
        {
          quote: '“Please summarize action items from Monday morning’s standup”',
          dialect: 'Central Vietnamese accent',
          score: '98.5% word accuracy',
        },
      ],
      agentNodes: [
        {
          stage: 'Stage 1: Intent parsing & access check',
          detail: 'Interpret natural Vietnamese queries and enforce department-level permissions',
        },
        {
          stage: 'Stage 2: Grounded source retrieval',
          detail: 'Cross-reference internal SOP manuals, live SKU inventory, or approved syllabi',
        },
        {
          stage: 'Stage 3: Cited answer or human sign-off',
          detail: 'Return page-cited responses or stage draft transactions for staff confirmation',
        },
      ],
      forecastPoints: [
        { month: 'Sep', demand: '1,240 orders', note: '+8% month over month' },
        { month: 'Oct', demand: '1,580 orders', note: '+27% early Q4 lift' },
        { month: 'Nov', demand: '2,190 orders', note: '+38% campaign surge' },
        { month: 'Dec', demand: '2,860 orders', note: 'Year-end peak (+31%)' },
        { month: 'Jan', demand: '3,120 orders', note: 'Early restock recommended' },
      ],
      consultingPhases: [
        {
          time: 'Week 1',
          phase: 'Data audit & bottleneck selection',
          desc: 'Review existing workflows and pick one high-friction process with the clearest payback.',
        },
        {
          time: 'Weeks 2 – 3',
          phase: 'Pilot on real operational samples',
          desc: 'Run a working pilot on your actual invoices, courseware, or shop catalog to measure gains.',
        },
        {
          time: 'Week 4 onward',
          phase: 'Handover & internal team training',
          desc: 'Train your staff to run the workflow independently, track ROI, and expand safely.',
        },
      ],
      items: [
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'Extract structured fields from Vietnamese invoices, contracts, and forms accurately even on angled mobile captures.',
          domains: 'Applied in SME Operations and Education',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Visual recognition, surface defect inspection, and real-time video stream analytics for factories and retail.',
          domains: 'Applied in Quality Control and E-Commerce',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Multi-accent Vietnamese speech-to-text, automated contact-center voicebots, and conversation analytics.',
          domains: 'Applied in Language Training and Support',
        },
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'LLM-driven assistants connected to internal knowledge bases to automate operational lookups and customer care.',
          domains: 'Deployed across all 3 business branches',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Unified data pipelines, market demand forecasting, and early anomaly detection across business units.',
          domains: 'Applied in Executive Ops and Omnichannel Retail',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'Data readiness audits, incremental rollout roadmaps, and hands-on training so internal teams own their tools.',
          domains: 'Full-lifecycle implementation partnership',
        },
      ],
    },
    news: {
      lead: 'Field notes & perspectives',
      title: 'Weekly operational breakdowns from Stensor',
      subtitle:
        'Practical case analyses and applied AI lessons published openly by our team on Stensor’s official channel.',
      fbLink: 'Follow Stensor on Facebook',
      readPostLabel: 'View post on Facebook',
      items: [
        {
          category: 'E-Commerce',
          title: 'You installed an AI chatbot, so why is your support team still swamped?',
          summary:
            'Why rigid auto-reply trees disconnected from live SKU stock create extra cleanup work, and how grounded catalog lookup fixes it.',
          format: 'Field video',
        },
        {
          category: 'Business Operations',
          title: '200 monthly invoices or 500 CVs: which task should go to AI first?',
          summary:
            'How to pick rule-clear back-office bottlenecks first so finance and HR teams see measurable relief in month one.',
          format: 'Case breakdown',
        },
        {
          category: 'Security & Trust',
          title: 'What happens when everyone else on a video call is a deepfake?',
          summary:
            'Examining a corporate video-impersonation incident and practical multi-channel verification rules for enterprises.',
          format: 'AI Dossier #1',
        },
      ],
    },
    studio: {
      lead: 'Our workplace',
      title: 'Meet Stensor in Hanoi',
      subtitle:
        'Our product engineering and solution consulting headquarters is located at CEO Tower in western Hanoi.',
      hqLabel: 'Hanoi Headquarters',
      addressLabel: 'Office address',
      address: STENSOR_CONTACT.addressEn,
      hoursLabel: 'Office hours',
      hoursValue: '09:00 – 17:00 (Monday to Friday)',
      mapCta: 'Open location in Google Maps',
      careersLead: 'Open roles',
      careersTitle: 'Join our engineering team in Hanoi',
      careersSubtitle:
        'An open engineering culture that respects personal craft, technical ownership, and measurable real-world utility.',
      applyBtn: 'Apply via Email',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLMs, AI Agents, RAG Pipelines',
          summary:
            'Architect, evaluate, and ship production AI Agents, grounded internal knowledge assistants, and Document AI workflows.',
        },
        {
          title: 'ML Researcher',
          domain: 'NLP, Speech Processing, Computer Vision',
          summary:
            'Advance accuracy and latency across Vietnamese language, multi-accent speech, and visual inspection models.',
        },
        {
          title: 'Data Engineer',
          domain: 'Data Infrastructure & Forecasting',
          summary:
            'Build reliable ingestion pipelines, unified data warehouses, and demand-forecasting datasets for enterprise clients.',
        },
        {
          title: 'Product Manager',
          domain: 'SME Operations, Education, E-Commerce',
          summary:
            'Partner directly with customers to scope high-payback workflows, define crisp product UX, and measure operational ROI.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Product Interfaces & Interactive Web',
          summary:
            'Craft fast, tactile web applications and human-centered AI interfaces with distinctive design precision.',
        },
      ],
    },
    contact: {
      lead: 'Start a conversation',
      title: 'Start your AI project with Stensor',
      subtitle:
        'Share the bottleneck you want to untangle or prefill a common scenario below. Our solution engineers reply within 24 business hours.',
      quickChipsLabel: 'Prefill a common scenario:',
      quickChips: [
        {
          label: 'Vietnamese invoice OCR & SOP assistant',
          branch: 'operations',
          text: 'We would like to discuss automated Vietnamese invoice/contract extraction and an internal SOP lookup assistant.',
        },
        {
          label: 'Syllabus-grounded AI tutor & rubric grading',
          branch: 'education',
          text: 'Our institution wants to explore Vietnamese syllabus-grounded AI tutoring and rubric-based essay grading support.',
        },
        {
          label: 'SKU-synced livestream & multi-shop inbox',
          branch: 'commerce',
          text: 'Our brand/shop wants livestream script pacing synced to inventory, 9:16 highlight clipping, and multi-channel chat.',
        },
      ],
      nameLabel: 'Full name',
      namePlaceholder: 'Nguyen Van A',
      emailLabel: 'Work email',
      emailPlaceholder: 'you@company.vn',
      companyLabel: 'Company / Institution',
      companyPlaceholder: 'Company, school, or retail brand',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+84 912 xxx xxx',
      branchLabel: 'Solution branch of interest',
      generalOption: 'General AI roadmap consulting',
      messageLabel: 'Which daily workflow is taking up most of your team’s time?',
      messagePlaceholder: 'Briefly describe the repetitive bottleneck or target outcome...',
      submitBtn: 'Prepare inquiry for Stensor',
      validationMsg: 'Please complete this required field.',
      readyTitle: 'Your project brief is ready to send',
      readyBody:
        'Click below to launch your email client addressed to hr@stensor.com.vn, or copy the formatted brief.',
      openMailBtn: 'Open Email to Stensor',
      copyBtn: 'Copy brief text',
      copiedBtn: 'Copied to clipboard',
      editBtn: 'Edit inquiry details',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Company',
      solutionsCol: 'Focus Branches',
      connectCol: 'Direct Contact',
      copyright: '© 2026 Stensor Software Co., Ltd. All rights reserved.',
    },
  },
};
