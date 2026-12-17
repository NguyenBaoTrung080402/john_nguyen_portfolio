export const CREATOR_PROFILE = {
  name: "Nguyễn Bảo Trung",
  email: "trungnguyenbao080402@gmail.com",
  phone: "+84913562870",
  phoneLabel: "0913 562 870",
  cv: "/documents/nguyen-bao-trung-cv.pdf",
  location: "Đà Nẵng, Việt Nam",
};

export const CREATOR_FILTERS = ["Tất cả", "Video & Kịch bản", "Social content"];

export const CREATOR_PROJECTS: ICreatorProject[] = [
  {
    id: "social-launch",
    category: "Social content",
    format: "CHẶNG 01 · NHẬN BRIEF",
    title: "Mọi nội dung bắt đầu bằng một câu hỏi.",
    cover: "01",
    detail: "Hiểu người xem · Hiểu mục tiêu · Hiểu điều cần nói",
    tags: ["Brief", "Research", "Audience insight"],
    brief: "Trước khi viết, mình cần biết nội dung này đang giải quyết câu hỏi nào và người xem cần nhận được điều gì sau vài giây đầu tiên.",
    approach: "Mình đọc brief, tìm thông tin nền, xác định người xem và gom lại thành một ý chính. Khi mục tiêu đã rõ, nội dung sẽ có lý do để xuất hiện và không bị lan man.",
    deliverables: "Một hướng nội dung rõ ràng, key message và những góc khai thác có thể phát triển thành series.",
  },
  {
    id: "quipvvio-content",
    category: "Video & Kịch bản",
    format: "CHẶNG 02 · TÌM GÓC KỂ",
    title: "Một thông tin chỉ đáng nhớ khi có cách kể.",
    cover: "02",
    detail: "Hook · Kịch bản · Nhịp kể · Hình ảnh",
    tags: ["Hook 3 giây", "Story structure", "Visual direction"],
    brief: "Từ key message, mình tìm một góc kể đủ gần gũi để người xem hiểu nhanh và đủ khác biệt để họ muốn xem tiếp.",
    approach: "Mình thử nhiều hook, sắp xếp thông tin thành mở đầu, diễn biến và điểm chốt. Lời thoại, hình ảnh và nhịp cắt được viết cùng nhau để câu chuyện không bị rời rạc.",
    deliverables: "Kịch bản video dọc, voice-over, shot list và hướng dẫn cho phần chữ, nhạc, hiệu ứng.",
  },
  {
    id: "ai-content-workflow",
    category: "Social content",
    format: "CHẶNG 03 · ĐƯA VÀO HỆ THỐNG",
    title: "Làm nhanh hơn mà vẫn giữ đúng giọng.",
    cover: "03",
    detail: "Repurpose · AI workflow · Đo lường",
    tags: ["Prompt system", "Content variants", "Optimization"],
    brief: "Một nội dung tốt cần được triển khai đều và học hỏi sau mỗi lần đăng, thay vì chỉ tạo ra một lần rồi kết thúc.",
    approach: "Mình dùng AI cho phần biến thể và việc lặp lại, sau đó biên tập lại theo giọng thương hiệu. Các phiên bản được điều chỉnh theo từng kênh và theo phản hồi từ người xem.",
    deliverables: "Bộ caption, biến thể hook, checklist xuất bản và những ghi chú tối ưu cho nội dung tiếp theo.",
  },
];

export const CREATOR_CAPABILITIES = [
  { title: "Tìm góc kể đúng người xem", text: "Đọc brief, tìm insight và chọn một điểm xuất phát đủ gần gũi để người xem muốn nghe tiếp.", tools: "Customer insight / Research" },
  { title: "Viết để người xem ở lại", text: "Hook 3 giây, lời dẫn gần gũi, nhịp kể hóm hỉnh. Điều chỉnh bài viết cho Facebook, Reels và TikTok.", tools: "Copywriting / Scripting" },
  { title: "Tự quay, tự dựng", text: "Quay dọc bằng điện thoại, dẫn trước camera, cắt nhịp, thêm chữ và cân âm thanh trên CapCut.", tools: "CapCut / Canva / 9:16" },
  { title: "Có thêm một lợi thế: công nghệ", text: "Dùng ChatGPT, Claude hỗ trợ biến thể nội dung và phụ đề; dùng Remotion, FFmpeg khi cần.", tools: "AI workflow / Automation" },
];

export const CREATOR_PROCESS = [
  { title: "Hiểu sản phẩm", text: "Khảo sát, tìm điểm khác biệt và câu hỏi người xem quan tâm." },
  { title: "Chốt câu chuyện", text: "Viết hook, lời dẫn và chia cảnh trước buổi quay." },
  { title: "Quay & dựng", text: "Quay thực tế, dựng nhịp, phụ đề, nhạc và giọng nói." },
  { title: "Đưa lên từng kênh", text: "Điều chỉnh tiêu đề, caption và cách mở đầu cho từng nền tảng." },
];
