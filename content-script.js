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
        'いろいろ', 'いえ', 'まず', '皆さん', 'ちゃん', 'OK', 'よろしく', '日本語', 'うっ', '食べ物', 'ああ', '日本人', '白い', '能力', 'オカルン', 'アイラ', 'ジブン', 'チーズ', '入っ', '帰り', '帰る', '帰ろ', '戻る', '戻ろ', '寒い', '新しい', '歌手', '死ん', '難しい', '面白い', '君たち', '安い', '悪い', '早く', '申し訳', 'きれい', '会う', '泥棒', 'いっ', 'おっ', 'みんな', 'もう一度', 'ゲスト', 'スタート', '大好き', '奥さん', '始まっ', '忘れる', '欲しい', '行け', '長い', '願い', 'ＡＩ', '黒い', 'あたし', 'あんた', 'お待ち', 'オープン', 'サッカー', 'サービス', 'ジャンプ', 'チャンス', 'チャンネル', 'テクニック', 'データ', 'トイレ', 'ニュース', 'ピアノ', 'レベル', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);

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

            .player-timedtext-text-container > span > span > ruby > rt > span {
                font-size: 1.5rem !important;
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
        rt.classList.add('chrome-ext-furigana-rt-for-meaning');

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
