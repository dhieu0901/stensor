export type Lang = 'vi' | 'en';

export type PillarId = 'operations' | 'education' | 'commerce';

export interface BranchPreview {
  id: PillarId;
  tabLabel: string;
  customerGroup: string;
  headline: string;
  scenarioInput: string;
  steps: string[];
  results: { label: string; value: string }[];
}

export interface PillarItem {
  id: PillarId;
  index: string;
  tag: string;
  title: string;
  audience: string;
  summary: string;
  useCases: string[];
  techUsed: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  appliedIn: string;
}

export interface NewsPost {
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
    offices: string;
    careers: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    widgetTitle: string;
    widgetSubtitle: string;
    replayBtn: string;
    runningLabel: string;
    inputLabel: string;
    outputLabel: string;
  };
  storySection: {
    eyebrow: string;
    title: string;
    quote: string;
    paragraph1: string;
    paragraph2: string;
    caption: string;
  };
  pillarsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    audienceLabel: string;
    useCasesLabel: string;
    techUsedLabel: string;
    consultCta: string;
    items: PillarItem[];
  };
  capabilitiesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    appliedLabel: string;
    items: CapabilityItem[];
  };
  newsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fbLinkLabel: string;
    posts: NewsPost[];
  };
  officesSection: {
    eyebrow: string;
    title: string;
    hqLabel: string;
    address: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    emailLabel: string;
    mapCta: string;
  };
  careersSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    applyCta: string;
    roles: CareerRole[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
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
    submitCta: string;
    validationRequired: string;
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
  previews: BranchPreview[];
}

export const STENSOR_CONTACT = {
  companyLegal: 'Công ty TNHH Stensor Software',
  addressVi: 'Tòa nhà CEO Tower, Lô HH2-1, Đường Phạm Hùng, Phường Mễ Trì, Quận Nam Từ Liêm, Hà Nội',
  addressEn: 'CEO Tower, Lot HH2-1, Pham Hung Street, Me Tri, Nam Tu Liem, Hanoi, Vietnam',
  phoneDisplay: '0333 888 605',
  phoneHref: 'tel:0333888605',
  email: 'hr@stensor.com.vn',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596665802633',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=CEO+Tower+Pham+Hung+Me+Tri+Ha+Noi',
};

export const SITE_CONTENT: Record<Lang, SiteDictionary> = {
  vi: {
    nav: {
      story: 'Về chúng tôi',
      solutions: 'Giải pháp',
      capabilities: 'Công nghệ',
      news: 'Tin tức',
      offices: 'Văn phòng',
      careers: 'Tuyển dụng',
      contact: 'Liên hệ',
    },
    hero: {
      eyebrow: 'Stensor AI Company',
      title: 'Make AI Work for People.',
      subtitle:
        'Chúng tôi xây dựng các sản phẩm Trí tuệ nhân tạo giúp doanh nghiệp vận hành thông minh hơn, để con người bớt việc lặp lại và có thêm thời gian cho những việc quan trọng.',
      primaryCta: 'Khám phá 3 nhánh giải pháp',
      secondaryCta: 'Bắt đầu dự án cùng Stensor',
      widgetTitle: 'Ba mảng ứng dụng trọng tâm tại Stensor',
      widgetSubtitle: 'Chọn từng mảng để xem bài toán thực tế chúng tôi triển khai.',
      replayBtn: 'Chạy lại',
      runningLabel: 'Đang xử lý...',
      inputLabel: 'Bài toán đầu vào',
      outputLabel: 'Kết quả vận hành',
    },
    storySection: {
      eyebrow: 'Câu chuyện của chúng tôi',
      title: 'Công nghệ với trái tim con người',
      quote: '“AI không thay thế con người. AI giải phóng con người khỏi công việc lặp đi lặp lại.”',
      paragraph1:
        'Stensor ra đời với mục tiêu làm cho Trí tuệ nhân tạo trở nên dễ tiếp cận, minh bạch và đo được giá trị sử dụng thực tế trong doanh nghiệp Việt Nam.',
      paragraph2:
        'Đội ngũ kỹ sư và nhà nghiên cứu của chúng tôi kết hợp chuyên môn về mô hình ngôn ngữ lớn (LLM), thị giác máy tính (Computer Vision), xử lý tiếng nói và nền tảng dữ liệu để đi cùng khách hàng từ bước tư vấn đến khi hệ thống chạy ổn định hằng ngày.',
      caption: 'Biểu trưng S-TENSOR lấy cảm hứng từ dải đất hình chữ S kết nối bằng các nút mạng dữ liệu.',
    },
    pillarsSection: {
      eyebrow: 'Giải pháp trọng tâm',
      title: 'Ba nhánh giải pháp chính của Stensor',
      subtitle:
        'Ứng dụng các công nghệ AI lõi vào đúng ba lĩnh vực có nhu cầu vận hành thực tế cao và đo lường được hiệu quả ngay.',
      audienceLabel: 'Khách hàng trọng tâm',
      useCasesLabel: 'Ứng dụng triển khai thực tế',
      techUsedLabel: 'Công nghệ tích hợp',
      consultCta: 'Nhận tư vấn cho nhánh này',
      items: [
        {
          id: 'operations',
          index: '01',
          tag: 'Vận hành doanh nghiệp',
          title: 'AI vận hành doanh nghiệp',
          audience: 'CEO, COO, chủ doanh nghiệp vừa và nhỏ (SME)',
          summary:
            'Bộ công cụ AI đưa vào sử dụng ngay trong quy trình nội bộ, triển khai theo từng bước nhỏ và đo được hiệu quả hoàn vốn (ROI) rõ ràng.',
          useCases: [
            'Trợ lý AI Agent & Chatbot kết nối tài liệu nội bộ, hỗ trợ tra cứu quy trình và giải đáp nghiệp vụ',
            'Bóc tách tự động hóa đơn, hợp đồng và hồ sơ tiếng Việt (Document AI / OCR) đẩy vào bảng biểu quản trị',
            'Xây dựng bảng dữ liệu theo dõi vận hành, dự báo nhu cầu và cảnh báo sớm các sai lệch số liệu',
            'Tư vấn đánh giá mức độ sẵn sàng và đào tạo đội ngũ nhân sự sử dụng AI đúng cách trong công việc',
          ],
          techUsed: ['AI Agent & Chatbot', 'Document AI / OCR', 'Data & Analytics', 'AI Consulting'],
        },
        {
          id: 'education',
          index: '02',
          tag: 'Giáo dục & đào tạo',
          title: 'AI giáo dục & đào tạo',
          audience: 'Trung tâm đào tạo, trường tư thục, bộ phận đào tạo nội bộ (L&D)',
          summary:
            'Quy trình dạy và học có AI hỗ trợ được chuẩn hóa bằng tiếng Việt, bám sát khung giáo trình thực tế dành cho người học Việt Nam.',
          useCases: [
            'Trợ giảng ảo hỗ trợ giải đáp bài học 24/7 và gợi ý ôn tập dựa trên giáo trình chuẩn của đơn vị',
            'Số hóa học liệu giấy, đề cương, phiếu bài tập tiếng Việt và hỗ trợ chấm nhận xét sơ bộ cho giáo viên',
            'Ứng dụng Speech AI hỗ trợ luyện phát âm, chuyển bài giảng âm thanh thành văn bản và phân tích tương tác lớp học',
            'Đồng hành cùng nhà trường và phòng L&D chuẩn hóa quy trình biên soạn bài giảng có AI hỗ trợ',
          ],
          techUsed: ['AI Agent & Chatbot', 'Speech AI', 'Document AI / OCR', 'AI Consulting'],
        },
        {
          id: 'commerce',
          index: '03',
          tag: 'Thương mại điện tử',
          title: 'AI thương mại điện tử',
          audience: 'Chủ shop bán lẻ, thương hiệu (Brand), agency livestream',
          summary:
            'Hỗ trợ xây dựng phiên livestream hấp dẫn, tự động hóa chăm sóc khách hàng và quản lý bán hàng đa sàn thông minh.',
          useCases: [
            'Hỗ trợ kịch bản phiên live, phân tích tương tác và trích xuất nội dung nổi bật phục vụ bán hàng',
            'Chatbot & Voicebot chăm sóc khách hàng, tư vấn tồn kho, giá bán và xử lý câu hỏi lặp lại đa kênh',
            'Ứng dụng Computer Vision kiểm tra đóng gói hàng hóa, nhận diện sản phẩm và theo dõi quầy kệ bán lẻ',
            'Phân tích dữ liệu bán hàng đa sàn, dự báo mã hàng bán chạy để chuẩn bị nguồn hàng hợp lý',
          ],
          techUsed: ['AI Agent & Chatbot', 'Computer Vision', 'Speech AI', 'Data & Analytics'],
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: 'Nền tảng kỹ thuật',
      title: 'Sáu năng lực công nghệ lõi đứng sau các giải pháp',
      subtitle:
        'Từ tư vấn lộ trình đến phát triển và đưa vào vận hành thực tế, trọn vòng đời triển khai AI cho doanh nghiệp.',
      appliedLabel: 'Ứng dụng trong',
      items: [
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'Trợ lý ảo dựa trên mô hình ngôn ngữ lớn (LLM), tích hợp dữ liệu nội bộ để tự động hóa quy trình làm việc và chăm sóc khách hàng.',
          appliedIn: 'Vận hành doanh nghiệp · Giáo dục · Thương mại điện tử',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Nhận diện hình ảnh, kiểm tra chất lượng sản phẩm, đối soát đóng gói và phân tích video thời gian thực cho nhà máy và bán lẻ.',
          appliedIn: 'Vận hành doanh nghiệp · Thương mại điện tử',
        },
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'Trích xuất thông tin có cấu trúc với độ chính xác cao từ hóa đơn, chứng từ, hợp đồng và tài liệu tiếng Việt.',
          appliedIn: 'Vận hành doanh nghiệp · Giáo dục',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Thiết kế nền tảng dữ liệu tập trung, mô hình dự báo nhu cầu thị trường và phát hiện sớm bất thường trong vận hành.',
          appliedIn: 'Vận hành doanh nghiệp · Thương mại điện tử',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Chuyển đổi giọng nói thành văn bản tiếng Việt, xây dựng voicebot tổng đài tự động và phân tích chất lượng cuộc gọi.',
          appliedIn: 'Giáo dục · Thương mại điện tử',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'Đánh giá mức độ sẵn sàng về dữ liệu và quy trình, xây dựng lộ trình chuyển đổi từng bước và đào tạo đội ngũ nội bộ.',
          appliedIn: 'Vận hành doanh nghiệp · Giáo dục · Thương mại điện tử',
        },
      ],
    },
    newsSection: {
      eyebrow: 'Tin tức & chia sẻ',
      title: 'Bài toán thực tế trên kênh Stensor',
      subtitle:
        'Các tình huống vận hành hằng ngày và góc nhìn ứng dụng AI thực tiễn được đội ngũ Stensor cập nhật trên trang Facebook chính thức.',
      fbLinkLabel: 'Xem tất cả trên Facebook Stensor',
      posts: [
        {
          category: 'Thương mại điện tử & CSKH',
          title: 'Có chatbot AI rồi, sao nhân viên vẫn bận?',
          summary:
            'Góc nhìn về việc tích hợp trợ lý AI với dữ liệu sản phẩm và quy trình xử lý đơn thực tế thay vì chỉ cài kịch bản trả lời tự động rời rạc.',
          format: 'Video ngắn',
        },
        {
          category: 'Vận hành doanh nghiệp',
          title: 'Cuối tháng nhập 200 hóa đơn hay lọc 500 hồ sơ tuyển dụng: giao khâu nào cho AI?',
          summary:
            'Cách bóc tách những tác vụ văn phòng lặp lại hằng ngày ở phòng kế toán, nhân sự và bán hàng bằng Document AI và Agent.',
          format: 'Bài thảo luận',
        },
        {
          category: 'Hồ sơ AI · Số 01',
          title: 'Cả cuộc họp trực tuyến chỉ có đúng 1 người thật?',
          summary:
            'Phân tích tình huống mạo danh bằng Deepfake trong môi trường công sở và lưu ý xác thực an toàn thông tin cho doanh nghiệp.',
          format: 'Reels 2 phút',
        },
      ],
    },
    officesSection: {
      eyebrow: 'Văn phòng',
      title: 'Tìm chúng tôi tại Hà Nội',
      hqLabel: 'Trụ sở chính',
      address: STENSOR_CONTACT.addressVi,
      hoursLabel: 'Giờ làm việc',
      hoursValue: '09:00 – 17:00 (Thứ Hai – Thứ Sáu)',
      phoneLabel: 'Điện thoại',
      emailLabel: 'Email',
      mapCta: 'Xem bản đồ Google Maps',
    },
    careersSection: {
      eyebrow: 'Tuyển dụng',
      title: 'Cùng xây dựng sản phẩm AI thực tế',
      subtitle:
        'Stensor chào đón các kỹ sư và nhà phát triển sản phẩm yêu thích việc đưa công nghệ giải quyết bài toán thật của người dùng.',
      applyCta: 'Gửi CV ứng tuyển',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLM · Agent · RAG',
          summary: 'Phát triển và triển khai các hệ thống AI Agent, Chatbot, OCR và dịch vụ suy luận mô hình vào sản phẩm thực tế.',
        },
        {
          title: 'ML Researcher',
          domain: 'NLP · Speech · Vision',
          summary: 'Nghiên cứu cải thiện độ chính xác mô hình xử lý ngôn ngữ, giọng nói và thị giác máy tính cho dữ liệu tiếng Việt.',
        },
        {
          title: 'Data Engineer',
          domain: 'Data Platform · Analytics',
          summary: 'Thiết kế luồng thu thập, làm sạch dữ liệu và hạ tầng phân tích phục vụ báo cáo dự báo cho khách hàng doanh nghiệp.',
        },
        {
          title: 'Product Manager',
          domain: 'B2B · Education · Commerce',
          summary: 'Làm việc cùng khách hàng để định hình tính năng, đo lường hiệu quả sử dụng và điều phối lộ trình sản phẩm.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Web · Interactive UI',
          summary: 'Xây dựng giao diện ứng dụng web rõ ràng, tốc độ phản hồi nhanh và dễ thao tác cho người dùng cuối.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Liên hệ',
      title: 'Bắt đầu dự án AI của bạn',
      subtitle: 'Để lại thông tin bài toán của đơn vị bạn, đội ngũ Stensor sẽ phản hồi trong vòng 24 giờ.',
      nameLabel: 'Họ và tên',
      namePlaceholder: 'Nguyễn Văn A',
      emailLabel: 'Email',
      emailPlaceholder: 'ban@congty.vn',
      companyLabel: 'Công ty / Đơn vị',
      companyPlaceholder: 'Tên doanh nghiệp, trường học hoặc cửa hàng',
      phoneLabel: 'Số điện thoại',
      phonePlaceholder: '0912 xxx xxx',
      branchLabel: 'Nhánh giải pháp quan tâm',
      generalOption: 'Tư vấn chung / Khác',
      messageLabel: 'Bạn cần giải quyết bài toán gì?',
      messagePlaceholder: 'Mô tả ngắn quy trình hoặc đầu việc bạn muốn trao đổi...',
      submitCta: 'Gửi yêu cầu',
      validationRequired: 'Vui lòng điền thông tin mục này.',
      readyTitle: 'Thông tin yêu cầu đã sẵn sàng gửi',
      readyBody:
        'Bấm nút bên dưới để mở ứng dụng Email gửi trực tiếp tới bộ phận tiếp nhận của Stensor hoặc sao chép nội dung để gửi nhanh.',
      openMailBtn: 'Gửi Email tới Stensor',
      copyBtn: 'Sao chép nội dung',
      copiedBtn: 'Đã sao chép',
      editBtn: 'Chỉnh sửa lại',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Công ty',
      solutionsCol: 'Giải pháp',
      connectCol: 'Kết nối',
      copyright: '© 2026 Stensor AI. All rights reserved.',
    },
    previews: [
      {
        id: 'operations',
        tabLabel: 'Vận hành',
        customerGroup: 'Dành cho CEO, COO, doanh nghiệp vừa và nhỏ',
        headline: 'Tự động bóc tách chứng từ & tra cứu quy trình nội bộ',
        scenarioInput: 'Hóa đơn, hợp đồng tiếng Việt dạng PDF/ảnh chụp và bộ quy chế vận hành của công ty.',
        steps: [
          'Document AI đọc trường thông tin hóa đơn, đối chiếu bảng kê và đánh dấu dòng lệch số liệu',
          'AI Agent kết nối kho tài liệu nội bộ để trả lời quy trình kèm trích dẫn văn bản gốc',
          'Tổng hợp báo cáo vận hành định kỳ trên bảng điều khiển cho cấp quản lý',
        ],
        results: [
          { label: 'Triển khai', value: 'Từng bước nhỏ' },
          { label: 'Đo lường', value: 'Rõ chỉ số ROI' },
          { label: 'Tích hợp', value: 'Dùng ngay thực tế' },
        ],
      },
      {
        id: 'education',
        tabLabel: 'Giáo dục',
        customerGroup: 'Dành cho trung tâm, trường tư, bộ phận L&D',
        headline: 'Chuẩn hóa quy trình dạy và học có AI bằng tiếng Việt',
        scenarioInput: 'Giáo trình, ngân hàng đề, bài nộp học viên và khung tiêu chí đánh giá của đơn vị đào tạo.',
        steps: [
          'Hỗ trợ giáo viên chuyển đổi tài liệu giảng dạy thành bộ câu hỏi ôn tập theo cấp độ',
          'Trợ giảng AI phản hồi câu hỏi bài học và gợi ý sửa lỗi sơ bộ bằng tiếng Việt tự nhiên',
          'Tổng hợp các phần kiến thức học viên hay nhầm để giảng viên giải đáp trên lớp',
        ],
        results: [
          { label: 'Ngôn ngữ', value: 'Chuẩn tiếng Việt' },
          { label: 'Quy trình', value: 'Bám sát giáo trình' },
          { label: 'Hỗ trợ học viên', value: 'Liên tục 24/7' },
        ],
      },
      {
        id: 'commerce',
        tabLabel: 'Thương mại điện tử',
        customerGroup: 'Dành cho chủ shop, thương hiệu, agency livestream',
        headline: 'Nâng hiệu quả phiên live & vận hành bán hàng đa sàn',
        scenarioInput: 'Danh mục mã hàng phiên live, luồng tin nhắn khách hỏi hàng và dữ liệu đơn hàng đa kênh.',
        steps: [
          'Gợi ý cấu trúc kịch bản phiên livestream, điểm nhấn sản phẩm và nhịp tương tác giữ chân người xem',
          'Chatbot & Voicebot trả lời thông tin tồn kho, size, giá bán đồng bộ trên nhiều sàn',
          'Phân tích số liệu sau phiên bán để dự báo nhu cầu nhập hàng cho đợt tiếp theo',
        ],
        results: [
          { label: 'Phiên livestream', value: 'Kịch bản cuốn hút' },
          { label: 'Chăm sóc khách', value: 'Đồng bộ đa sàn' },
          { label: 'Dữ liệu tồn kho', value: 'Cập nhật tức thời' },
        ],
      },
    ],
  },
  en: {
    nav: {
      story: 'About us',
      solutions: 'Solutions',
      capabilities: 'Technology',
      news: 'News',
      offices: 'Office',
      careers: 'Careers',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Stensor AI Company',
      title: 'Make AI Work for People.',
      subtitle:
        'We build Artificial Intelligence products that help businesses operate smarter and give people back time for the work that matters.',
      primaryCta: 'Explore our 3 solution branches',
      secondaryCta: 'Start your AI project',
      widgetTitle: 'Three core focus areas at Stensor',
      widgetSubtitle: 'Select an area to preview how our tools apply in daily work.',
      replayBtn: 'Replay',
      runningLabel: 'Running...',
      inputLabel: 'Operational input',
      outputLabel: 'Operational outcome',
    },
    storySection: {
      eyebrow: 'Our story',
      title: 'Technology with a human heart',
      quote: '“AI does not replace people. AI frees people from repetitive routine tasks.”',
      paragraph1:
        'Stensor was founded on the belief that Artificial Intelligence should be accessible, transparent, and grounded in measurable day-to-day value for businesses.',
      paragraph2:
        'Our engineers and researchers combine hands-on work in Large Language Models (LLMs), Computer Vision, Speech processing, and enterprise data systems to guide clients from initial strategy to production deployment.',
      caption: 'The S-TENSOR mark draws from Vietnam’s S-shaped coastline linked by connected data nodes.',
    },
    pillarsSection: {
      eyebrow: 'Core solutions',
      title: 'Three business branches at Stensor',
      subtitle:
        'Applying our core AI engineering capabilities to three high-impact operational domains.',
      audienceLabel: 'Target customers',
      useCasesLabel: 'Practical applications',
      techUsedLabel: 'Integrated capabilities',
      consultCta: 'Inquire about this branch',
      items: [
        {
          id: 'operations',
          index: '01',
          tag: 'Business operations',
          title: 'AI for business operations',
          audience: 'CEOs, COOs, small and medium business owners (SMEs)',
          summary:
            'Ready-to-use AI workflows rolled out in small, manageable steps with clear return-on-investment (ROI) tracking.',
          useCases: [
            'Internal AI Agents & Chatbots connected to company documents for quick policy lookups and support',
            'Automated extraction of Vietnamese invoices, contracts, and forms via Document AI / OCR',
            'Operational dashboards, demand forecasting, and early anomaly detection on company data',
            'Readiness assessments, practical adoption roadmaps, and hands-on staff training',
          ],
          techUsed: ['AI Agent & Chatbot', 'Document AI / OCR', 'Data & Analytics', 'AI Consulting'],
        },
        {
          id: 'education',
          index: '02',
          tag: 'Education & training',
          title: 'AI for education & training',
          audience: 'Training centers, private schools, corporate L&D teams',
          summary:
            'Standardized AI-assisted teaching and learning workflows built specifically in natural Vietnamese for local learners.',
          useCases: [
            '24/7 virtual teaching assistants grounded in your institution’s approved syllabus',
            'Digitizing printed Vietnamese courseware and assisting teachers with preliminary assignment feedback',
            'Speech AI tools for pronunciation practice, lecture transcription, and classroom analytics',
            'Consulting and staff workshops to standardize AI-assisted lesson planning safely',
          ],
          techUsed: ['AI Agent & Chatbot', 'Speech AI', 'Document AI / OCR', 'AI Consulting'],
        },
        {
          id: 'commerce',
          index: '03',
          tag: 'E-commerce',
          title: 'AI for e-commerce & livestreaming',
          audience: 'Online shops, retail brands, livestream agencies',
          summary:
            'Turn every livestream session into an engaging selling show while running multi-marketplace store operations efficiently.',
          useCases: [
            'Livestream script planning, viewer engagement prompts, and highlight extraction',
            'Omnichannel AI Chatbots & Voicebots answering stock, pricing, and order inquiries',
            'Computer Vision for packing verification, SKU recognition, and retail floor analytics',
            'Cross-marketplace sales analytics and inventory demand forecasting',
          ],
          techUsed: ['AI Agent & Chatbot', 'Computer Vision', 'Speech AI', 'Data & Analytics'],
        },
      ],
    },
    capabilitiesSection: {
      eyebrow: 'Core technology',
      title: 'Six technical capabilities powering our solutions',
      subtitle:
        'From strategy consulting to production deployment across the full enterprise AI lifecycle.',
      appliedLabel: 'Applied across',
      items: [
        {
          id: 'agent',
          title: 'AI Agent & Chatbot',
          description:
            'LLM-based virtual assistants connected to internal data to automate operational tasks and customer support.',
          appliedIn: 'Business Operations · Education · E-Commerce',
        },
        {
          id: 'vision',
          title: 'Computer Vision',
          description:
            'Real-time recognition, quality inspection, and video analytics for manufacturing, fulfillment, and retail.',
          appliedIn: 'Business Operations · E-Commerce',
        },
        {
          id: 'ocr',
          title: 'Document AI / OCR',
          description:
            'High-accuracy structured extraction from Vietnamese invoices, contracts, and administrative records.',
          appliedIn: 'Business Operations · Education',
        },
        {
          id: 'data',
          title: 'Data & Analytics',
          description:
            'Data platform engineering, demand forecasting, and operational anomaly detection.',
          appliedIn: 'Business Operations · E-Commerce',
        },
        {
          id: 'speech',
          title: 'Speech AI',
          description:
            'Vietnamese speech-to-text transcription, automated call-center voicebots, and conversation analytics.',
          appliedIn: 'Education · E-Commerce',
        },
        {
          id: 'consulting',
          title: 'AI Consulting',
          description:
            'AI readiness assessments, step-by-step transformation roadmaps, and practical team training.',
          appliedIn: 'Business Operations · Education · E-Commerce',
        },
      ],
    },
    newsSection: {
      eyebrow: 'News & updates',
      title: 'Recent stories from Stensor',
      subtitle:
        'Practical operational breakdowns and AI awareness updates shared on our official Facebook channel.',
      fbLinkLabel: 'Follow Stensor on Facebook',
      posts: [
        {
          category: 'E-Commerce & Support',
          title: 'You deployed an AI chatbot, so why is the team still overloaded?',
          summary:
            'Why connecting assistants to real catalog data and order workflows matters more than scripted auto-replies.',
          format: 'Short video',
        },
        {
          category: 'Business Operations',
          title: '200 monthly invoices or 500 CVs: which routine tasks should go to AI first?',
          summary:
            'Breaking down repetitive accounting, HR, and sales tasks using Document AI and internal Agents.',
          format: 'Community poll',
        },
        {
          category: 'AI Dossier · #01',
          title: 'When everyone else on a video conference call is a deepfake',
          summary:
            'Reconstructing a real corporate video-call fraud case and verification habits for business teams.',
          format: '2-min Reel',
        },
      ],
    },
    officesSection: {
      eyebrow: 'Office',
      title: 'Find us in Hanoi',
      hqLabel: 'Headquarters',
      address: STENSOR_CONTACT.addressEn,
      hoursLabel: 'Working hours',
      hoursValue: '09:00 – 17:00 (Monday – Friday)',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      mapCta: 'Open in Google Maps',
    },
    careersSection: {
      eyebrow: 'Careers',
      title: 'Build the future of applied AI with us',
      subtitle:
        'We are looking for engineers, researchers, and product builders excited about solving real business problems.',
      applyCta: 'Send application',
      roles: [
        {
          title: 'AI Engineer',
          domain: 'LLM · Agent · RAG',
          summary: 'Build and deploy production AI Agents, Chatbots, and Document AI pipelines for enterprise clients.',
        },
        {
          title: 'ML Researcher',
          domain: 'NLP · Speech · Vision',
          summary: 'Advance model accuracy across Vietnamese language, speech transcription, and computer vision tasks.',
        },
        {
          title: 'Data Engineer',
          domain: 'Data Platform · Analytics',
          summary: 'Architect reliable data pipelines, storage platforms, and forecasting analytics systems.',
        },
        {
          title: 'Product Manager',
          domain: 'B2B · Education · Commerce',
          summary: 'Work closely with customers to scope high-ROI workflows and guide product execution.',
        },
        {
          title: 'Frontend Developer',
          domain: 'Web · Interactive UI',
          summary: 'Craft fast, accessible web interfaces and operational dashboards for end users.',
        },
      ],
    },
    contactSection: {
      eyebrow: 'Contact',
      title: 'Start your AI project',
      subtitle: 'Leave your details below and our team will get back to you within 24 hours.',
      nameLabel: 'Full name',
      namePlaceholder: 'Nguyen Van A',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.vn',
      companyLabel: 'Company / Organization',
      companyPlaceholder: 'Business, school, or store name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+84 912 xxx xxx',
      branchLabel: 'Solution branch of interest',
      generalOption: 'General AI Consulting / Other',
      messageLabel: 'What problem are you looking to solve?',
      messagePlaceholder: 'Briefly describe the workflow or challenge you want to discuss...',
      submitCta: 'Send inquiry',
      validationRequired: 'Please complete this field.',
      readyTitle: 'Your project inquiry is ready to send',
      readyBody:
        'Click below to send directly through your email client to Stensor, or copy the summary text.',
      openMailBtn: 'Send Email to Stensor',
      copyBtn: 'Copy summary',
      copiedBtn: 'Copied',
      editBtn: 'Edit information',
    },
    footer: {
      motto: 'Make AI Work for People.',
      companyCol: 'Company',
      solutionsCol: 'Solutions',
      connectCol: 'Connect',
      copyright: '© 2026 Stensor AI. All rights reserved.',
    },
    previews: [
      {
        id: 'operations',
        tabLabel: 'Business Ops',
        customerGroup: 'For CEOs, COOs, and SME owners',
        headline: 'Automate document processing & internal SOP lookups',
        scenarioInput: 'Vietnamese PDF/photo invoices, contracts, and internal operating procedures.',
        steps: [
          'Document AI extracts invoice fields, checks purchase records, and flags mismatches',
          'Internal AI Agent answers process questions with direct source citations',
          'Data dashboard summarizes key operational metrics for leadership',
        ],
        results: [
          { label: 'Rollout', value: 'Small clear steps' },
          { label: 'Tracking', value: 'Measurable ROI' },
          { label: 'Adoption', value: 'Ready for daily use' },
        ],
      },
      {
        id: 'education',
        tabLabel: 'Education',
        customerGroup: 'For training centers, private schools, and L&D',
        headline: 'Standardized AI-assisted teaching & learning in Vietnamese',
        scenarioInput: 'Course syllabi, exercise banks, learner submissions, and grading criteria.',
        steps: [
          'Assist instructors in turning lecture materials into leveled practice exercises',
          'Virtual teaching assistant answers student questions in natural Vietnamese',
          'Highlight common learner mistakes for targeted classroom review',
        ],
        results: [
          { label: 'Language', value: 'Vietnamese-first' },
          { label: 'Workflow', value: 'Syllabus-aligned' },
          { label: 'Learner support', value: 'Available 24/7' },
        ],
      },
      {
        id: 'commerce',
        tabLabel: 'E-Commerce',
        customerGroup: 'For shops, retail brands, and livestream agencies',
        headline: 'Engaging livestreams & smart multi-marketplace operations',
        scenarioInput: 'Featured stream SKUs, customer inbox inquiries, and multi-channel order data.',
        steps: [
          'Structure livestream scripts, product highlights, and viewer retention cues',
          'Chatbots & Voicebots handle stock, sizing, and pricing questions across channels',
          'Analyze sales trends to forecast inventory demand accurately',
        ],
        results: [
          { label: 'Livestreams', value: 'Structured shows' },
          { label: 'Customer care', value: 'Multi-marketplace' },
          { label: 'Inventory', value: 'Real-time sync' },
        ],
      },
    ],
  },
};
