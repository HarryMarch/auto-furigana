(function () {
    'use strict';

    let enableInsertRomaji = true;
    let pitchAccentCache = {};
    let kanjiCache = {};
    const highlightClasses = ['success' /* green */, 'info' /* blue */, 'warning' /* orange */, 'highlight' /* yellow */, 'random1', 'random2'];

    const excludeTags = new Set(['ruby', 'rt', 'script', 'select', 'option', 'textarea']);
    const COMMON_WORDS = new Set(['学校', '学生', '先生', '勉強', '日本', '英語',
        '国語', '数学', '大学', '留学', '友達', '友達', '名前', '外国', '男子', '女子',
        '大人', '子供', '会社', '社員', '今日', '明日', '昨日', '毎日', '毎週', '今週',
        '来週', '午前', '午後', '時間', '日本', '東京', '学校', '駅前', '空港', '病院',
        '銀行', '郵便', '公園', '本屋', '食事', '飲物', '牛肉', '豚肉', '鳥肉', '野菜',
        '果物', '水道', '料理', '朝食', '勉強', '運動', '旅行', '電話', '買物', '散歩',
        '仕事', '結婚', '休憩', '練習', '元気', '有名', '簡単', '大切', '上手', '下手', '便利', '不便', '電車', '自動', '車道', '空港', '道路', '交通', '乗車', '下車', '運転', '駐車', '天気', '電気', '人気', '元日', '毎年', '来年', '去年', '部屋', '家事', '住所', '電話', '写真', '映画', '音楽', '雑誌', '新聞', '地図', '問題', '意味', '研究', '試験', '宿題', '授業', '卒業', '入学', '退学', '就職', '転職', '失業',
        '経験', '意見', '約束', '関係', '理由', '性格', '習慣', '感情', '自由', '平和',
        '最近', '最初', '最後', '途中', '以上', '以下', '以前', '以後', '当時', '将来',
        '場所', '住所', '近所', '郊外', '都会', '田舎', '景色', '自然', '環境', '地域',
        '準備', '説明', '連絡', '相談', '利用', '案内', '予約', '参加', '運転', '注意',
        '必要', '大事', '安全', '危険', '便利', '不便', '簡単', '複雑', '有名', '特別',
        '交通', '事故', '運賃', '到着', '出発', '遅刻', '早退', '渋滞', '駐車', '移動',
        '生活', '食事', '掃除', '洗濯', '買物', '料理', '家事', '留守', '留学', '帰国',
        '意味', '理解', '可能', '絶対', '原因', '結果', '方法', '目的', '計画', '決定',
        '新聞', '記事', '放送', '番組', '連続', '中止', '変更', '発表', '会議', '予定',
        '無理', '十分', '普通', '特に', '全然', '必ず', '多分', '一度', '二度', '一緒',
        '今回', '次回', '前回', '確認', '判断', '解決', '説明', '理解', '関心', '印象',
        '状況', '原因', '結果', '目的', '方法', '計画', '相談', '注意', '確認', '経験',
        '自分', '結構', '本当', '一応', '全部', '女性', '男性', '言葉', '合格', '人間',
        '場合', '綺麗', '高校', '一番', '家族', '基本', '秘密', '動画', '会話', '相手', '紹介', '重要', '失敗', '部分', '成功',
        '世界', '漢字', '緊張', '存在', '彼女', '中国', '韓国', '試合', '温泉', '面接', '心配', '文法',
        '警察', '突然', '母親', '父親', '笑顔', '荷物', '風邪', '個人', '先輩', '社長', '挨拶', '野球',
        '是非', '店員', '態度', '興味', '息子', '恋人', '情報', '恋愛', '美人', '今度', '財布', '怪我',
        '文化', '店長', '不安', '人生', '失礼', '以外', '注文', '家賃', '担当', '画面', '技術', '種類', '作る', '作れ', '作れる', '作ん',
        '食べ', '行っ', '言っ', '思っ', '思う', '思い', '言わ', '言う', '言え', '行か', '行こ', '見え', '見える', '見せる', '見る', '見よ', '見れ', '答え', '使い', '飲ん', '切り', '分かっ', '忘れ', '待っ', '持っ', '来る', '教え', '話し', '感じ', '働く', '作っ', 'いく', 'やる', 'しい', 'いう', 'やっ', '食べる', 'どう', 'そう', 'さすが', 'そう', '本当に',
        'なっ', 'する', 'とん', 'いる', 'ある', 'すぎ', 'てる', 'わかる', 'できる', 'わから', 'できよ', '止め', 'やろ', 'とっ', 'やり', 'なる', 'でき', 'メガネ', 'たくさん', '一つ', '責任', 'あなた', 'チーム', '大丈夫', '休み', 'お願い', 'テニス', 'たち', 'です', 'ベトナム', 'アイスクリーム', '少し', '休む', 'から', '話す', 'よく', 'すぎる', '皆様', '話す', '答える', 'HAHA', 'あら',
        '話せる', 'しく', 'かも', 'あっ', 'わかっ', 'つい', 'ちょっと', 'こう', 'まあ', 'あんまり',
        'やっぱり', 'もう', 'まだ', 'あり', 'つく', '困っ', 'いけ', 'あれ', '行き', '先週', 'ちゃんと', '!!', '!!〉', '!?', '!?　', '!?〉', '-（', 'now', '♪「', '）♪', '－！', '１つ', '２つ', 'ＳＫＫ', 'ＳＮＳ', 'ＵＦＯ', 'ＵＭＡ', '～!!', '～…', '～…！', '～　', '～」', '～！', '～？', '～～～', 'えっ', 'くっ', 'イッタ', 'イッター', 'カフェ', 'ガボボボボボ', 'ガラス', 'ノート', 'ハッ', 'ホント', '今年', '休ん', '休ま', '使え', '使える', '使っ', '使わ', '信じろ', '働い', '働か', '働き', '働け', '入り口', '分かり', '分かる', '分かん', '高い', '高く', '高め',
        '考える', '考え', 'やめ', 'なぜ', 'どうして', 'いい', 'かっ', 'けっ', 'いつも', '迷惑', 'さらに', '現在', 'お前', 'お母さん', 'お父さん', 'お茶', 'お話', 'コーヒー', 'タイプ', 'タイマー', 'テレビ', '大き', '大きい', '大きく', '多い', '多く', '女の子', '姉さん', '姉ちゃん', '守る', '守っ', '彼氏', '知っ', '知り', '知る', '知ら', '社会', '立っ', '立た', '立ち', '笑え', '笑い声', '管理', '終わる', '終わっ', '続ける', '続け', '若い', '近く', '飲む', '飲み物', '飲みもの', '飲み', '頑張っ', '間違い', '間違っ', '長く', '野郎', '雰囲気',
        '質問', '二つ', 'これから', 'すぐ', '信じ', '覚える', 'ご飯', '頑張り', 'なんで', '自己', 'もしかして', '分から',
        'お腹', '終わり', '頑張れ', '頑張ら', 'よっ', 'もっと', 'はね', '使う', 'ならん', 'おら', 'ください', 'かっこいい',
        'ぜひ', 'わかり', '内容', '読ん', '疲れ', '好き', '違う', 'しよ', '初めて', 'お金', 'こん', 'とても', 'れれ', '～！',
        'いろいろ', 'いえ', 'まず', '皆さん', 'ちゃん', 'OK', 'よろしく', '日本語', 'うっ', '食べ物', 'ああ', '日本人', '白い', '能力', 'オカルン', 'アイラ', 'ジブン', 'チーズ', '入っ', '帰り', '帰る', '帰ろ', '戻る', '戻ろ', '寒い', '新しい', '歌手', '死ん', '難しい', '面白い', '君たち', '安い', '悪い', '早く', '申し訳', 'きれい', '会う', '泥棒', 'いっ', 'おっ', 'みんな', 'もう一度', 'ゲスト', 'スタート', '大好き', '奥さん', '始まっ', '忘れる', '欲しい', '行け', '長い', '願い', 'ＡＩ', '黒い', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);

    const BLACK_LISTED_WORDS = new Set([
        '映る', '', '', '', '', '',
        '収まる', '収める', '', '', '', '',
        'じっくり', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
        '', '', '', '', '', '',
    ]);

    const KANJIS = {
        '要旨': 'Cái cốt yếu, yếu tố cần thiết, cái cốt lõi, sự tóm lược',
        '欲張り': 'Tham lam, tham vọng',
        '行政': 'Hành chính',
        '見事': 'Đẹp đẽ, tuyệt vời',
        '解雇': 'Sa thải, cách chức',
        '資格': 'Tư cách, bằng cấp',
        '資産': 'Tài sản',
        '賞罰': 'Khen thưởng và trừng phạt',
        '通過': 'Đi qua, vượt qua',
        '返済': 'Hoàn trả, trả nợ',
        '警官': 'Cảnh sát, công an',
        '機会': 'Cơ hội, dịp',
        '正当': 'Hợp pháp, chính đáng',
        '民主': 'Dân chủ',
        '決勝': 'Trận chung kết, quyết định thắng thua',
        '派手': 'Lòe loẹt, sặc sỡ',
        '減点': 'Điểm trừ, giảm điểm',
        '潜伏': 'Ẩn náu, ẩn nấp',
        '動揺': 'Dao động, lay chuyển, xao động',
        '激動': 'Biến động, xáo trộn',
        '点数': 'Điểm số, số điểm',
        '無比': 'Vô song, vô địch',
        '無罪': 'Vô tội, không có tội',
        '熟語': 'Thành ngữ, cụm từ',
        '物語': 'Câu chuyện, truyện',
        '獣医': 'Bác sĩ thú y',
        '獲得': 'Thu được, giành được',
        '生存': 'Sống sót, sinh tồn',
        '豪快': 'Hào hiệp, hùng vĩ',
        '痛快': 'Sảng khoái, thích thú',
        '登場': 'Xuất hiện, ra mắt',
        '目標': 'Mục tiêu, chỉ tiêu',
        '看守': 'Người canh gác, cai ngục',
        '称賛': 'Khen ngợi, tán dương',
        '突入': 'Xông vào, đột nhập',
        '立法': 'Lập pháp, ban hành luật',
        '老人': 'Người già, người cao tuổi',
        '聖地': 'Thánh địa, nơi linh thiêng',
        '職員': 'Nhân viên, công chức',
        '自信': 'Tự tin, tự trọng',
        '行員': 'Nhân viên ngân hàng',
        '発砲': 'Bắn, nổ súng',
        '崩壊': 'Sụp đổ, tan rã',
        '強制': 'Cưỡng chế, bắt buộc',
        '強盗': 'Cướp, trộm',
        '慈悲': 'Từ bi, lòng nhân từ',
        '懲役': 'Tù cải tạo, lao động cải tạo',
        '我々': 'Chúng tôi, chúng ta',
        '放免': 'Thả tự do, phóng thích',
        '最高': 'Tối cao, cao nhất',
        '有象無象': 'Những thứ vô giá trị, những thứ không quan trọng',
        '望み': 'Hy vọng, mong muốn',
        '標的': 'Mục tiêu, đối tượng',
        '後始末': 'Dọn dẹp, xử lý',
        '帳消し': 'Xóa bỏ, hủy bỏ',
        '倒産': 'Phá sản, vỡ nợ',
        '犯行': 'Hành vi phạm tội',
        '玄関': 'Cửa chính, lối vào',
        '税法': 'Luật thuế',
        '精神': 'Tinh thần, tâm hồn',
        '職業': 'Nghề nghiệp, công việc',
        '自首': 'Tự thú, tự đầu thú',
        '芽生え': 'Nảy mầm, mọc mầm',
        '被害': 'Thiệt hại, bị hại',
        '通行人': 'Người đi đường, người qua đường',
        '優先': 'Ưu tiên',
        '向き合う': 'Đối mặt, đối diện',
        '広い': 'Rộng, rộng rãi',
        '怖い': 'Sợ hãi, đáng sợ',
        '性質': 'Tính chất, bản chất',
        '払う': 'Trả tiền, thanh toán',
        '検証': 'Kiểm chứng, xác minh',
        '法人': 'Tổ chức, pháp nhân',
        '不満': 'Bất mãn, không hài lòng',
        '世辞': 'Nịnh nọt, tâng bốc',
        '限界': 'Giới hạn, ranh giới',
        '亡者': 'Người chết, người đã khuất',
        '体制': 'Thể chế, hệ thống',
        '冤罪': 'Tội oan, oan khuất',
        '出題': 'Đề thi, câu hỏi',
        '叶える': 'Đáp ứng, thực hiện',
        '司法': 'Tư pháp, pháp luật',
        '金目': 'Vật có giá trị, vật quý giá',
        '金額': 'Số tiền, khoản tiền',
        '負担': 'Gánh nặng, trách nhiệm',
        '行動': 'Hành động, cử chỉ',
        '自身': 'Bản thân, chính mình',
        '脱税': 'Trốn thuế, gian lận thuế',
        '職務': 'Nhiệm vụ, công việc',
        '経営': 'Kinh doanh, quản lý',
        '穏便': 'Hòa nhã, ôn hòa',
        '私物': 'Đồ cá nhân, đồ riêng',
        '発覚': 'Phát giác, phát hiện',
        '家主': 'Chủ nhà, chủ hộ',
        '多額': 'Số lượng lớn, nhiều tiền',
        '裁判': 'Phiên tòa, xét xử',
        '聴取': 'Nghe, lắng nghe',
        '罪悪': 'Tội ác, tội lỗi',
        '事件': 'Sự kiện, vụ việc',
        '事情': 'Tình hình, sự tình',
        '代行': 'Thay mặt, đại diện',
        '住人': 'Người dân, cư dân',
        '住居': 'Nơi cư trú, chỗ ở',
        '位置': 'Vị trí, chỗ đứng',
        'せめて': 'Ít nhất, tối thiểu',
        '適当': 'Thích hợp, phù hợp',
        '階段': 'Cầu thang, bậc thang',
        '食料': 'Lương thực, thực phẩm',
        '逮捕': 'Bắt giữ, tóm gọn',
        '通報': 'Báo cáo, thông báo',
        '逃げる': 'Chạy trốn, bỏ chạy',
        '賞味': 'Thưởng thức, nếm thử',
        '正解': 'Đúng, chính xác',
        '正義': 'Chính nghĩa, công lý',
        '損失': 'Mất mát, tổn thất',
        '捜査': 'Điều tra, thẩm tra',
        '安心': 'An tâm',
        '冷蔵庫': 'Tủ lạnh',
        '人形': 'Búp bê',
        '命令': 'Mệnh lệnh, chỉ thị',
        '契約': 'Hợp đồng; khế ước',
        '困惑': 'Bối rối, lúng túng',
        '娯楽': 'Giải trí',
        '工事': 'Công trình xây dựng',
        '対応': 'Đối ứng, đối phó',
        '連中': 'Nhóm, bọn, đám',
        '重大': 'nghiêm trọng, trọng đại',
        '留置': 'Giam giữ, tạm giam',
        '障害': 'Trở ngại, chướng ngại',
        '作品': 'Tác phẩm, sản phẩm',
        '内部': 'Nội bộ, bên trong',
        '処分': 'Xử lý, giải quyết',
        '反省': 'Suy nghĩ lại, kiểm điểm',
        '合鍵': 'Chìa khóa dự phòng',
        '告発': 'Tố cáo, buộc tội',
        '噴射': 'Phun, bắn ra',
        '審査': 'Thẩm tra, kiểm tra',
        '文字': 'chữ cái; văn tự; con chữ',
        '大胆': 'to gan; táo bạo; cả gan; liều lĩnh',
        '有力': 'có tác dụng mạnh; có ảnh hưởng lớn; có hiệu lực',
        '処理': 'dealing, treatment, processing, disposition, disposal',
        '投稿': 'sự đóng góp; sự cộng tác; đăng',
        '対応': 'sự đối ứng',
        '視点': 'điểm nhìn; quan điểm',
        '政権': 'chính quyền; quyền lực chính trị',
        '審判': 'Thẩm phán',
        '不審': 'Hoài nghi, nghi ngờ',
        '審議': 'Cân nhắc, xem xét',
        '査証': 'Thị thực, visa',
        '証拠': 'Chứng cứ, bằng chứng',
        '証明': 'Chứng minh',
        '保証': 'Bảo đảm, cam kết',
        '貼付': 'Dán, dính vào, gắn vào',
        '指紋': 'Dấu vân tay',
        '撮影': 'Chụp ảnh',
        '影響': 'Ảnh hưởng',
        '人影': 'Bóng của người, linh hồn',
        '麻酔': 'Ma túy, chất gây nghiện',
        '麻薬': 'Thuốc mê',
        '洗剤': 'Xà phòng',
        '錠剤': 'Viên thuốc',
        '拳銃': 'Súng lục',
        '鉄砲': 'Khẩu súng',
        '偽物': 'Đồ giả',
        '偽造': 'Làm giả',
        '侵入': 'Xâm lược, xâm nhập',
        '侵害': 'Vi phạm, xâm hại',
        '猟銃': 'Súng săn',
        '狩猟': 'Sự đi săn',
        '刀剣': 'Đao kiếm',
        '真剣': 'Nghiêm trang, đúng đắn',
        '検疫': 'Kiểm dịch',
        '免疫': 'Miễn dịch',
        '刑罰': 'Hình phạt',
        '処罰': 'Xử phạt',
        '奨励': 'Khuyến khích',
        '該当': 'Tương ứng, liên quan',
        '没収': 'Tịch thu, tước quyền',
        '沈没': 'Sự chìm xuống, say bí tỉ ngã xuống',
        '状態': 'Trạng thái',
        '形態': 'Hình thái',
        '態度': 'Thái độ',
        '校舎': 'Khu nhà cao tầng',
        '宿舎': 'Ký túc xá',
        '田舎': 'Nông thôn',
        '抽選': 'Rút thăm, xổ số',
        '感謝': 'Cảm ơn',
        '謝礼': 'Quà cảm tạ',
        '謝罪': 'Tạ lỗi',
        '敷金': 'Tiền đặt cọc',
        '敷地': 'Mặt bằng',
        '屋敷': 'Khu nhà ở, dinh cơ',
        '契機': 'Cơ hội, thời cơ',
        '契約': 'Hợp đồng',
        '返却': 'Sự trả lại, hoàn trả',
        '脱却': 'Thoát khỏi, vứt bỏ',
        '冷却': 'Sự làm lạnh, ướp lạnh đồ ăn',
        '斡旋': 'Làm trung gian hòa giải',
        '詳細': 'Tường tận, chi tiết',
        '施設': 'Cơ sở, thiết bị',
        '施行': 'Thi hành, thực hiện',
        '実施': 'Thực thi',
        '施工': 'Thi công',
        '廃止': 'Hủy bỏ, bãi bỏ, đình chỉ',
        '廃絶': 'Dập tắt',
        '荒廃': 'Phá hủy, tàn phá',
        '廃棄': 'Sự vứt bỏ; sự hủy bỏ, phế thải',
        '記載': 'Ghi chép',
        '掲載': 'Đăng bài, lên báo',
        '普及': 'Phổ cập',
        '追及': 'Điều tra',
        '国籍': 'Quốc tịch',
        '戸籍': 'Hộ tịch, hộ khẩu',
        '書籍': 'Sách vở, cuốn sách, thư mục',
        '学籍': 'Thành tích, thành tựu, huy hiệu...',
        '在籍': 'Đăng ký',
        '除籍': 'Tách hộ tịch, tách khẩu',
        '金属': 'Kim loại',
        '所属': 'Thuộc bộ phận, đảm nhiệm',
        '趣旨': 'Ý đồ, mục đích',
        '携帯': 'Mang theo, cầm theo',
        '提携': 'Hợp tác',
        '前提': 'Tiền đề, tiên đề',
        '提案': 'Đề án',
        '提出': 'Nộp (báo cáo, tài liệu, bài kiểm tra...)',
        '提示': 'Biểu diễn, trưng bày, gợi ý, trích dẫn',
        '紛争': 'Cuộc tranh chấp, phân tranh',
        '紛失': 'Làm mất, đánh mất',
        '渋滞': 'Kẹt xe, tắc nghẽn giao thông',
        '滞在': 'Lưu lại, trú lại, ở...',
        '停滞': 'Đình trệ',
        '講義': 'Bài giảng, giờ học',
        '定義': 'Định nghĩa',
        '義務': 'Nghĩa vụ, bổn phận',
        '正義': 'Chính nghĩa, công lý',
        '傷害': 'Vết thương',
        '負傷': 'Bị thương',
        '偶数': 'Số chẵn',
        '偶然': 'Sự tình cờ, ngẫu nhiên',
        '遭難': 'Thảm họa, tai nạn',
        '遭遇': 'Cuộc chạm trán, bắt gặp',
        '代償': 'Sự đền bù, bồi thường',
        '弁償': 'Bồi thường',
        '無償': 'Không bồi thường, không đòi hỏi, miễn trách nhiệm',
        '補償': 'Đền bù, bồi thường',
        '火災': 'Hỏa hoạn, cháy',
        '災難': 'Rủi ro, đen đủi, nạn...',
        '災害': 'Thảm họa, tai họa, nạn',
        '防災': 'Phòng chống thiên tai',
        '勧誘': 'Khuyên bảo, xúi dục, dụ dỗ, rủ rê',
        '勧告': 'Khuyến cáo, bảo ban...',
        '申請': 'Thỉnh cầu, yêu cầu',
        '請求': 'Thỉnh cầu, yêu cầu',
        '要請': 'Xin, cầu, yêu cầu',
        '距離': 'Khoảng cách, cự ly',
        '離婚': 'Ly hôn',
        '分離': 'Ngăn cách, phân ly',
        '休暇': 'Kỳ nghỉ, nghỉ ngơi',
        '余暇': 'Thời gian rỗi, thời gian rảnh rỗi',
        '診断': 'Chuẩn đoán, khám bệnh',
        '診察': 'Khám bệnh',
        '受診': 'Khám bệnh, kiểm tra sức khỏe',
        '元旦': 'Ngày mùng 1 Tết',
        '一旦': 'Một khi, một chút, tạm...',
        '納入': 'Thu nạp',
        '返納': 'Sự khôi phục, trở lại',
        '滞納': 'Không trả nợ, vỡ nợ, nộp chậm',
        '納得': 'Lý giải, đồng ý, thuyết phục',
        '婚姻': 'Hôn nhân',
        '幼稚': 'Non nớt, ấu trĩ',
        '分析': 'Phân tích',
        '解析': 'Phân tích',
        '基盤': 'Nền móng, cơ sở',
        '地盤': 'Địa bàn',
        '創立': 'Sáng lập',
        '創作': 'Sáng tạo',
        '創刊': 'Xuất bản, số phát hành đầu tiên',
        '創造': 'Sáng tạo',
        '体系': 'Hệ thống cấu tạo',
        '系統': 'Hệ thống',
        '応援': 'Cổ vũ, động viên',
        '援助': 'Chi viện, hỗ trợ',
        '救援': 'Cứu tế, cứu trợ',
        '支援': 'Viện trợ, ủng hộ',
        '購買': 'Sự mua, việc mua',
        '購入': 'Việc mua',
        '購読': 'Sự đặt mua báo',
        '専攻': 'Chuyên ngành',
        '攻撃': 'Công kích',
        '聴覚': 'Thính giác',
        '聴講': 'Nghe giảng, dự thính',
        '批准': 'Thông qua',
        '締結': 'Kết thúc hợp đồng',
        '掲示': 'Thông báo',
        '素材': 'Nguyên liệu, chất liệu',
        '名簿': 'Danh bạ, danh sách',
        '簿記': 'Ghi sổ, ghi chép',
        '博士': 'Tiến sĩ',
        '履歴': 'Lịch sử, lý lịch',
        '履修': 'Quá trình, diễn biến',
        '還暦': 'Lão thọ, mừng thọ 60 tuổi',
        '西暦': 'Dương lịch, kỷ nguyên Thiên Chúa',
        '採択': 'Sự lựa chọn',
        '欄干': 'Tay vịn, lan can (cầu thang)',
        '緊急': 'Cấp bách, khẩn cấp',
        '緊張': 'Căng thẳng, lo lắng',
        '必須': 'Cần thiết',
        '項目': 'Mục, khoản, điều khoản',
        '事項': 'Sự việc, điều khoản',
        '要項': 'Các mục yêu cầu, các mục quan trọng',
        '教養': 'Nuôi dưỡng, giáo dục, giáo dưỡng',
        '養分': 'Chất bổ',
        '栄養': 'Dinh dưỡng',
        '休養': 'An dưỡng, nghỉ ngơi, tĩnh dưỡng',
        '哲学': 'Triết học',
        '倫理': 'Đạo nghĩa, luân lý',
        '概論': 'Khái luận, tóm tắt',
        '概念': 'Khái niệm',
        '概観': 'Nét ngoài, đường nét, hình dáng',
        '概説': 'Phác thảo, vạch ra',
        '概略': 'Khái lược, tóm tắt, khái quát, tóm lược, sơ lược',
        '基礎': 'Cơ sở',
        '削除': 'Xóa bỏ, gạch bỏ',
        '削減': 'Cắt giảm',
        '付属': 'Phụ thuộc, sáp nhập',
        '韓国': 'Hàn Quốc',
        '従来': 'Cho đến giờ, tới nay, từ trước',
        '従事': 'Hành nghề, việc thực hiện, nghiệp vụ',
        '翻訳': 'Dịch văn bản',
        '通訳': 'Thông dịch (dịch nói)',
        '稼働': 'Hoạt động, làm việc',
        '報酬': 'Trả công, thù lao',
        '名称': 'Danh hiệu, tên gọi',
        '葛藤': 'Xung đột',
        '修飾': 'Tô điểm, trang điểm',
        '装飾': 'Đồ trang trí trên quần áo',
        '箇月': 'Tháng',
        '箇所': 'Chỗ, địa điểm',
        '訂正': 'Sửa lại, đính chính',
        '改訂': 'Đính chính, sửa đổi',
        '弁当': 'Cơm hộp',
        '弁護': 'Biện hộ',
        '弁解': 'Biện giải, biện minh',
        '保護': 'Bảo hộ',
        '介護': 'Chăm sóc, điều dưỡng',
        '護衛': 'Hộ vệ, bảo vệ',
        '学士': 'Cử nhân',
        '修士': 'Thạc sĩ',
        '所轄': 'Thẩm quyền, quyền thực thi pháp luật',
        '近頃': 'Gần đây',
        '日頃': 'Thường xuyên',
        '不振': 'Không trôi chảy',
        '振動': 'Chấn động',
        '通帳': 'Số tài khoản',
        '手帳': 'Sổ tay',
        '優秀': 'Ưu tú, xuất sắc',
        '虚偽': 'Giả dối',
        '謙虚': 'Khiêm tốn',
        '虚弱': 'Gầy yếu, ẻo lả',
        '誓約': 'Thề ước, cam đoan',
        '懲戒': 'Sự trừng phạt',
        '懲役': 'Phạt tù cải tạo',
        '警戒': 'Cảnh giác, đề phòng',
        '戒律': 'Điều dạy bảo',
        '激励': 'Khích lệ, động viên',
        '投票': 'Bỏ phiếu',
        '推定': 'Suy đoán',
        '推進': 'Thúc đẩy',
        '推測': 'Dự đoán',
        '推論': 'Suy ra',
        '推薦': 'Giới thiệu, tiến cử',
        '図鑑': 'Từ điển bằng hình ảnh',
        '年鑑': 'Niên giám',
        '印鑑': 'Con dấu',
        '鑑賞': 'Thưởng thức, đánh giá',
        '鑑定': 'Giám định',
        '故障': 'Hỏng, hỏng hóc máy móc',
        '障害': 'Trở ngại, chướng ngại',
        '障子': 'Vách ngăn',
        '保障': 'Đảm bảo',
        '風俗': 'Tục lệ',
        '民族': 'Phong tục, tập quán',
        '堅実': 'Vững chắc',
        '就業': 'Làm thuê, làm công',
        '就職': 'Tìm việc làm',
        '就労': 'Làm việc',
        '就任': 'Đảm đương gánh vác',
        '金融': 'Tài chính tín dụng',
        '融資': 'Cấp vốn, bỏ vốn cho vay',
        '繊維': 'Sợi',
        '維持': 'Giữ nguyên, duy trì',
        '鉄鋼': 'Gang thép, sắt thép',
        '企業': 'Doanh nghiệp, xí nghiệp',
        '企画': 'Quy hoạch, kế hoạch',
        '幹部': 'Cán bộ, phụ trách, người lãnh đạo',
        '利益': 'Lợi ích',
        '損益': 'Lỗ lãi',
        '収益': 'Tiền lãi',
        '有益': 'Có lợi, bổ ích',
        '慎重': 'Thận trọng',
        '敏感': 'Nhạy cảm, mẫn cảm',
        '過敏': 'Nhạy cảm, nóng nảy, hoảng hốt',
        '高揚': 'Nâng cao tinh thần',
        '方策': 'Đối sách',
        '対策': 'Biện pháp',
        '政策': 'Chính sách',
        '索引': 'Mục lục',
        '模索': 'Dò dẫm, thăm dò',
        '検索': 'Tìm kiếm',
        '捜索': 'Tìm kiếm, điều tra',
        '先輩': 'Người đi trước',
        '後輩': 'Người đi sau',
        '遠慮': 'Ngại ngần',
        '配慮': 'Lo nghĩ, lo toan, lo ngại',
        '苦慮': 'Căng thẳng đầu óc, lo lắng',
        '考慮': 'Xem xét, suy tính, quan tâm',
        '避難': 'Sơ tán',
        '回避': 'Tránh né',
        '逃避': 'Thoát',
        '合唱': 'Hợp xướng',
        '復唱': 'Lặp lại, kể lại, thuật lại',
        '待遇': 'Đối đãi',
        '境遇': 'Hoàn cảnh, tình huống, điều kiện',
        '厳禁': 'Cấm',
        '厳密': 'Sát sao, chặt chẽ',
        '厳重': 'Nghiêm trọng',
        '厳正': 'Nghiêm chỉnh, nghiêm túc',
        '開催': 'Tổ chức',
        '催促': 'Thúc giục, giục giã',
        '主催': 'Đăng cai, chủ trì, chủ tọa',
        '礼儀': 'Lễ nghi',
        '行儀': 'Cách cư xử',
        '儀式': 'Nghi thức, nghi lễ',
        '組織': 'Tổ chức',
        '織物': 'Vải dệt',
        '過疎': 'Sự giảm dân số',
        '疎遠': 'Xa cách',
        '疎外': 'Xa lánh',
        '一致': 'Nhất trí, thống nhất',
        '合致': 'Thống nhất quan điểm',
        '顧客': 'Khách hàng, khách',
        '顧問': 'Cố vấn, tư vấn, khuyên bảo',
        '既婚': 'Đã có gia đình, đã kết hôn',
        '既存': 'Tồn tại, cái có sẵn...',
        '開拓': 'Khai thác, khai phá',
        '山脈': 'Dãy núi',
        '文脈': 'Văn cảnh, ngữ cảnh, mạch văn',
        '人脈': 'Kết nối con người, mối quan hệ',
        '宣伝': 'Tuyên truyền, thông tin',
        '宣言': 'Tuyên ngôn, thông báo, tuyên bố',
        '促進': 'Xúc tiến, thúc đẩy',
        '円滑': 'Trôi chảy, trơn tru',
        '滑稽': 'Ngố , lố bịch, buồn cười pha trò',
        '秘密': 'Bí mật',
        '秘書': 'Bí thư, thư ký',
        '姿勢': 'Tư thế, điệu bộ, thái độ',
        '需要': 'Nhu cầu, vật nhu yếu',
        '店舗': 'Cửa hàng, cửa hiệu',
        '舗装': 'Tráng nhựa, rải nhựa đường',
        '把握': 'Sự lĩnh hội, nắm vững',
        '握手': 'Bắt tay',
        '伝統': 'Truyền thống',
        '統計': 'Thống kê',
        '統一': 'Thống nhất',
        '括弧': 'Dấu ngoặc đơn, trong ngoặc',
        '統括': 'Thống nhất',
        '一括': 'Gộp, tổng cộng, cùng',
        '痩身': 'Cơ thể mảnh mai, dáng thon thả',
        '行為': 'Hành vi, hành động',
        '為替': 'Hối đoái, ngân phiếu',
        '負債': 'Mắc nợ, nợ nần',
        '債券': 'Trái phiếu, giấy, phiếu nợ',
        '債務': 'Món nợ, tiền nợ',
        '株価': 'Giá cổ phiếu',
        '掛算': 'Nhân, phép tính nhân, nhân lên',
        '掛金': 'Tiền trả góp',
        '患者': 'Bệnh nhân, người ốm',
        '衛生': 'Vệ sinh',
        '衛星': 'Vệ tinh',
        '自衛': 'Tự vệ',
        '防衛': 'Bảo vệ, phòng thủ',
        '隊長': 'Đội trưởng, chỉ huy',
        '随分': 'Khá, tương đối, rất',
        '難易': 'Độ khó, dễ hay khó',
        '疾病': 'Bệnh tật',
        '疾患': 'Bệnh tật, căn bệnh',
        '臨時': 'Lâm thời, tạm thời',
        '臨床': 'Lâm sàng',
        '注射': 'Tiêm chủng',
        '発射': 'Bắn, phóng xạ',
        '反射': 'Phản quang, phản chiếu',
        '福祉': 'Phúc lợi',
        '文献': 'Văn kiện',
        '貢献': 'Cống hiến; đóng góp',
        '献立': 'Thực đơn; menu',
        '委託': 'Sự ủy thác; sự nhờ làm',
        '宮殿': 'Cung điện, bảo điện',
        '洋梨': 'Quả lê phương Tây',
        '多岐': 'Lạc đề (nói và viết), thác nước',
        '良心': 'Lương tâm',
        '良質': 'Bản chất tốt',
        '改良': 'Cải thiện, cải tiến',
        '道徳': 'Đạo đức',
        '淡水': 'Nước ngọt',
        '冷淡': 'Thờ ơ, dửng dưng',
        '浜辺': 'Bãi biển, bờ biển',
        '制覇': 'Chinh phục',
        '連覇': 'Giành chiến thắng liên tiếp',
        '世紀': 'Thế kỷ',
        '稲光': 'Tia chớp',
        '稲作': 'Trồng lúa',
        '稲穂': 'Bông lúa',
        '古墳': 'Mộ cổ',
        '聖書': 'Kinh Thánh',
        '神聖': 'Linh thiêng, thiêng liêng',
        '憲法': 'Hiến pháp',
        '派遣': 'Phái đi',
        '立派': 'Có dáng, đàng hoàng, hào hoa, rạng rỡ',
        '派手': 'Bảnh, màu mè, lòe loẹt',
        '遷都': 'Sự dời đô',
        '変遷': 'Sự thăng trầm',
        '資源': 'Tài nguyên',
        '起原': 'Nguồn gốc; khởi nguyên',
        '財源': 'Ngân quỹ, nguồn tài chính',
        '語源': 'Nguồn gốc của từ; từ nguyên',
        '佐藤': 'Tên riêng của người Nhật',
        '加藤': 'Tên riêng của người Nhật',
        '摂政': 'Quan nhiếp chính; chức vụ quan nhiếp chính',
        '摂取': 'Hấp thụ; hấp thu',
        '摂氏': 'Thang chia nhiệt độ Celsius',
        '倉庫': 'Kho hàng, kho; nhà kho',
        '征服': 'Sự chinh phục; chinh phục, xâm chiếm',
        '幕府': 'Mạc phủ',
        '絶滅': 'Hủy diệt, tiêu trừ, triệt hạ',
        '滅亡': 'Diệt vong',
        '漂着': 'Dạt vào',
        '鎖国': 'Bế quan tỏa cảng, biệt lập',
        '連鎖': 'Dây xích, hệ thống, chuỗi',
        '封鎖': 'Phong tỏa',
        '閉鎖': 'Phong bế; phong tỏa, đóng cửa',
        '根拠': 'Căn cứ',
        '拠点': 'Cứ điểm',
        '奉仕': 'Phụng sự',
        '還元': 'Hoàn nguyên (hóa học); hoàn trả (thuế, lợi ích)',
        '返還': 'Trở về; hoàn trả; trả lại',
        '帝国': 'Đế quốc, vương quốc',
        '昭和': 'Thời kỳ Chiêu Hòa',
        '初詣': 'Việc đi lễ chùa ngày đầu năm',
        '不吉': 'Điều chẳng lành không may',
        '俳句': 'Bài cú, thơ Hai Ku',
        '俳優': 'Diễn viên nghệ sĩ',
        '文句': 'Câu văn, than phiền kêu ca',
        '語句': 'Câu cú, cụm từ',
        '陶器': 'Đồ gốm sứ',
        '陶芸': 'Nghệ thuật chế tác gốm sứ',
        '撲滅': 'Tiêu diệt, hủy diệt',
        '相撲': 'Vật SUMO',
        '土俵': 'Đấu trường, vũ đài',
        '忍者': 'Ninja của nhật',
        '忍耐': 'Sự nhẫn nại; sự chịu đựng',
        '幽霊': 'Ma quỷ',
        '太鼓': 'Cái trống',
        '亭主': 'Ông chủ, Người chồng, người chủ nhà',
        '抹茶': 'Trà xanh',
        '漆器': 'Đồ gỗ, đồ sơn mài',
        '頂戴': 'Nhận (bản thân), tôi xin nhận',
        '民謡': 'Con dao',
        '童謡': 'Bài hát đồng dao',
        '稽古': 'Khổ luyện, luyện tập, rèn luyện trong học tập',
        '師匠': 'Sư phụ, thầy, Bác thợ cả',
        '巨匠': 'Giáo sư',
        '扇子': 'Quạt giấy',
        '漫画': 'Manga, truyện tranh, tranh biếm họa',
        '怪物': 'Quái vật',
        '怪獣': 'Quái thú',
        '碁盤': 'Bàn cờ',
        '将棋': 'Cờ tướng',
        '遺跡': 'Di tích',
        '遺産': 'Tài sản để lại; di sản',
        '遺族': 'Gia quyến (của người đã mất)',
        '史跡': 'Di tích lịch sử',
        '足跡': 'Vết chân; dấu chân',
        '追跡': 'Đuổi bắt, truy bắt',
        '垣根': 'Hàng rào',
        '石垣': 'Tường đá; thành đá',
        '城郭': 'Tòa thành; lâu đài',
        '輪郭': 'Đường viền; đường bao',
        '妖怪': 'Quái vật, yêu quái, ma',
        '天井': 'Trần nhà',
        '井戸': 'Cái giếng',
        '廊下': 'Hành lang',
        '回廊': 'Hành lang',
        '耐熱': 'Sự chịu nhiệt',
        '耐震': 'Chống lại sự động đất; chịu được động đất',
        '特殊': 'Đặc biệt; đặc thù',
        '老衰': 'Tình trạng lão suy; sự suy yếu do tuổi già',
        '衰退': 'Suy thoái, Suy tàn',
        '富豪': 'Phú ông; phú hào; người giàu có',
        '豪雨': 'Mưa to; mưa như trút nước',
        '豪華': 'Rực rỡ; tráng lệ; xa xỉ; phô trương',
        '華麗': 'Hoa lệ; tráng lệ; lộng lẫy; hoành tráng',
        '色彩': 'Màu sắc',
        '彫刻': 'Điêu khắc',
        '傑作': 'Kiệt tác; kiệt xuất; tác phẩm lớn',
        '一遍': 'Một lần',
        '郷里': 'Quê; cố hương; quê cũ; quê hương',
        '唯一': 'Duy nhất; chỉ có một; độc nhất',
        '我慢': 'Nhẫn nại, nhẫn nhịn',
        '自我': 'Tự mình, bản ngã',
        '剛性': 'Cứng; cứng rắn; khó làm',
        '先端': 'Mũi nhọn; điểm mút; rìa ngoài',
        '極端': 'Cực đoan, cứng nhắc',
        '端的': 'Rõ ràng; thẳng thắn',
        '半端': 'Một nửa đoạn; không hoàn chỉnh; chia lẻ',
        '道端': 'Ven đường; vệ đường',
        '風呂': 'Bể tắm, bồn tắm',
        '嗅覚': 'Khứu giác',
        '蛇口': 'Con rắn',
        '捻出': 'Nghĩ ra đề xuất ra giải pháp',
        '花壇': 'Vườn hoa',
        '教壇': 'Bục Giảng',
        '払拭': 'Lau chùi, quét ra khỏi, xua tan',
        '結晶': 'Tinh thể, kết tinh',
        '液晶': 'Tinh dịch',
        '拍手': 'Sự vỗ tay',
        '爆弾': 'Quả bom, lựu đạn',
        '弾圧': 'Đàn áp',
        '雑巾': 'Vải che bụi',
        '頭巾': 'Mũ trùm đầu che mặt',
        '付近': 'khăn lau',
        '栓抜': 'Cái mở bia',
        '椅子': 'Cái ghế',
        '炊事': 'Việc bếp',
        '書斎': 'Phòng đọc thư phòng',
        '辞典': 'Từ điển',
        '古典': 'Cổ điển',
        '原典': 'Bản chính',
        '鍵盤': 'Chốt, khóa',
        '整頓': 'Ngăn nắp, trật tự, gọn gàng chỉnh đốn',
        '朱肉': 'Hộp mực để đóng dấu',
        '鉛筆': 'Chì',
        '脚本': 'Kịch bản',
        '脚色': 'Viết kịch bản',
        '失脚': 'Bị giáng chức, thất bại',
        '操縦': 'Việc điều hành, việc điều khiển',
        '刃物': 'Dụng cụ có cạnh sắc, dao kéo',
        '亀裂': 'Vết nứt, khe nứt',
        '塗装': 'Sơn phủ ngoài',
        '豚肉': 'Thịt heo',
        '海賊': 'Đạo tặc, cướp biển',
        '気泡': 'Bọt khí',
        '冗談': 'Đùa cợt, trò đùa',
        '冗長': 'Rườm ra, dư thừa',
        '愚直': 'Than thở, than vãn',
        '矢印': 'Mũi tên chỉ hướng',
        '牧場': 'Bãi cỏ, bãi chăn',
        '遊牧': 'Du mục',
        '牧畜': 'Sự chăn nuôi',
        '牧師': 'Linh mục, ng chăn nuôi',
        '譲歩': 'Nhượng bộ',
        '褒美': 'Phần thưởng',
        '麵類': 'Bún, miến',
        '捕鯨': 'Sự bắt cá voi',
        '玩具': 'Đồ chơi',
        '裁縫': 'Khâu vá',
        '羊毛': 'Len lông cừu',
        '寸法': 'Số đo kích thước',
        '寸評': 'Bài phê bình vắn tắt',
        '寸断': 'Cắt ra từng mẩu',
        '余興': 'Giải trí, vui chơi, tiếp đãi',
        '新興': 'Sự tăng lên , phát triển',
        '振興': 'Khuyến khích, khích lệ',
        '興奮': 'Hưng phấn',
        '沿岸': 'Bờ biển',
        '全盛': 'Thịnh vượng , phồn vinh',
        '盛大': 'Kỷ nguyên thịnh vượng, vĩ đại to lớn',
        '繫盛': 'Phồn vinh thịnh vượng',
        '海峡': 'Eo biển',
        '干潮': 'Nước triều rút, thủy triều rút',
        '満潮': 'Hải triều, thủy triều lên cao',
        '風潮': 'Phong trào, trào lưu',
        '故郷': 'Bản quán, quê hương',
        '郷愁': 'Nỗi nhớ nhà, nỗi sầu xa xứ',
        '郷土': 'Cố hương, quê cũ, quê hương',
        '緯度': 'Vĩ độ',
        '経緯': 'Địa vị, quan điểm, thái độ',
        '山岳': 'Vùng núi, vùng đồi núi.',
        '信仰': 'Tín ngưỡng',
        '畏敬': 'Sự tôn kính, kính trọng.',
        '盆地': 'Chỗ trũng, lòng chảo',
        '山裾': 'Chân núi.',
        '歌碑': 'Bia khắc bài thơ đoản ca',
        '軍艦': 'Tàu chiến',
        '至急': 'Cấp tốc, ngay lập tức.',
        '夏至': 'Ngày dài hơn đêm',
        '冬至': 'Tiết đông chí, đêm dài hơn ngày.',
        '慢性': 'Mãn tính',
        '自慢': 'Khoác lác, tự kiêu, khoe khoang.',
        '怠慢': 'Thiếu sót , chần chừ.',
        '船舶': 'Tàu thủy, tàu chiến.',
        '撤退': 'Rút lui, rút khỏi.',
        '撤廃': 'Loại bỏ, hoàn cảnh',
        '撤去': 'Thu hồi, rút lui, hủy bỏ bãi bỏ.',
        '丘陵': 'Đồi, gò, quả đồi',
        '渓谷': 'Đèo ải, thung lũng.',
        '起伏': 'Gợn sóng nhấp nhô chuyển động sóng',
        '汽車': 'Xe lửa tàu hỏa',
        '汽船': 'Thuyền máy, xuồng máy',
        '帆船': 'Thuyền buồm.',
        "集会": "Cuộc hội họp, buổi tụ họp",
        "集合": "Tập hợp, tụ tập",
        "重力": "Trọng lực, lực hấp dẫn",
        "重症": "Bệnh nặng, tình trạng nghiêm trọng",
        "野良": "Hoang, thả rông, không nuôi nhốt",
        "靴下": "Tất, bít tất",
        "預金": "Tiền gửi, tiền tiết kiệm",
        "風前": "Trước gió; mong manh, sắp tắt",
        "飛沫": "Giọt bắn, giọt nước bọt",
        "食費": "Chi phí ăn uống",
        "養子": "Con nuôi",
        "高知": "Tỉnh/cố đô, thành phố Kochi",
        "高等": "Cao cấp, bậc cao, giáo dục cao cấp",
        "鬼畜": "Quỷ dữ, thú dữ; ác nhân, người vô nhân tính",
        "鬼頭": "Họ Kito; đầu quỷ trong ngữ cảnh thần thoại",
        "魅了": "Mê hoặc, say mê",
        "魅力": "Sức hút, sức quyến rũ",
        "魔力": "Ma lực, sức mạnh phép thuật",
        "鼻歌": "Hát nhẩm, hát thầm",
        "霊力": "Linh lực, sức mạnh tâm linh",
        "霊媒": "Nhà ngoại cảm, người làm môi giới với linh hồn",
        "霊感": "Năng lực ngoại cảm, cảm hứng, linh cảm",
        "青年": "Thanh niên",
        "佐渡": "Đảo Sado, thuộc tỉnh Niigata, Nhật Bản",
        "世紀": "thế kỷ; khoảng thời gian 100 năm",
        "世話": "sự chăm sóc, giúp đỡ; việc trông nom",
        "両親": "cha mẹ; cả bố lẫn mẹ",
        "中庭": "sân trong; khoảng sân nằm giữa hoặc bên trong một tòa nhà",
        "中身": "phần bên trong; nội dung, ruột bên trong của một vật",
        "丹田": "đan điền; vùng bụng dưới được xem là trung tâm năng lượng trong một số môn võ và thực hành phương Đông",
        "主人": "chủ nhân, chủ nhà; chồng (cách dùng truyền thống, tùy ngữ cảnh)",
        "主犯": "thủ phạm chính; kẻ chủ mưu trong một vụ án",
        "伝統": "truyền thống; phong tục hoặc tập quán được truyền lại qua nhiều thế hệ",
        "伝説": "truyền thuyết; huyền thoại",
        "余裕": "sự dư dả, khoảng trống hoặc thời gian dự phòng; sự bình tĩnh, thong thả",
        "作戦": "chiến lược, kế hoạch hành động; kế hoạch tác chiến",
        "作業": "công việc; thao tác hoặc quá trình thực hiện một nhiệm vụ",
        "借金": "khoản nợ; tiền vay",
        "値段": "giá tiền; mức giá",
        "催涙": "làm chảy nước mắt; thường gặp trong từ 催涙ガス (khí cay, hơi cay)",
        "俳優": "diễn viên; người biểu diễn trong phim hoặc sân khấu",
        "供物": "lễ vật; vật phẩm dâng cúng",
        "依頼": "lời yêu cầu, lời nhờ vả; sự ủy thác",
        "価値": "giá trị; mức độ đáng quý hoặc hữu ích",
        "避難": "sự sơ tán; việc lánh nạn",
        "邪魔": "sự cản trở, phiền toái; vật hoặc người gây vướng víu",
        "部品": "bộ phận; linh kiện",
        "部員": "thành viên của một câu lạc bộ hoặc một bộ phận",
        "部室": "phòng sinh hoạt của câu lạc bộ",
        "部長": "trưởng phòng hoặc trưởng bộ phận; trưởng câu lạc bộ (tùy ngữ cảnh)",
        "配管": "đường ống; hệ thống lắp đặt ống dẫn",
        "配達": "việc giao hàng; sự chuyển phát",
        "酪農": "nghề chăn nuôi bò sữa; ngành sản xuất sữa từ vật nuôi",
        "酸素": "ôxy",
        "釈迦": "Đức Phật Thích Ca; Phật Thích Ca Mâu Ni",
        "長官": "quan chức đứng đầu một cơ quan; tổng trưởng hoặc cục trưởng (tùy cơ quan)",
        "門限": "giờ giới nghiêm; giờ phải về nhà",
        "政府": "chính phủ",
        "故障": "sự hỏng hóc; trục trặc hoặc sự cố của máy móc, thiết bị",
        "節税": "việc giảm hoặc tối ưu hóa số thuế phải nộp một cách hợp pháp",
        "範囲": "phạm vi; giới hạn",
        "粗末": "sơ sài, tồi tàn hoặc kém chất lượng; đối xử không chu đáo",
        "粘液": "chất nhầy; dịch nhầy",
        "精製": "sự tinh chế; quá trình loại bỏ tạp chất",
        "純白": "trắng tinh; màu trắng thuần khiết",
        "素朴": "mộc mạc, giản dị; chân chất",
        '主義': 'chủ nghĩa; hệ thống tư tưởng hoặc niềm tin',
        '予選': 'vòng loại; cuộc thi hoặc trận đấu để chọn ra người hoặc đội xuất sắc nhất',
        "細胞": "tế bào",
        "終了": "sự kết thúc; việc hoàn tất",
        "経済": "kinh tế; hệ thống sản xuất, phân phối và tiêu thụ của cải",
        "経過": "diễn biến, quá trình; sự trôi qua (của thời gian)",
        "結局": "cuối cùng; rốt cuộc",
        "結末": "kết cục; phần kết của một câu chuyện hoặc sự việc",
        "結界": "kết giới; ranh giới hoặc vùng được phong ấn trong tín ngưỡng, truyện giả tưởng",
        "給料": "tiền lương; lương",
        "維持": "sự duy trì; giữ cho trạng thái hoặc hoạt động tiếp tục",
        "総理": "thủ tướng; cách gọi tắt của 総理大臣",
        'マンション': 'apartment',
        'ソウル': 'Seoul',
        'ハムスター': 'hamster',
        'セキュリティー': 'security',
        'ストーカー': 'stalker',
        'タイミング': 'timing',
        'プライベート': 'private',
        'くれる': '',
        'くれ': '',
        'こちら': '',
        'いただけ': '',
        '過ぎ': '',
        'なら': '',
        'させ': '',
        'すれ': '',
        'しまう': '',
        'しまっ': '',
        'なり': '',
        'みたい': '',
        'られる': '',
        'れる': '',
        'つもり': '',
        'ところ': '',
        'とりあえず': '',
        'なんて': '',
        'もしもし': '',
        'もちろん': '',
        'もらっ': '',
        '行く': ''
    }

    // ============== observe ==============
    let domChanged = false;
    const observer = new MutationObserver(mutations => {
        if (!enableInsertRomaji) {
            return;
        }
        if (domChanged) {
            return;
        }
        for (let mutation of mutations) {
            for (let node of mutation.addedNodes) {
                if (excludeTags.has(node.nodeName.toLowerCase())) {
                    continue;
                }
                const parent = node.parentNode;
                if (parent) {
                    if (excludeTags.has(parent.nodeName.toLowerCase())) {
                        continue;
                    }
                    if (parent.classList && parent.classList.contains('chrome-ext-furigana-translation')) {
                        continue;
                    }
                }

                domChanged = true;
                setTimeout(function () {
                    if (!domChanged) {
                        return;
                    }
                    try {
                        scanDocument();
                    } finally {
                        domChanged = false;
                    }
                }, 100);
                return;
            }
        }
    });

    // ============== kuromoji ==============
    const tokenizerPromise = new Promise(function (resolve, reject) {
        kuromoji
            .builder({ dicPath: chrome.runtime.getURL("kuromoji/dict/") })
            .build(function (err, tokenizer) {
                if (tokenizer) {
                    resolve(tokenizer);
                } else {
                    reject(err);
                }
            });
    });
    let tokenizer = null;

    // ============== init ==============
    async function init() {
        const configs = await new Promise(function (resolve) {
            chrome.storage.sync.get(resolve);
        });

        // Load pitch accent cache (merge additional cache if present)
        const storageData = await new Promise(function (resolve) {
            chrome.storage.local.get(['pitchAccentCache', 'pitchAccentCacheAdditional', 'kanjiCache', 'kanjiCacheAdditional'], resolve);
        });
        pitchAccentCache = Object.assign({}, storageData.pitchAccentCache || {}, storageData.pitchAccentCacheAdditional || {});
        kanjiCache = Object.assign({}, storageData.kanjiCache || {}, storageData.kanjiCacheAdditional || {});

        const globalDisabled = configs['globalDisabled'] || false;
        const disabledDomains = configs['disabledDomains'] || [];
        tokenizer = await tokenizerPromise;
        enableInsertRomaji = !(globalDisabled || disabledDomains.includes(location.host) || window.location.hostname.includes('github.com'));
        chrome.runtime.sendMessage({ type: 'current-tab-state-change', content: enableInsertRomaji });
        observer.observe(document, { childList: true, subtree: true });
        const style = document.createElement('style');
        style.textContent = `
            .toast-container {
                position: fixed;
                top: ${window.location.hostname.includes('youtube.com') ? '300px' : '10px'};
                right: 10px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .toast {
                width: 320px;
                padding: 12px 16px;
                border-radius: 8px;
                color: #fff;
                font-size: 34px;
                line-height: 1.4;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);

                opacity: 0;
                transform: translateY(-10px);
                animation: toast-in 0.25s ease forwards;
            }

            .toast.hidden    { display: none; }
            .toast.success   { background: #4caf50; }
            .toast.error     { background: #f44336; }
            .toast.info      { background: #2196f3; }
            .toast.warning   { background: #ff9800; }
            .toast.random1   { background: #ff00d0; }
            .toast.random2   { background: #00ddff; }
            .toast.highlight { background: #ddff00 !important; color: black !important; color-scheme: light only; }

            .toast.hide {
                animation: toast-out 0.25s ease forwards;
            }

            @keyframes toast-in {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes toast-out {
                to {
                    opacity: 0;
                    transform: translateY(-10px);
                }
            }

            .chrome-ext-furigana-meaning {
                display: block;
                margin-top: 0.12em;
                font-size: 0.58em;
                font-weight: 600;
                line-height: 1.05;
                white-space: nowrap;
            }
            
            div.lln-vertical-view-sub.lln-sentence-wrap.lln-with-play-btn.odd.lln-bigger-item-font.in-scroll.active {
                background-color: yellowgreen !important;
            }

            div.bg-df.box-footer.ng-star-inserted {
                display: none !important;
            }

            [class^="css-"][class*="--DivOverlayBottomContent"] > div > div {
                position: absolute !important;
                top: 2% !important;
                left: 5% !important;
                z-index: 9999 !important;
            }

            [class^="css-"][class*="--DivVideoControlTop"] > div > div {
                position: absolute !important;
                z-index: 9999 !important;
                margin-top: -650px;
                width: 100%;
            }

            [class^="css-"][class*="--DivSecondPartyTagsContainer"], [class^="css-"][class*="--DivMultilineTextContainer"] {
                display: none !important;
            }

            [class^="css-"][class*="--DivVideoClosedCaption"] ruby {
                font-size: 0px !important;
                color: beige;
            }

            [class^="css-"][class*="--DivVideoClosedCaption"] ruby > rt {
                font-size: 3rem !important;
                color: beige !important;
            }

            [class^="css-"][class*="--DivVideoClosedCaption"] ruby > rt > span {
                font-size: 0.8rem !important;
                color: beige !important;
            }

            .subtitle-transcription {
                font-size: 0.5px;
            }

            .subtitle-transcription rt {
                font-size: 2rem !important;
            }
            
            .subtitles > .text.sub-style-outline ruby {
                font-size: 0.2rem;
            }

            .subtitles > .text.sub-style-outline ruby > rt {
                font-size: 2rem;
            }

            .player-timedtext-text-container {
                top: 10% !important;
                left: 15% !important;
                bottom: unset !important;
            }

            .player-timedtext-text-container > span > span {
                visibility: hidden;
            }
            
            .player-timedtext-text-container > span > span > ruby {
                font-size: 0.2rem;
            }

            .player-timedtext-text-container > span > span > ruby > rt {
                font-size: 4.5rem;
                visibility: visible;
            }

            #video-current-sub ruby {
                color: transparent;
                font-size: 0.2rem;
            }

            #video-current-sub ruby > rt {
                color: initial !important;
                font-size: 1.2rem;
            }

            #video-current-sub .border-primary {
                border: none !important;
            }

            #video-current-sub .py-1 {
                padding: 0 !important;
            }

            [class^="css-"][class*="--DivMediaCardOverlay"] {
                flex-direction: row-reverse !important;
            }

            [class^="css-"][class*="--DivMediaCardOverlayTop"] {
                flex-direction: column !important;
            }

            [class^="css-"][class*="--DivMediaCardOverlayBottom"] {
                width: 100% !important;
            }

            ytd-transcript-segment-renderer.active .segment.ytd-transcript-segment-renderer {
                background-color: yellowgreen !important;
                font-size: 25px !important;
                line-height: 45px !important;
            }

            .segment.ytd-transcript-segment-renderer {
                font-size: 20px !important;
                line-height: 36px !important;
            }

            .lln-word[data-word-key$=ja] {
                font-size: 3rem;
                line-height: 4.5rem;
            }

            [id^="youTube_transcript_item_"] {
                line-height: 1.6em !important;
            }

            .live-room-container {
                position: relative;
            }

            .live-room-container [data-e2e="live-content-container"] {
                width: 100% !important;
            }

            .live-room-container [data-e2e="gift-container"] {
                display: none !important;
            }

            div[data-e2e="sponsored-tag"] {
                display: none !important;
            }

            .live-room-container [data-e2e="public-screen-container"] {
                position: absolute;
                top: 0;
                left: 0;
                width: 100% !important;
                height: calc(100% - 80px) !important;
                background: transparent;
            }

            .live-room-container [data-e2e="public-screen-container"] div {
                background: transparent;
                color: aqua;
                font-size: 25px;
            }

            .live-room-container [data-e2e="live-chat-container"] > :first-child {
                height: 500px !important;
            }
            
            .live-room-container [data-e2e="live-chat-container"] > :nth-child(2) {
                visibility: hidden !important;
            }

            .live-room-container [data-e2e="live-chat-container"] > :last-child > div > :first-child {
                background: none !important;
            }

            .live-room-container [data-e2e="live-chat-container"] > :last-child > div > :nth-child(2) > div > div > .w-full > div > :nth-child(2) > :first-child {
                visibility: hidden !important;
            }

            .live-room-container [data-e2e="live-chat-container"] > :last-child > div > :last-child {
                display: none !important;
            }

            .live-room-container [data-e2e="public-screen-live-chat-slot"] > :last-child {
                visibility: hidden !important;
            }
        `;
        document.head.appendChild(style);
        if (window.location.hostname.includes("tiktok.com")) {
            const url = new URL(window.location.href);
            if (url.searchParams.get("lang") !== "ja") {
                url.searchParams.set("lang", "ja");
                window.location.replace(url.toString()); // reload with ?lang=ja
            }
        }

        // Define toast container element
        let container = document.getElementById("toast-container");
        if (!container) {
            container = document.createElement("div");
            container.id = "toast-container";
            container.className = "toast-container";

            document.body.appendChild(container);
            function extractRubyBase(html) {
                const container = document.createElement("div");
                container.innerHTML = html;

                let result = "";

                container.childNodes.forEach(node => {
                    if (node.nodeName === "RUBY") {
                        // get only text nodes (exclude <rt>)
                        node.childNodes.forEach(child => {
                            if (child.nodeType === Node.TEXT_NODE) {
                                result += child.textContent;
                            }
                        });
                    }
                });

                return result;
            }
            document.addEventListener("click", async function (e) {
                const el = e.target.closest(".toast");
                if (!el) return;

                try {
                    e.target.classList.add("hidden");
                    document.querySelectorAll("video, audio").forEach(el => {
                        if (!el.paused) {
                            el.pause();
                        }
                    });
                    window.open("https://github.com/HarryMarch/auto-furigana/edit/main/content-script.js", "_blank");
                    const content = extractRubyBase(el.innerHTML);
                    await navigator.clipboard.writeText(content);

                    // optional: hide after copy
                    // el.classList.add("hidden");

                } catch (err) {
                    console.error("Copy failed:", err);
                }
            });
        }
        // 
        if (enableInsertRomaji) {
            scanDocument();
        }
    }

    init();

    chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
        if (!message) {
            return;
        }
        switch (message.type) {
            case 'set-enabled': {
                if (enableInsertRomaji !== message.content) {
                    enableInsertRomaji = message.content;
                    chrome.runtime.sendMessage({ type: 'current-tab-state-change', content: enableInsertRomaji });
                    if (enableInsertRomaji) {
                        scanDocument();
                    } else {
                        deleteRubies();
                    }
                }
            }
                break;
            case 'is-enabled-on-tab': {
                sendResponse(enableInsertRomaji);
            }
                break;
            case 'is-actual-enabled': {
                sendResponse(enableInsertRomaji);
            }
                break;
        }
    });

    function deleteRubies() {
        const excludeTags = new Set(['script', 'select', 'textarea']);

        function scanRubyNodes(node) {
            if (excludeTags.has(node.nodeName.toLowerCase())) {
                return;
            }
            if (node.nodeName.toLowerCase() === 'ruby') {
                if (node.classList.contains('chrome-ext-furigana')) {
                    const parent = node.parentNode;
                    const textNode = Array.from(node.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
                    if (textNode) {
                        parent.replaceChild(textNode, node);
                    }
                }
                return;
            }
            if (node.hasChildNodes()) {
                node.childNodes.forEach(scanRubyNodes);
            }
        }

        scanRubyNodes(document.body);
    }

    // ============== japanese regexp ==============
    const kanaRegexp = /[ぁ-んァ-ン]/;
    const kanjiRegexp = /[\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u3005\u3007\u3021-\u3029\u3038-\u303B\u3400-\u4DB5\u4E00-\u9FCC\uF900-\uFA6D\uFA70-\uFAD9]/;

    function includesKana(text) {
        return kanaRegexp.test(text);
    }

    function includesKanji(text) {
        return kanjiRegexp.test(text);
    }

    function isKatakana(word) {
        return /^[\u30A0-\u30FF]+$/.test(word);
    }

    function isTwoKanji(word) {
        const kanjiRegex = /[\u4E00-\u9FFF]/g;
        const matches = word.match(kanjiRegex);
        return matches && matches.length === word.length && word.length === 2;
    }

    function isJapaneseAdverb(word) {
        if (typeof word !== "string") return false;
        if (word.length < 4 || word.length > 6) return false;

        // Normalize to handle full-width / half-width consistently
        const w = word.trim();

        // Pattern 1: repetition like ゴロゴロ / ごちゃごちゃ
        // Matches 2+ characters repeated twice
        const repetitionPattern = /^(.{1,3})\1$/;

        // Pattern 2: small tsu (っ or ッ) as second character
        const smallTsuPattern = /^.([っッ]).+/;

        return repetitionPattern.test(w) || smallTsuPattern.test(w);
    }

    // ============== ordered toast queue ==============

    const orderedToastQueue = [];
    let nextToastIndex = 0;

    // Track active (visible) toasts
    const activeToasts = new Set();

    // Current caption/sentence group
    let currentToastGroup = null;
    let toastGroupCounter = 0;

    /**
     * Remove all visible toasts immediately.
     *
     * This is called when a new caption sentence starts.
     */
    function clearPreviousSentenceToasts() {
        const container = document.getElementById("toast-container");

        if (container) {
            container.querySelectorAll(".toast").forEach(toast => {
                toast.remove();
            });
        }

        activeToasts.clear();

        // Invalidate the old queue.
        orderedToastQueue.length = 0;
        nextToastIndex = 0;
    }

    /**
     * Start a new sentence/caption toast group.
     *
     * Every sentence gets its own queue.
     */
    function startToastGroup(groupKey, captionText) {

        // Same sentence -> keep using the existing queue.
        if (
            currentToastGroup &&
            currentToastGroup.key === groupKey &&
            currentToastGroup.captionText === captionText
        ) {
            return currentToastGroup;
        }

        // New sentence -> remove previous sentence's toasts.
        clearPreviousSentenceToasts();

        currentToastGroup = {
            id: ++toastGroupCounter,
            key: groupKey,
            captionText
        };

        return currentToastGroup;
    }

    /**
     * Reserve a position in the current sentence's toast sequence.
     */
    function reserveToastSlot(group) {

        // Do not allow an old sentence to reserve new slots.
        if (!currentToastGroup || group.id !== currentToastGroup.id) {
            return -1;
        }

        const index = orderedToastQueue.length;

        orderedToastQueue.push({
            status: 'pending',
            message: null,
            type: null,
            duration: 2500,
            key: null,
            groupId: group.id
        });

        return index;
    }

    /**
     * Complete a reserved slot.
     */
    function completeToastSlot(
        index,
        message,
        type = 'info',
        duration = 2500,
        group = null
    ) {
        if (index < 0) {
            return;
        }

        const slot = orderedToastQueue[index];

        if (!slot || slot.status !== 'pending') {
            return;
        }

        // Translation belongs to an old sentence.
        if (
            !currentToastGroup ||
            !group ||
            group.id !== currentToastGroup.id ||
            slot.groupId !== currentToastGroup.id
        ) {
            slot.status = 'cancelled';
            return;
        }

        const key = `${type}|${message}`;

        // Skip duplicate toasts inside the current sentence.
        const duplicate =
            orderedToastQueue.some((t, i) =>
                i !== index &&
                t.status === 'completed' &&
                t.key === key
            ) ||
            activeToasts.has(key);

        if (duplicate) {
            slot.status = 'skipped';
        } else {
            slot.status = 'completed';
            slot.message = message;
            slot.type = type;
            slot.duration = duration;
            slot.key = key;
        }

        processOrderedToasts();
    }

    /**
     * Process completed translations in their original order.
     *
     * Only processes the current sentence.
     */
    function processOrderedToasts() {

        while (nextToastIndex < orderedToastQueue.length) {

            const slot = orderedToastQueue[nextToastIndex];

            // Safety: ignore slots from an old sentence.
            if (
                !currentToastGroup ||
                slot.groupId !== currentToastGroup.id
            ) {
                nextToastIndex++;
                continue;
            }

            // Translation hasn't completed yet.
            if (slot.status === 'pending') {
                return;
            }

            nextToastIndex++;

            if (
                slot.status === 'skipped' ||
                slot.status === 'cancelled'
            ) {
                continue;
            }

            showToastElement(slot);
        }
    }

    function showToastElement({ message, type, duration, key, groupId }) {

        // Don't display an old sentence.
        if (
            !currentToastGroup ||
            groupId !== currentToastGroup.id
        ) {
            return;
        }

        const container = document.getElementById("toast-container");

        if (!container) {
            return;
        }

        const toast = document.createElement("div");

        toast.className = `toast ${type}`;
        toast.innerHTML = message;

        // Store group ID directly on the DOM element.
        toast.dataset.toastGroup = String(groupId);

        container.appendChild(toast);

        activeToasts.add(key);

        setTimeout(() => {

            // Toast may already have been removed
            // because a new sentence arrived.
            if (!toast.isConnected) {
                activeToasts.delete(key);
                return;
            }

            toast.classList.add("hide");

            setTimeout(() => {

                if (toast.isConnected) {
                    toast.remove();
                }

                activeToasts.delete(key);

            }, 250);

        }, duration);
    }

    function includesJapanese(text) {
        return includesKana(text) || includesKanji(text);
    }

    // ============== check is page chinese ==============
    let isPageChinese = false;
    if (document.documentElement.lang.includes('zh')) {
        isPageChinese = true;
    } else {
        const pageText = document.body.innerText;
        const matchKana = pageText.match(/[ぁ-んァ-ン]/g);
        const kanaNum = matchKana ? matchKana.length : 0;
        const matchChinese = pageText.match(/[\u3400-\u4DBF\u4E00-\u9FEF\u20000-\u2EBFF]/g);
        const chineseNum = matchChinese ? matchChinese.length : 0;
        isPageChinese = chineseNum && (kanaNum / chineseNum < 0.02);
    }
    if (window.location.hostname.includes('youtube.com') || window.location.hostname.includes('tiktok.com') || window.location.hostname.includes('corodomo.com') || window.location.hostname.includes('videos.com')) {
        isPageChinese = false;
    }

    // ============== scan document ==============
    const captionClassNames = [
        'DivVideoClosedCaption',
        'SpanVideoClosedCaptionLine',
        'ytp-caption-segment',
        'sub-text px-px border-b-2 border-primary'
    ];
    function scanDocument() {
        const stack = [document.body];
        const textNodes = [];
        for (; ;) {
            const node = stack.shift();
            if (!node) {
                break;
            }
            if (node.classList && node.classList.contains('chrome-ext-furigana-translation')) {
                continue;
            }
            if (node.hasChildNodes()) {
                const childNodes = node.childNodes;
                for (let i = 0, len = childNodes.length; i < len; ++i) {
                    const child = childNodes.item(i);
                    if (!excludeTags.has(child.nodeName.toLowerCase())) {
                        stack.push(child);
                    }
                }
            } else if (node.nodeType === Node.TEXT_NODE) {
                textNodes.push(node);
            }
        }
        for (let i = 0, len = textNodes.length; i < len; ++i) {
            createRuby(textNodes[i]);
        }
    }

    function checkFirstLetter(fromCache, fromLibrary) {
        const getFirstLetter = (str) => {
            if (!str) return '';
            const match = str.match(/[a-zA-Z]/);
            return match ? match[0] : '';
        }
        return getFirstLetter(fromCache).toLowerCase() !== getFirstLetter(fromLibrary);
    }

    function getTextWithoutRubyReadings(element) {
        if (!element) {
            return '';
        }

        const clone = element.cloneNode(true);
        clone.querySelectorAll('rt').forEach(rt => rt.remove());
        return clone.innerText || '';
    }

    function setRubyMeaning(rubyElement, meaning) {
        if (!rubyElement || typeof meaning !== 'string') {
            return;
        }
        if (rubyElement.closest?.('.toast')) {
            return;
        }

        const cleanMeaning = meaning.trim().replace('<br>', ' | ');
        if (!cleanMeaning) {
            return;
        }

        const rt = rubyElement.querySelector('rt');
        if (!rt) {
            return;
        }

        let meaningLine = rt.querySelector('.chrome-ext-furigana-meaning');

        if (!meaningLine) {
            meaningLine = document.createElement('span');
            meaningLine.className = 'chrome-ext-furigana-meaning';
            rt.appendChild(meaningLine);
        }

        rt.querySelectorAll(':scope > br').forEach(br => br.remove());

        meaningLine.textContent = cleanMeaning;
    }

    // ============== create ruby ==============
    const specialCases = {
        'た': 'TA',
        'てる': 'TÊRƯ',
        'する': 'SƯRƯ',
        'れる': 'RÊRƯ',
        'ある': 'ARƯ',
        'できる': 'ĐỀKIRƯ',
        'さ': 'SA',
    }
    const specialCaseKeys = Object.keys(specialCases);
    async function createRuby(node) {
        const text = node.nodeValue;
        if (!(
            isPageChinese && includesKana(text) // prevent treating chinese as japanese kanji
            || !isPageChinese && includesJapanese(text)
        )) {
            return;
        }
        const tokens = tokenizer.tokenize(text);
        if (!tokens) {
            return;
        }
        if (!enableInsertRomaji) {
            return;
        }
        const parent = node.parentNode;
        if (!parent) {
            return;
        }
        const captionText = getTextWithoutRubyReadings(parent);
        for (let i = 0, len = tokens.length; i < len; ++i) {
            const token = tokens[i];
            let isCaption = false;
            if (window.location.hostname.includes('netflix.com')) {
                isCaption = node.parentNode?.matches?.('.player-timedtext-text-container > span > span') || false;
            } else if (window.location.hostname.includes('videos.com')) {
                const parentNode = node.parentNode;
                if (parentNode) {
                    if (parentNode.parentNode?.classList?.value === 'text sub-style-outline' && parentNode.nodeName === 'SPAN') {
                        isCaption = true;
                    }
                }
            } else {
                isCaption = node.parentNode && node.parentNode.className && captionClassNames.some(cls => node.parentNode.className.includes(cls));
            }

            const isSpecialCase = (node.parentNode || {}).className === 'mt-2 text-xl font-bold leading-tight text-gray-800 dark:text-white';
            const isWhiteListedNoun = token.pos === "名詞" && !/^[ぁ-んァ-ヶー]{2}$/.test(token.surface_form);
            const isASingleKanji = token.pos === "名詞" && !/^[ぁ-んァ-ヶー]$/.test(token.surface_form) && token.surface_form.length === 1
                && !['者', '島', '出', '次',].includes(token.surface_form)
                && checkFirstLetter(pitchAccentCache[token.surface_form], japanese.romanize(includesKana(token.pronunciation) ? token.pronunciation : token.surface_form));
            const isNani = token.surface_form === 'なん' && pitchAccentCache[token.surface_form].at(-1) !== japanese.romanize(token.pronunciation).at(-1);
            const isBlackListed = BLACK_LISTED_WORDS.has(token.basic_form);
            const isAdverb = isJapaneseAdverb(token.surface_form) || token.pos === "副詞";
            const isAdjective = token.pos === "形容詞" && token.surface_form.length >= 2 && kanjiRegexp.test(token.surface_form[0]);
            const isVerb = token.pos === "動詞";
            const isValid = (isWhiteListedNoun
                || isBlackListed || isAdverb || isVerb || isAdjective) && !COMMON_WORDS.has(token.surface_form) && Number.isNaN(Number(token.surface_form)) && token.surface_form.length >= 2 && token.surface_form.length <= 15;
            const willShowToast = isCaption && isValid;
            const highlightClass = isVerb ? 'error' : highlightClasses[Math.floor(Math.random() * highlightClasses.length)];
            if (isSpecialCase && isValid) {
                const target = document.querySelector(
                    'div.max-h-\\[450px\\].overflow-y-auto.px-3.pb-1'
                );

                const result = target
                    ? [...target.querySelectorAll('.tiptap, .mt-2.text-sm p')]
                        .map(el => el.innerText.trim())
                        .join('\n')
                    : '';

                const p = document.querySelector(
                    'p.mt-2.text-xl.font-bold.leading-tight.text-gray-800.dark\\:text-white'
                );

                const text = p
                    ? [...p.childNodes].reduce((result, node) => {
                        if (node.nodeType === Node.TEXT_NODE) {
                            return result + node.textContent;
                        }

                        if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'RT') {
                            const clone = node.cloneNode(true);
                            clone.querySelectorAll('rt').forEach(rt => rt.remove());
                            return result + clone.textContent;
                        }

                        return result;
                    }, '').trim()
                    : '';

                if (result && text) {
                    chrome.runtime.sendMessage({
                        type: 'save-translated-word',
                        content: { word: text, meaning: result, context: getTextWithoutRubyReadings(p.parentElement) }
                    })
                };
            }
            const word = token.surface_form;
            let rubyMeaning = KANJIS[word] || '';
            let rubyElement = null;
            if (willShowToast) {

                /*
                 * Identify the current caption sentence.
                 *
                 * The caption element itself is the most reliable grouping
                 * mechanism because all words belonging to the same caption
                 * normally share the same parent.
                 */
                const captionElement = node.parentNode;

                /*
                 * Use the caption element itself as the group identity.
                 *
                 * WeakMap isn't necessary here because we only need the
                 * current group.
                 */
                const groupKey = captionElement;

                const toastGroup = startToastGroup(groupKey, captionText);

                // Reserve the original position BEFORE starting translation.
                const toastIndex = reserveToastSlot(toastGroup);

                const targetLang = isWhiteListedNoun && !isKatakana(word) ? 'vi' : 'en';

                const pronunciation = token.pronunciation
                    ? japanese.romanize(token.pronunciation).toLowerCase()
                    : '';

                const nghia = KANJIS[word];
                rubyMeaning = nghia;
                if (nghia) {
                    chrome.runtime.sendMessage({
                        type: 'save-translated-word',
                        content: { word, meaning: nghia, context: toastGroup.captionText }
                    });
                    completeToastSlot(
                        toastIndex,
                        word + '<br>' + nghia,
                        highlightClass,
                        2500,
                        toastGroup
                    );
                } else {
                    // const captionText = node.parentNode?.cloneNode(true);
                    // captionText?.querySelectorAll('rt').forEach(rt => rt.remove());
                    // console.log('@@@ Translating', word, captionText?.textContent);
                    googleTranslate('ja', targetLang, word)
                        .then((meaning) => {

                            /*
                             * IMPORTANT:
                             *
                             * The user may already have moved to another sentence
                             * while this translation was still pending.
                             *
                             * completeToastSlot() will therefore ignore this result
                             * if it belongs to the old sentence.
                             */

                            // Handle an empty or invalid translation.
                            if (typeof meaning !== 'string' || !meaning.trim()) {
                                completeToastSlot(
                                    toastIndex,
                                    null,
                                    'info',
                                    2500,
                                    toastGroup
                                );
                                return;
                            }

                            // Do not show toast when translation equals pronunciation.
                            if (meaning.toLowerCase() === pronunciation) {
                                completeToastSlot(
                                    toastIndex,
                                    null,
                                    'info',
                                    2500,
                                    toastGroup
                                );
                                return;
                            }

                            meaning = meaning
                                .replace('tính từ ', '')
                                .replace('danh từ ', '')
                                .replace('trạng từ ', '')
                                .replace('động từ ', '')
                                .replace('đại từ ', '')
                                .replace('giới từ ', '')
                                .replace('cụm từ ', '');

                            chrome.runtime.sendMessage({
                                type: 'save-translated-word',
                                content: { word, meaning, context: toastGroup.captionText }
                            });

                            const TOO_LONG = 50;

                            if (meaning.length > TOO_LONG) {
                                meaning = meaning.substring(0, TOO_LONG) + '...';
                            }

                            rubyMeaning = meaning;
                            if (rubyElement) {
                                setRubyMeaning(rubyElement, rubyMeaning);
                            }

                            completeToastSlot(
                                toastIndex,
                                word + '<br>' + meaning,
                                highlightClass,
                                2500,
                                toastGroup
                            );
                        })
                        .catch((error) => {

                            console.error(
                                'Translation failed:',
                                word,
                                error
                            );

                            // Release this position even if the request fails.
                            completeToastSlot(
                                toastIndex,
                                null,
                                'info',
                                2500,
                                toastGroup
                            );
                        });
                }
            }

            let dom;
            if (includesKana(token.pronunciation) || includesJapanese(token.surface_form)) {
                dom = document.createElement('ruby');
                dom.classList.add('chrome-ext-furigana');
                willShowToast && dom.classList.add(`color-${highlightClass}`);
                dom.appendChild(document.createTextNode(token.surface_form));
                const rt = document.createElement('rt');
                const nextWord = ((tokens[i + 1] || {}).surface_form || '');
                const needSwitch = isASingleKanji || isNani;
                // if (needSwitch) {
                //     console.log('@@@ Switching pronunciation for', token.surface_form, 'from', token.pronunciation, 'to', pitchAccentCache[token.surface_form]);
                // }
                const baseCase = (!needSwitch && pitchAccentCache[token.surface_form]) || japanese.romanize(
                    includesKana(token.pronunciation) ? token.pronunciation : token.surface_form
                );
                if ((specialCaseKeys.includes(token.surface_form) && (nextWord.startsWith('ん')) || nextWord.startsWith('っ')) || (token.surface_form === 'さ' && ['れ', 'せ', 'れる'].includes(nextWord))) {
                    rt.textContent = specialCases[token.surface_form] || baseCase;
                } else {
                    rt.textContent = baseCase;
                }
                dom.appendChild(rt);
                rubyElement = dom;
                setRubyMeaning(dom, rubyMeaning);
            } else {
                dom = document.createTextNode(token.surface_form);
            }

            if (i === 0) {
                parent.replaceChild(dom, node);
            } else {
                node.after(dom);
            }
            node = dom;
        }
    }

    // ============== google translate ==============
    const googleTranslateCache = {};

    function googleTranslate(sLang, tLang, text) {
        text = (text || '').trim();
        const hash = `${tLang}/${text}`
        if (googleTranslateCache.hasOwnProperty(hash)) {
            return googleTranslateCache[hash];
        }
        return googleTranslateCache[hash] = new Promise(function (resolve) {
            const url = `https://clients5.google.com/translate_a/single?dj=1&dt=t&dt=sp&dt=ld&dt=bd&client=dict-chrome-ex&sl=${sLang}&tl=${tLang}&q=${encodeURIComponent(text)}`;
            chrome.runtime.sendMessage({ type: 'fetch-json', content: url }, function (meaning) {
                resolve(meaning);
            });
        });
    }

    function getYoutubeEmbedVideoInfo() {
        const frame = Array.from(document.querySelectorAll('iframe')).find(iframe => {
            try {
                return new URL(iframe.src).pathname.startsWith('/embed/');
            } catch {
                return false;
            }
        });

        if (!frame) {
            return Promise.resolve(null);
        }

        const targetOrigin = new URL(frame.src).origin;
        const requestId = `${Date.now()}-${Math.random()}`;

        return new Promise(resolve => {
            const timeout = setTimeout(() => {
                window.removeEventListener('message', onMessage);
                resolve(null);
            }, 1000);

            function onMessage(event) {
                if (
                    event.source !== frame.contentWindow ||
                    event.origin !== targetOrigin ||
                    event.data?.type !== 'auto-furigana:video-info' ||
                    event.data.requestId !== requestId
                ) {
                    return;
                }

                clearTimeout(timeout);
                window.removeEventListener('message', onMessage);
                resolve(event.data.video);
            }

            window.addEventListener('message', onMessage);
            frame.contentWindow.postMessage({
                type: 'auto-furigana:pause-video-and-get-info',
                requestId
            }, targetOrigin);
        });
    }

    // ============== translation ==============
    const translationDom = document.createElement('div');
    translationDom.classList.add('chrome-ext-furigana-translation');
    document.body.appendChild(translationDom);

    // ============== get mouseover ruby ==============
    let currHoverNode = null;
    document.addEventListener('mouseover', async function (e) {
        translationDom.classList.remove('show');
        let node = e.target;
        if (!node) {
            return;
        }
        if (node.nodeName.toLowerCase() === 'rt') {
            node = node.parentNode;
        }
        currHoverNode = node;
        if (node.nodeName.toLowerCase() === 'ruby'
            && node.classList.contains('chrome-ext-furigana')
        ) {
            const configs = await new Promise(function (resolve) {
                chrome.storage.sync.get(resolve);
            });
            if (configs['translationDisabled']) {
                return;
            }

            await new Promise(function (resolve) {
                setTimeout(resolve, 200);
            });

            if (currHoverNode !== node) {
                return;
            }
            const textNode = Array.from(node.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
            if (!textNode) {
                return;
            }
            const text = textNode.data || '';
            if (text.replace('っ', '').length < 2 || COMMON_WORDS.has(text)) {
                return;
            }
            const contextText = getTextWithoutRubyReadings(node.parentElement);

            getYoutubeEmbedVideoInfo();
            let meaning = await googleTranslate('ja', configs['targetLang'] || 'en', text);
            meaning = meaning
                .replace('tính từ ', '')
                .replace('danh từ ', '')
                .replace('trạng từ ', '')
                .replace('động từ ', '')
                .replace('đại từ ', '')
                .replace('giới từ ', '')
                .replace('cụm từ ', '');
            chrome.runtime.sendMessage({
                type: 'save-translated-word',
                content: { word: text, meaning, context: contextText }
            });
            let kanjiInfo = '';
            text.split('').forEach(char => {
                if (kanjiCache[char]) {
                    kanjiInfo += char + ': ' + kanjiCache[char] + '<br>';
                }
            });
            const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            })[char]);
            const contextHtml = contextText
                ? contextText.split(text).map(escapeHtml).join(`<strong style="color: red;">${escapeHtml(text)}</strong>`)
                : '';

            if (meaning) {
                translationDom.innerHTML = (kanjiInfo ? kanjiInfo + '<br>' : '') + meaning + (contextHtml ? '<br><br>' + contextHtml : '');
            } else {
                return;
            }

            const rect = node.getBoundingClientRect();
            translationDom.style.top = (rect.bottom + 2) + 'px';
            translationDom.style.left = rect.left + 'px';
            translationDom.classList.add('show');
        }
    });

    document.addEventListener('scroll', function () {
        translationDom.classList.remove('show');
    });

    document.addEventListener('click', function (e) {
        const target = e.target;
        if (!(target instanceof Element) || typeof speechSynthesis === 'undefined') {
            return;
        }

        const ruby = target.closest('ruby.chrome-ext-furigana');
        if (ruby) {
            return;
        }

        const range = document.caretRangeFromPoint(e.clientX, e.clientY);
        const textNode = range?.startContainer;
        const parentElement = textNode?.parentElement;
        if (
            !textNode ||
            textNode.nodeType !== Node.TEXT_NODE ||
            !parentElement?.closest('p, span') ||
            parentElement.closest('ruby')
        ) {
            return;
        }

        const text = textNode.textContent || '';
        const word = typeof Intl.Segmenter === 'function'
            ? Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(text))
                .find(({ segment, index, isWordLike }) =>
                    isWordLike &&
                    range.startOffset >= index &&
                    range.startOffset < index + segment.length
                )?.segment || ''
            : '';
        if (!word) {
            return;
        }

        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        const englishVoice = speechSynthesis.getVoices()
            .find(voice => voice.lang.toLowerCase().startsWith('en'));
        if (englishVoice) {
            utterance.voice = englishVoice;
        }
        speechSynthesis.speak(utterance);
    });

    // ============== YouTube Ask button click detection ==============
    document.addEventListener('click', function (e) {
        const target = e.target;
        if (!(target instanceof Element)) {
            return;
        }

        const clickedAskButton = e.composedPath().some(node =>
            node instanceof Element && node.matches(
                'button-view-model.you-chat-entrypoint-button, button-view-model.you-chat-entrypoint-button button'
            )
        );
        if (clickedAskButton) {
            function findInOpenShadowRoots(selector, root = document) {
                const match = root.querySelector(selector);
                if (match) {
                    return match;
                }

                for (const element of root.querySelectorAll('*')) {
                    if (element.shadowRoot) {
                        const shadowMatch = findInOpenShadowRoots(selector, element.shadowRoot);
                        if (shadowMatch) {
                            return shadowMatch;
                        }
                    }
                }

                return null;
            }

            function formatVideoTimestamp(seconds) {
                const totalSeconds = Math.floor(Math.max(0, seconds));
                const hours = Math.floor(totalSeconds / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const remainingSeconds = totalSeconds % 60;

                if (hours > 0) {
                    return `${hours}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
                }

                return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
            }

            console.log('YouTube Ask button click detected');
            if (document.getElementById('my-custom-bookmark-button')) {
                return;
            }

            const bookmarkButton = document.createElement('button');
            bookmarkButton.id = 'my-custom-bookmark-button';
            bookmarkButton.type = 'button';
            bookmarkButton.textContent = 'Bookmark';
            bookmarkButton.setAttribute('aria-label', 'Bookmark this video');
            bookmarkButton.style.cssText = 'position: fixed; top: 250px; left: 2px; z-index: 2147483647; padding: 10px 14px; border: 0; border-radius: 4px; background: #c00; color: #fff; font: 14px sans-serif; cursor: pointer; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);';
            bookmarkButton.addEventListener('click', function () {
                const video = findInOpenShadowRoots('video.html5-main-video') || findInOpenShadowRoots('video');
                const textarea = findInOpenShadowRoots('form.chatInputViewModelChatInputForm textarea.chatInputViewModelChatInput');
                if (!video || !textarea) {
                    console.warn('Could not find the YouTube video or chat textarea');
                    return;
                }

                const timestamp = `${formatVideoTimestamp(video.currentTime - 0.75)} `;
                const hasWord = /[\p{L}\p{N}]/u.test(textarea.value);
                const prompt = 'Please pull out the target word from the transcript with the following timestamps and the full sentence it appears in, making sure to bold the word:';
                const value = hasWord ? textarea.value : `${prompt} `;
                const start = textarea.selectionStart ?? value.length;
                const end = textarea.selectionEnd ?? value.length;
                const insertionPoint = hasWord ? start : value.length;
                const insertionEnd = hasWord ? end : value.length;
                const prefix = insertionPoint > 0 && !/\s$/.test(value.slice(0, insertionPoint)) ? ' ' : '';
                const insertion = prefix + timestamp;
                const updatedValue = value.slice(0, insertionPoint) + insertion + value.slice(insertionEnd);
                const valueSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
                if (valueSetter) {
                    valueSetter.call(textarea, updatedValue);
                } else {
                    textarea.value = updatedValue;
                }
                textarea.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
                textarea.focus();
                textarea.setSelectionRange(insertionPoint + insertion.length, insertionPoint + insertion.length);
            });
            document.body.appendChild(bookmarkButton);
        }
    });
})();
