/* Lộ trình "Học từng bước": 7 bậc từ dễ đến khó, mỗi bước 10–20 phút gồm ① học ý chính ② kiểm tra nhanh ③ thực hành.
   Kiểm tra nhanh: {q, o:[đáp án đúng đặt đầu tiên, ...], why}; {auto:"deck-id", n} = tự tạo câu hỏi nghĩa từ chặng học thuộc. */
window.STEPS = { levels: [
 { id: "L1", icon: "🌱", title: "Bậc 1 – Từ vựng nền tảng", desc: "Tính từ dùng được ở mọi phần thi. Học xong bậc này chị có thể nói và viết câu S + be + adj kèm lý do.", steps: [
  { id: "s1-1", t: "Tính từ thông dụng – nhóm 1–3 (đánh giá, đồ ăn, đi lại)", m: 15, sk: "core",
    keys: ["Mẫu câu nền: S + be + adj → The food is cheap and fresh.", "Thêm lý do bằng because → I like it because it is relaxing.", "Ghép 2–3 tính từ bằng dấu phẩy và and → fast, safe, and comfortable."],
    learn: [["📘 Bài học: Tính từ thông dụng (nhóm 1–3)", "#/core/lesson/gv-adj-common"]],
    check: [{ auto: "x-adj-a", n: 4 }],
    use: [["🧠 Chơi 4 trò chặng 40", "#/memo/deck/x-adj-a"]] },
  { id: "s1-2", t: "Tính từ thông dụng – nhóm 4–5 (nơi chốn, thành phố, con người)", m: 15, sk: "core",
    keys: ["Cặp trái nghĩa hay dùng khi so sánh: quiet ↔ noisy, peaceful ↔ crowded, cheap ↔ expensive.", "Nói về thành phố: Big cities are exciting and modern but crowded and noisy.", "Nói về con người: friendly, kind, kind-hearted."],
    learn: [["📘 Bài học: Tính từ thông dụng (nhóm 4–5)", "#/core/lesson/gv-adj-common"]],
    check: [{ auto: "x-adj-b", n: 3 }, { q: "Chọn cặp tính từ đối lập để so sánh hai nơi:", o: ["quiet – noisy", "quiet – peaceful", "cheap – fresh"], why: "quiet (yên tĩnh) trái nghĩa với noisy (ồn ào); quiet và peaceful gần nghĩa nhau." }],
    use: [["🧠 Chơi 4 trò chặng 41", "#/memo/deck/x-adj-b"]] },
  { id: "s1-3", t: "Tính từ miêu tả người & tính từ đánh giá (ôn lại)", m: 15, sk: "core",
    keys: ["Miêu tả người: honest, reliable, humorous, hospitable.", "Đánh giá để nêu lý do: useful, convenient, healthy.", "Ôn bằng chặng 1 và 3 trong mục Học thuộc."],
    learn: [["📘 Buổi 1 – Tính từ & cấu trúc S + be + adj", "#/core/lesson/gv-adj"]],
    check: [{ auto: "w-adj1", n: 4 }],
    use: [["🧠 Chặng 1: tính từ miêu tả người & nơi chốn", "#/memo/deck/w-adj1"], ["🧠 Chặng 3: tính từ đánh giá", "#/memo/deck/w-adj2"]] }
 ]},
 { id: "L2", icon: "🙋", title: "Bậc 2 – Speaking Part 1: câu ngắn về bản thân", desc: "3 câu × 30 giây. Trả lời 3–5 câu theo khung Mở đầu → Phát triển ý → Thêm thông tin.", steps: [
  { id: "s2-1", t: "Khung 3 bước trả lời Part 1", m: 15, sk: "speaking",
    keys: ["Mở đầu: I really enjoy + V-ing / My favourite + N + is…", "Phát triển ý: because it helps me + V / It also allows me to + V.", "Thêm thông tin: I usually do it + thời gian, with + người."],
    learn: [["📘 Bài học: Khung trả lời Part 1", "#/speaking/lesson/sp-frame-p1"]],
    check: [
      { q: "Speaking Part 1 có mấy câu và mỗi câu nói trong bao lâu?", o: ["3 câu, mỗi câu 30 giây", "3 câu, mỗi câu 45 giây", "1 câu, 2 phút"], why: "Part 1: 3 câu hỏi về bản thân, mỗi câu 30 giây." },
      { q: "Câu nào thuộc bước “Phát triển ý”?", o: ["It also allows me to meet new friends.", "My favourite sport is badminton.", "I usually play it at the weekend."], why: "“It also allows me to + V” thêm lý do; câu 2 là mở đầu, câu 3 là thêm thông tin." },
      { q: "Chọn câu đúng ngữ pháp:", o: ["I am really interested in cooking.", "I am really interested to cooking.", "I really interest in cooking."], why: "be interested in + N/V-ing." }],
    use: [["🧠 Chặng 42: mẫu câu Part 1", "#/memo/deck/x-frame-p1"]] },
  { id: "s2-2", t: "Bài mẫu bộ đề key Part 1 #21–24", m: 15, sk: "speaking",
    keys: ["Câu đầu trả lời thẳng câu hỏi.", "Hai đến ba câu giữa nêu lý do, ví dụ.", "Câu cuối kết lại: That's why… / For me, …"],
    learn: [["🏛️ Ngân hàng đề thật – Part 1", "#/speaking/bank/tab/P1"]],
    check: [
      { q: "Trong bài mẫu “Why are you learning English?”, lý do nào KHÔNG được nhắc đến?", o: ["To pass a driving test", "To access more information online", "To watch foreign movies without subtitles"], why: "Bài mẫu nêu: tìm thông tin, giao tiếp quốc tế, xem phim, cơ hội học tập – việc làm." },
      { q: "“It can open many doors for me” nghĩa là:", o: ["Nó mở ra nhiều cơ hội cho tôi", "Nó giúp tôi mở cửa nhà", "Nó làm tôi tốn nhiều tiền"], why: "open doors (thành ngữ) = mở ra cơ hội." },
      { q: "Bài mẫu “the best way to travel around your country” chọn phương tiện nào?", o: ["Train", "Plane", "Motorbike"], why: "Đi tàu: chậm hơn máy bay nhưng ngắm cảnh được, thư giãn, cân bằng giữa thoải mái và chi phí." }],
    use: [["🎤 K-21 What are you looking for in your new house?", "#/speaking/bank/K-21"], ["🎤 K-22 Why are you learning English?", "#/speaking/bank/K-22"], ["🎤 K-23 Tell me about your job.", "#/speaking/bank/K-23"], ["🎤 K-24 The best way to travel around your country", "#/speaking/bank/K-24"]] },
  { id: "s2-3", t: "Nói thử Part 1 – Speaking Test 48 (ghi âm điện thoại)", m: 10, sk: "speaking",
    keys: ["Làm 3 câu Part 1 của đề 48: gia đình, bạn thân, tối qua làm gì.", "Trên điện thoại: bấm 🎙️ Bắt đầu nói; nếu không hiện chữ, dùng “Mở ứng dụng ghi âm” hoặc “Chọn tệp ghi âm”.", "AI chuyển bản ghi thành chữ rồi chấm theo tiêu chí Aptis."],
    learn: [],
    check: [
      { q: "Khi nói xong mà điện thoại không tự hiện chữ, chị nên làm gì?", o: ["Dùng khung “📱 Luyện trên điện thoại” để AI chuyển bản ghi thành chữ rồi chấm", "Bỏ qua câu đó", "Chép bài mẫu vào ô trả lời"], why: "Khung luyện trên điện thoại nhận bản ghi từ ứng dụng ghi âm và chuyển thành chữ ngay trên máy." },
      { q: "Một câu trả lời Part 1 trong 30 giây nên có khoảng:", o: ["3–5 câu ngắn", "1 từ", "10 câu dài"], why: "30 giây đủ cho 3–5 câu đơn có lý do." }],
    use: [["🎤 Speaking Test 48 (Aptis Speaking 3)", "#/speaking/test/S48"]] }
 ]},
 { id: "L3", icon: "✍️", title: "Bậc 3 – Writing Part 1–3: viết ngắn", desc: "Part 1 viết 1–5 từ, Part 2 viết 20–30 từ, Part 3 viết 30–40 từ mỗi câu.", steps: [
  { id: "s3-1", t: "Part 1 & Part 2 – Beautiful Homes Club", m: 15, sk: "writing",
    keys: ["Part 1: trả lời 1–5 từ, đúng trọng tâm câu hỏi.", "Part 2: 20–30 từ, trả lời câu hỏi + 1–2 lý do.", "Mẫu Part 2: I want to join the … Club because I am passionate about…"],
    learn: [["📘 Part 1 – 3: mẫu câu nhanh & 'chống cháy'", "#/writing/lesson/wr-p123"]],
    check: [
      { q: "Writing Part 1 yêu cầu mỗi câu trả lời dài:", o: ["1–5 từ", "20–30 từ", "30–40 từ"], why: "Part 1: 5 tin nhắn, mỗi câu 1–5 từ." },
      { q: "Câu trả lời phù hợp nhất cho Part 1 “What is your first language?”:", o: ["Vietnamese.", "My first language is Vietnamese because I was born and grew up in Vietnam.", "Yes, I do."], why: "Câu 2 quá 5 từ; câu 3 không trả lời câu hỏi." },
      { q: "Part 2 “Why do you want to join the club?” cần viết:", o: ["20–30 từ", "1–5 từ", "120–150 từ"], why: "Part 2 là điền form 20–30 từ." }],
    use: [["✍️ Đề 33: Beautiful Homes Club – Part 1, Part 2", "#/writing/test/W33"]] },
  { id: "s3-2", t: "Part 3 chat 30–40 từ – Beautiful Homes Club", m: 15, sk: "writing",
    keys: ["Mở đầu thân thiện: Glad to talk to you!", "Trả lời thẳng câu hỏi, sau đó thêm lý do.", "Từ vựng: relationship, neighbour, respectful, facility, comfortable, protect, waste."],
    learn: [["📘 Writing Part 3: Food Club & Home Living Club", "#/writing/lesson/wr-p3-bank"]],
    check: [
      { q: "Câu mở đầu thân thiện trong bài mẫu Part 3 Pre-Aptis là:", o: ["Glad to talk to you!", "Dear Sir,", "Yours sincerely,"], why: "Part 3 là chat với thành viên câu lạc bộ, giọng thân mật." },
      { q: "“facilities” trong “modern buildings have better facilities” nghĩa là:", o: ["cơ sở vật chất", "hàng xóm", "rác thải"], why: "facility (n) /fəˈsɪləti/: cơ sở vật chất, tiện nghi." },
      { q: "Mỗi câu trả lời Writing Part 3 nên dài:", o: ["30–40 từ", "50 từ", "1–5 từ"], why: "Part 3: 3 câu hỏi, mỗi câu 30–40 từ." }],
    use: [["✍️ Đề 33: Beautiful Homes Club – Part 3", "#/writing/test/W33"]] },
  { id: "s3-3", t: "Bài mẫu band C1 – Food Club (Part 1–3)", m: 20, sk: "writing",
    keys: ["Khung Part 3: Trả lời → Lý do → Chi tiết / ý đối lập.", "Cấu trúc: rather than…, what made it special was…, However, …", "Cụm từ: secure an internship, keep within a budget, nutritious meals."],
    learn: [["📘 Bài mẫu band C1 – Food Club & Travel Club", "#/writing/lesson/wr-c1-flash"]],
    check: [
      { q: "Khung viết Part 3 trong tài liệu Aptis Flash là:", o: ["Trả lời → Lý do → Chi tiết / ý đối lập", "Chào → Mục đích → Kết thư", "Tả người → Tả cảnh → Cảm xúc"], why: "Đây là khung 3 bước ghi ở cột trái của tài liệu." },
      { q: "“keep within my student budget” nghĩa là:", o: ["chi tiêu trong ngân sách sinh viên", "để dành tiền trong ví", "chi vượt ngân sách"], why: "keep within a budget = chi tiêu không vượt ngân sách." },
      { q: "Chọn câu đúng với cấu trúc rather than:", o: ["Rather than waste the afternoon, we visited a museum.", "Rather than to waste the afternoon, we visited a museum.", "Rather wasting than the afternoon, we visited a museum."], why: "Rather than + V nguyên thể khi cùng chủ ngữ với mệnh đề chính." }],
    use: [["✍️ Đề 42: Food Club (Aptis Flash – C1)", "#/writing/test/W42"]] }
 ]},
 { id: "L4", icon: "🖼️", title: "Bậc 4 – Speaking Part 2–3: tả và so sánh tranh", desc: "Part 2 tả 1 tranh, Part 3 so sánh 2 tranh; mỗi câu 45 giây.", steps: [
  { id: "s4-1", t: "Tả tranh Part 2 – đọc báo & dùng điện thoại", m: 20, sk: "speaking",
    keys: ["Mở đầu: In this picture, I can see…", "Tả người (bao nhiêu người, đang làm gì, mặc gì) → tả cảnh phía sau → đoán cảm xúc.", "Dùng while để nói hai hành động cùng lúc."],
    learn: [["📘 Miêu tả tranh Part 2 – checklist 8 bước", "#/speaking/lesson/sp-describe"]],
    check: [
      { q: "Câu mở đầu tả tranh phù hợp:", o: ["In this picture, I can see two young men sitting on a sofa.", "I would like to tell you about a time when…", "Dear Sir,"], why: "Part 2 bắt đầu bằng việc tả những gì nhìn thấy." },
      { q: "Từ nối phù hợp: “The man on the left is reading a newspaper, ___ the man on the right is looking at his phone.”", o: ["while", "because", "so"], why: "while: trong khi (hai hành động song song, đối lập)." },
      { q: "Speaking Part 2 có:", o: ["3 câu, mỗi câu 45 giây", "3 câu, mỗi câu 30 giây", "1 câu, 2 phút"], why: "Part 2: tả tranh và 2 câu hỏi liên quan, mỗi câu 45 giây." }],
    use: [["🎤 Speaking Test 48 – Part 2", "#/speaking/test/S48"]] },
  { id: "s4-2", t: "So sánh 2 tranh – chụp ảnh nhóm & chụp phong cảnh", m: 20, sk: "speaking",
    keys: ["Mở đầu: The common theme in the two photos is that they both show…", "Chuyển tranh: On the other hand, in the second picture…", "Kết: Personally, I prefer the first picture because…"],
    learn: [["📘 So sánh 2 tranh Part 3 & khung 'Both…'", "#/speaking/lesson/sp-compare"]],
    check: [
      { q: "Câu mở đầu so sánh trong bài mẫu Pre-Aptis:", o: ["The common theme in the two photos is that they both show people taking pictures.", "In conclusion, I agree with this idea.", "It happened last summer."], why: "Câu mở đầu nêu điểm chung của hai tranh." },
      { q: "Cụm từ chuyển sang tranh thứ hai:", o: ["On the other hand,", "For example,", "In the end,"], why: "On the other hand: mặt khác – dùng để đối chiếu." },
      { q: "Tranh 1 là “fun, noisy and friendly”, tranh 2 được tả là:", o: ["quiet and peaceful", "crowded and expensive", "modern and fast"], why: "Một người đàn ông chụp ảnh một mình giữa núi rừng → yên tĩnh, yên bình." }],
    use: [["🎤 PA3-01: chụp ảnh selfie & chụp phong cảnh", "#/speaking/bank/PA3-01"]] },
  { id: "s4-3", t: "Leo núi & bãi biển (Hien Le #20) → Part 3 đề 48", m: 20, sk: "speaking",
    keys: ["Tranh 1: hikers climbing a steep, rocky mountain path.", "Tranh 2: a quiet, empty tropical beach with no people in sight.", "Bảo vệ thiên nhiên: responsible tourism, not littering, reduce plastic waste."],
    learn: [],
    check: [
      { q: "“practise responsible tourism” nghĩa là:", o: ["du lịch có trách nhiệm", "du lịch giá rẻ", "du lịch mạo hiểm"], why: "responsible: có trách nhiệm (không xả rác, không phá cây cối, động vật)." },
      { q: "Theo bài mẫu, núi thu hút người thích:", o: ["adventure and excitement", "calm waters", "soft sand"], why: "Núi: phiêu lưu, thử thách; biển: yên bình, thư giãn." },
      { q: "“unwind” trong “people who want to unwind” gần nghĩa với:", o: ["relax", "climb", "protect"], why: "unwind = thư giãn, xả hơi." }],
    use: [["🎤 HL3-20: leo núi & bãi biển vắng người", "#/speaking/bank/HL3-20"], ["🎤 Speaking Test 48 – Part 3 (lưu giữ kỷ niệm)", "#/speaking/test/S48"]] }
 ]},
 { id: "L5", icon: "🏗️", title: "Bậc 5 – Cấu trúc câu (Grammar)", desc: "Mỗi lần 4–6 cấu trúc, học qua câu ví dụ đã sửa lỗi.", steps: [
  { id: "s5-1", t: "Cấu trúc mục 37–48", m: 20, sk: "core",
    keys: ["too + adj + to V · It's time + S + V2 · look forward to + V-ing", "provide sb with sth · prevent sb from V-ing · succeed in + V-ing", "borrow sth from sb ≠ lend sb sth · make sb do sth"],
    learn: [["📘 84 cấu trúc – mục 37–48 và 75–84", "#/core/lesson/gv-struct-84"]],
    check: [
      { q: "We succeeded ___ passing the exam.", o: ["in", "to", "on"], why: "succeed in + V-ing." },
      { q: "Can you provide us ___ some books on history?", o: ["with", "from", "about"], why: "provide sb with sth." },
      { q: "It's time we ___ home.", o: ["went", "go", "going"], why: "It's time + S + V2 (quá khứ đơn)." },
      { q: "I'm ___ young to get married.", o: ["too", "to", "so"], why: "too + adj + to V. Ảnh gốc viết nhầm “to young”." }],
    use: [["🧠 Chặng 44: cấu trúc 37–48", "#/memo/deck/x-struct-3"]] },
  { id: "s5-2", t: "Cấu trúc mục 75–84", m: 20, sk: "core",
    keys: ["remember + V-ing (đã làm) ≠ remember to V (phải làm)", "stop + V-ing (thôi làm) ≠ stop to V (dừng lại để làm)", "need + V-ing (cần được làm) · be used to + V-ing · have sth + V3"],
    learn: [["📘 84 cấu trúc – mục 37–48 và 75–84", "#/core/lesson/gv-struct-84"]],
    check: [
      { q: "Remember ___ your homework. (việc chưa làm)", o: ["to do", "doing", "did"], why: "remember to V: nhớ phải làm." },
      { q: "We stopped ___ some petrol. (dừng lại để mua)", o: ["to buy", "buying", "buy"], why: "stop to V: dừng lại để làm việc khác." },
      { q: "This car needs ___.", o: ["repairing", "repair", "to repairing"], why: "need + V-ing mang nghĩa bị động: cần được sửa." },
      { q: "We are used to ___ up early.", o: ["getting", "get", "got"], why: "be used to + V-ing: quen với việc gì." }],
    use: [["🧠 Chặng 45: cấu trúc 75–84", "#/memo/deck/x-struct-4"]] }
 ]},
 { id: "L6", icon: "🧭", title: "Bậc 6 – Part 4: kể chuyện & viết email", desc: "Phần khó nhất: nói liền 2 phút và viết email 120–150 từ.", steps: [
  { id: "s6-1", t: "Khung 7 bước kể chuyện Part 4", m: 20, sk: "speaking",
    keys: ["1 Giới thiệu → 2 Thời gian, địa điểm → 3 Người tham gia → 4 Kể lại sự việc", "5 Cảm xúc → 6 Kết quả → 7 Bài học, kết luận", "Luyện dần: tuần 1 bước 1, 2, 5; tuần 2 thêm bước 3, 4; sau đó nói đủ 7 bước."],
    learn: [["📘 Bài học: Khung 7 bước kể chuyện Part 4", "#/speaking/lesson/sp-frame-p4"]],
    check: [
      { q: "Bước đầu tiên của khung Part 4 là:", o: ["I would like to tell you about a time when + S + V.", "In the end, + kết quả.", "I learned that + bài học."], why: "Bước 1: giới thiệu trải nghiệm." },
      { q: "While we were ___, the rice became too soft.", o: ["cooking", "cook", "cooked"], why: "While + S + was/were + V-ing (quá khứ tiếp diễn)." },
      { q: "Speaking Part 4 có:", o: ["1 phút chuẩn bị, 2 phút nói", "30 giây chuẩn bị, 45 giây nói", "không chuẩn bị, 1 phút nói"], why: "Part 4: 3 câu hỏi về một chủ đề, 1 phút chuẩn bị và 2 phút nói." }],
    use: [["🧠 Chặng 46: khung 7 bước", "#/memo/deck/x-frame-p4"]] },
  { id: "s6-2", t: "Nói Part 4 – học một điều mới (Speaking Test 48)", m: 20, sk: "speaking",
    keys: ["Câu 1: kể chuyện theo khung 7 bước (ví dụ: học nấu cơm rang).", "Câu 2: cảm xúc – lúc đầu thất vọng, sau tự hào.", "Câu 3: so sánh cách học của người lớn tuổi và người trẻ."],
    learn: [["🏛️ Bài mẫu Hien Le #53: học một kỹ năng mới", "#/speaking/bank/HL4-53"]],
    check: [
      { q: "Câu hỏi 3 của Part 4 đề 48 hỏi về:", o: ["sự khác nhau giữa người lớn tuổi và người trẻ trong cách học", "món ăn yêu thích", "nơi muốn đi du lịch"], why: "What do you think about the differences between older and younger people in the way they learn?" },
      { q: "“I did not give up” nghĩa là:", o: ["Tôi đã không bỏ cuộc", "Tôi đã từ bỏ", "Tôi không thích việc đó"], why: "give up = từ bỏ; did not give up = không bỏ cuộc." }],
    use: [["🎤 Speaking Test 48 – Part 4", "#/speaking/test/S48"]] },
  { id: "s6-3", t: "Email Part 4 – Beautiful Homes Club (bạn ~50 từ, quản lý 120–150 từ)", m: 25, sk: "writing",
    keys: ["Email cho bạn: Hi John, Long time no see! … Let me know your thoughts! Love, …", "Email cho quản lý: I am writing in response to… Firstly… Secondly… In conclusion…", "Từ vựng: proposal, replace, refurbish, maintenance, restore, sustainable, coexist."],
    learn: [["📘 Part 4: khung email thân mật & trang trọng", "#/writing/lesson/wr-p4"]],
    check: [
      { q: "Câu mở đầu thân bài trong email trang trọng mẫu:", o: ["I am writing in response to the proposal to replace old buildings with modern blocks.", "Long time no see!", "Let me know your thoughts!"], why: "Email trang trọng nêu mục đích viết ngay sau lời chào." },
      { q: "Lời kết phù hợp cho email trang trọng:", o: ["Yours sincerely / Yours faithfully,", "Love,", "See you soon!"], why: "Quy ước Anh: Dear Sir/Madam → Yours faithfully; Dear + tên người → Yours sincerely." },
      { q: "“coexist” nghĩa là:", o: ["cùng tồn tại", "phá bỏ", "tân trang"], why: "coexist /ˌkəʊɪɡˈzɪst/: cùng tồn tại." }],
    use: [["🧠 Chặng 43: từ vựng Beautiful Homes", "#/memo/deck/x-wr-homes"], ["✍️ Đề 33: Beautiful Homes Club – Part 4", "#/writing/test/W33"]] },
  { id: "s6-4", t: "Nâng lên band C1 – Travel Club", m: 25, sk: "writing",
    keys: ["Part 3 C1: thêm ý đối lập bằng However / although / rather than.", "Email quản lý C1: I am writing to share my views on… · should + V · would be more effective than + V-ing.", "Chỉ học sau khi đã viết ổn ở mức B1."],
    learn: [["📘 Bài mẫu band C1 – Food Club & Travel Club", "#/writing/lesson/wr-c1-flash"]],
    check: [{ auto: "x-c1-writing", n: 4 }],
    use: [["🧠 Chặng 47: cụm từ band C1", "#/memo/deck/x-c1-writing"], ["✍️ Đề 30: Travel Club (có bài mẫu C1)", "#/writing/test/W30"]] }
 ]},
 { id: "L7", icon: "🏁", title: "Bậc 7 – Đọc hiểu & làm đề đầy đủ", desc: "Ghép các kỹ năng: Reading Part 4 và thi thử trọn đề.", steps: [
  { id: "s7-1", t: "Reading Part 4 – Charles Dickens (đủ 7 đoạn)", m: 20, sk: "reading",
    keys: ["Đọc câu đầu và câu cuối mỗi đoạn, gạch từ khóa.", "So từ khóa với tiêu đề, loại dần tiêu đề đã dùng.", "Đoạn E, G trong tài liệu gốc lẫn chi tiết bài Shakespeare – chỉ dùng để luyện chọn tiêu đề."],
    learn: [],
    check: [
      { q: "Đoạn kể Dickens từng làm phóng viên và biên tập báo hợp với tiêu đề:", o: ["The influence of the media", "Dickens for our time", "Bring the books to life"], why: "Từ khóa: newspaper reporter, editor, journalism." },
      { q: "Từ khóa “unauthorised copies… without his permission” dẫn tới tiêu đề:", o: ["Trying to protect his property", "Dickens's early success", "Keep the reader guessing"], why: "Bị in lậu → bảo vệ quyền tác giả (tài sản)." },
      { q: "Cách làm Reading Part 4 hiệu quả:", o: ["Đọc câu đầu, câu cuối mỗi đoạn, gạch từ khóa rồi so với tiêu đề", "Đọc thật chậm từng từ của cả bài", "Chọn tiêu đề trùng nhiều từ nhất mà không đọc đoạn văn"], why: "Tiêu đề thường diễn đạt lại ý chính, không lặp đúng từ trong đoạn." }],
    use: [["📖 Đề thật Reading Part 4 – đoạn văn đầy đủ (Bài 3: Dickens)", "#/reading/test/RB5"]] },
  { id: "s7-2", t: "Thi thử Speaking Test 48 đủ 4 phần", m: 15, sk: "speaking",
    keys: ["Làm liền 4 phần như phòng thi, không xem bài mẫu trước.", "Ghi âm bằng điện thoại; AI chuyển thành chữ và chấm từng câu.", "Xem báo cáo, đọc bài mẫu, rồi nói lại những câu dưới B1."],
    learn: [], check: [],
    use: [["🎤 Speaking Test 48 (Aptis Speaking 3)", "#/speaking/test/S48"]] },
  { id: "s7-3", t: "Thi thử Writing đề 33 hoặc đề 42 (50 phút)", m: 50, sk: "writing",
    keys: ["Bấm giờ 50 phút, làm theo thứ tự Part 1 → Part 4.", "Nộp bài để xem điểm ước lượng và nhận xét.", "So sánh với bài mẫu B1 (Pre-Aptis) và C1 (Aptis Flash)."],
    learn: [], check: [],
    use: [["✍️ Đề 33: Beautiful Homes Club", "#/writing/test/W33"], ["✍️ Đề 42: Food Club (C1)", "#/writing/test/W42"]] }
 ]}
]};
