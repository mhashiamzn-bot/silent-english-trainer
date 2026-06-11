// Silent English Trainer - Phrase Database
// Categories: standup, request, opinion, schedule, casual, slack

const PHRASES = [
    // ===== STANDUP / Daily Meeting =====
    {
        id: 1,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "昨日はチケットの調査をしていました。",
        en: "Yesterday I was investigating the ticket.",
        alt: "I spent yesterday looking into the ticket.",
        note: "investigateは「調査する」。look intoも同じ意味でカジュアル。",
        hint: "Yesterday I was ___ing..."
    },
    {
        id: 2,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "今日はこのバグの修正を終わらせる予定です。",
        en: "I'm planning to finish fixing this bug today.",
        alt: "I'll wrap up the bug fix today.",
        note: "wrap up = 終わらせる（カジュアル）。planningよりwillの方が自信がある感じ。",
        hint: "I'm planning to ___..."
    },
    {
        id: 3,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "特にブロッカーはないです。",
        en: "No blockers on my end.",
        alt: "I'm not blocked by anything.",
        note: "on my end = 自分の方では。Stand-upの定番フレーズ。",
        hint: "No blockers ___."
    },
    {
        id: 4,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "レビュー待ちの状態です。",
        en: "I'm waiting on a code review.",
        alt: "It's pending review.",
        note: "waiting on = 〜待ち。waiting forよりカジュアル。",
        hint: "I'm waiting on ___."
    },
    {
        id: 5,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "思ったより時間がかかっています。",
        en: "It's taking longer than I expected.",
        alt: "It's taking more time than I thought.",
        note: "than I expected/thoughtは頻出パターン。",
        hint: "It's taking longer than ___."
    },
    {
        id: 6,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "あと少しで終わります。",
        en: "I'm almost done.",
        alt: "I'm wrapping it up soon.",
        note: "almost done は超頻出。wrap upも便利。",
        hint: "I'm almost ___."
    },
    {
        id: 7,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "この件について誰かと相談したいんですが。",
        en: "I'd like to discuss this with someone.",
        alt: "Can I get someone's input on this?",
        note: "get someone's input = 意見をもらう。",
        hint: "I'd like to ___."
    },
    {
        id: 8,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "PRを2つ出しました。レビューお願いします。",
        en: "I've put up two PRs. Could you review them?",
        alt: "I've submitted two PRs for review.",
        note: "put up a PR = PRを出す。submit もフォーマルに使える。",
        hint: "I've put up ___."
    },
    {
        id: 9,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "デプロイの件、今週中に対応します。",
        en: "I'll handle the deployment by end of this week.",
        alt: "I'll take care of the deployment this week.",
        note: "handle / take care of = 対応する。by end of = 〜までに。",
        hint: "I'll handle ___ by ___."
    },
    {
        id: 10,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "昨日の途中で問題が見つかりました。",
        en: "I ran into an issue midway through yesterday.",
        alt: "I hit a snag yesterday.",
        note: "run into an issue = 問題に遭遇する。hit a snag はカジュアル。",
        hint: "I ran into ___."
    },

    // ===== REQUEST / 依頼・質問 =====
    {
        id: 11,
        category: "request",
        scene: "同僚への依頼",
        ja: "ちょっと聞いてもいいですか？",
        en: "Hey, can I ask you a quick question?",
        alt: "Got a sec? I have a quick question.",
        note: "Got a sec? = ちょっと時間ある？超カジュアル。",
        hint: "Can I ask you ___?"
    },
    {
        id: 12,
        category: "request",
        scene: "同僚への依頼",
        ja: "このコード見てもらえますか？",
        en: "Could you take a look at this code?",
        alt: "Mind taking a look at this code?",
        note: "take a look at = 見る。Mind ~ing? = 〜してもらえる？（丁寧カジュアル）",
        hint: "Could you take a look at ___?"
    },
    {
        id: 13,
        category: "request",
        scene: "同僚への依頼",
        ja: "ここの仕様がよくわからないんですが。",
        en: "I'm not sure about the spec here.",
        alt: "I'm a bit confused about the spec for this part.",
        note: "I'm not sure about = よくわからない。confusedも使える。",
        hint: "I'm not sure about ___."
    },
    {
        id: 14,
        category: "request",
        scene: "同僚への依頼",
        ja: "手が空いたら教えてください。",
        en: "Let me know when you're free.",
        alt: "Whenever you have time, let me know.",
        note: "when you're free / whenever you have time = 手が空いたら。",
        hint: "Let me know when ___."
    },
    {
        id: 15,
        category: "request",
        scene: "同僚への依頼",
        ja: "このドキュメント、確認してもらえると助かります。",
        en: "It'd be great if you could check this doc.",
        alt: "Would you mind reviewing this document?",
        note: "It'd be great if = 〜してもらえると助かる。自然な依頼表現。",
        hint: "It'd be great if you could ___."
    },
    {
        id: 16,
        category: "request",
        scene: "同僚への質問",
        ja: "これって前にもあった問題ですか？",
        en: "Is this a known issue?",
        alt: "Have we seen this before?",
        note: "known issue = 既知の問題。Have we seen this before?もナチュラル。",
        hint: "Is this a ___?"
    },
    {
        id: 17,
        category: "request",
        scene: "同僚への質問",
        ja: "どこから手をつければいいですか？",
        en: "Where should I start?",
        alt: "What's the best place to start?",
        note: "シンプルが一番。Where should I start?で十分。",
        hint: "Where should I ___?"
    },
    {
        id: 18,
        category: "request",
        scene: "同僚への依頼",
        ja: "アクセス権をもらえますか？",
        en: "Could I get access to that?",
        alt: "Can you grant me access?",
        note: "get access = アクセス権をもらう。grant access はやや正式。",
        hint: "Could I get access to ___?"
    },
    {
        id: 19,
        category: "request",
        scene: "同僚への質問",
        ja: "この変更、あなたに影響ありますか？",
        en: "Does this change affect you?",
        alt: "Will this impact your work?",
        note: "affect / impact = 影響する。",
        hint: "Does this change ___?"
    },
    {
        id: 20,
        category: "request",
        scene: "同僚への依頼",
        ja: "急ぎではないのでいつでも大丈夫です。",
        en: "No rush, whenever works for you.",
        alt: "It's not urgent, take your time.",
        note: "No rush = 急ぎではない。take your time = ゆっくりでいいよ。",
        hint: "No rush, ___."
    },

    // ===== OPINION / 意見・同意・反対 =====
    {
        id: 21,
        category: "opinion",
        scene: "ミーティングで意見",
        ja: "それはいい案だと思います。",
        en: "I think that's a good idea.",
        alt: "That sounds like a solid plan.",
        note: "solid = しっかりした。sounds like で「〜に聞こえる」。",
        hint: "I think that's ___."
    },
    {
        id: 22,
        category: "opinion",
        scene: "ミーティングで意見",
        ja: "少し気になる点があるんですが。",
        en: "I have a slight concern.",
        alt: "One thing I'm a bit worried about...",
        note: "slight concern = 少し気になること。反対意見の前振りに最適。",
        hint: "I have a slight ___."
    },
    {
        id: 23,
        category: "opinion",
        scene: "ミーティングで意見",
        ja: "別のアプローチもありかもしれません。",
        en: "There might be another approach worth considering.",
        alt: "We could also try a different approach.",
        note: "worth considering = 検討する価値がある。やんわり提案。",
        hint: "There might be another ___."
    },
    {
        id: 24,
        category: "opinion",
        scene: "ミーティングで同意",
        ja: "同感です、それで進めましょう。",
        en: "I agree, let's go with that.",
        alt: "Sounds good, let's move forward with that.",
        note: "go with that / move forward with = それで進む。",
        hint: "I agree, let's ___."
    },
    {
        id: 25,
        category: "opinion",
        scene: "ミーティングで意見",
        ja: "それだとスケジュール的に厳しいかもしれません。",
        en: "That might be tight timeline-wise.",
        alt: "I'm not sure we can fit that in the timeline.",
        note: "tight = きつい。-wise = 〜的に（timeline-wise, cost-wise）。",
        hint: "___ might be tight ___-wise."
    },
    {
        id: 26,
        category: "opinion",
        scene: "ミーティングで意見",
        ja: "もう少し情報が必要だと思います。",
        en: "I think we need more information before deciding.",
        alt: "Let's gather more info before we commit.",
        note: "before deciding / before we commit = 決める前に。",
        hint: "I think we need more ___."
    },
    {
        id: 27,
        category: "opinion",
        scene: "ミーティングで同意",
        ja: "まさにそう思っていました。",
        en: "That's exactly what I was thinking.",
        alt: "I was thinking the same thing.",
        note: "exactly what I was thinking = まさに思っていたこと。共感を示す定番。",
        hint: "That's exactly what ___."
    },
    {
        id: 28,
        category: "opinion",
        scene: "ミーティングで反対",
        ja: "そのやり方だとリスクが大きいかも。",
        en: "I feel like that approach might be risky.",
        alt: "I'm a bit concerned about the risk there.",
        note: "I feel like = 〜な気がする。might beで断定を避ける。",
        hint: "I feel like that approach ___."
    },
    {
        id: 29,
        category: "opinion",
        scene: "ミーティングで提案",
        ja: "まず小さく試してみませんか？",
        en: "Why don't we try a small experiment first?",
        alt: "How about we start with a small POC?",
        note: "Why don't we = 〜しませんか？ POC = Proof of Concept。",
        hint: "Why don't we ___?"
    },
    {
        id: 30,
        category: "opinion",
        scene: "ミーティングで確認",
        ja: "認識合ってますか？",
        en: "Are we on the same page?",
        alt: "Does that align with your understanding?",
        note: "on the same page = 認識が合っている。超頻出イディオム。",
        hint: "Are we on the same ___?"
    },

    // ===== SCHEDULE / スケジュール調整 =====
    {
        id: 31,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "来週の火曜日空いてますか？",
        en: "Are you available next Tuesday?",
        alt: "Does next Tuesday work for you?",
        note: "Does ~ work for you? = 〜で大丈夫？ available = 空いている。",
        hint: "Are you available ___?"
    },
    {
        id: 32,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "その時間は別のミーティングが入っています。",
        en: "I have another meeting at that time.",
        alt: "I'm booked at that time, unfortunately.",
        note: "booked = 予定が入っている。I have a conflict もOK。",
        hint: "I have another ___ at ___."
    },
    {
        id: 33,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "30分後ろにずらせますか？",
        en: "Can we push it back by 30 minutes?",
        alt: "Could we move it 30 minutes later?",
        note: "push back = 後ろにずらす。push it up = 前にずらす。",
        hint: "Can we push it back by ___?"
    },
    {
        id: 34,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "カレンダーの招待送ります。",
        en: "I'll send you a calendar invite.",
        alt: "Let me send a cal invite.",
        note: "calendar invite = カレンダー招待。calと略すことも。",
        hint: "I'll send you a ___."
    },
    {
        id: 35,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "今日のミーティング、キャンセルでいいですか？",
        en: "Is it okay to cancel today's meeting?",
        alt: "Can we skip today's meeting?",
        note: "skip = 飛ばす。cancelよりカジュアル。",
        hint: "Is it okay to ___?"
    },
    {
        id: 36,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "このミーティング、15分で終わると思います。",
        en: "I think this meeting will take about 15 minutes.",
        alt: "This should be a quick 15-minute one.",
        note: "should be a quick one = すぐ終わるはず。",
        hint: "I think this will take about ___."
    },
    {
        id: 37,
        category: "schedule",
        scene: "リマインド",
        ja: "明日の締め切り、忘れないでね。",
        en: "Just a reminder, it's due tomorrow.",
        alt: "Heads up, the deadline is tomorrow.",
        note: "heads up = 注意喚起。just a reminder = リマインドだけど。",
        hint: "Just a reminder, ___."
    },
    {
        id: 38,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "今週中に終わらせるのは難しそうです。",
        en: "I don't think I can finish it by end of this week.",
        alt: "It's unlikely I'll get it done this week.",
        note: "I don't think I can = 難しいと思う（断定を避ける表現）。",
        hint: "I don't think I can ___ by ___."
    },
    {
        id: 39,
        category: "schedule",
        scene: "スケジュール調整",
        ja: "午後なら対応できます。",
        en: "I can do it in the afternoon.",
        alt: "The afternoon works for me.",
        note: "works for me = 自分はOK。",
        hint: "I can do it in ___."
    },
    {
        id: 40,
        category: "schedule",
        scene: "リスケ",
        ja: "すみません、リスケしてもいいですか？",
        en: "Sorry, can we reschedule?",
        alt: "Apologies, could we find another time?",
        note: "reschedule = リスケ。find another time = 別の時間を探す。",
        hint: "Sorry, can we ___?"
    },

    // ===== CASUAL / 雑談・カジュアル =====
    {
        id: 41,
        category: "casual",
        scene: "雑談",
        ja: "週末何してた？",
        en: "What did you do over the weekend?",
        alt: "How was your weekend?",
        note: "How was your weekend?が一番自然な会話の入り口。",
        hint: "What did you do ___?"
    },
    {
        id: 42,
        category: "casual",
        scene: "雑談",
        ja: "いいね、楽しそう！",
        en: "Nice, that sounds fun!",
        alt: "That's awesome!",
        note: "sounds fun = 楽しそう。相槌として万能。",
        hint: "Nice, that sounds ___!"
    },
    {
        id: 43,
        category: "casual",
        scene: "ランチ",
        ja: "お昼一緒に行かない？",
        en: "Want to grab lunch together?",
        alt: "Wanna go get lunch?",
        note: "grab lunch = ランチを食べる。grabはカジュアルで便利。",
        hint: "Want to grab ___?"
    },
    {
        id: 44,
        category: "casual",
        scene: "体調",
        ja: "ちょっと体調悪いので今日は早めに上がります。",
        en: "I'm not feeling well, so I'll head out early today.",
        alt: "I'm feeling a bit under the weather, gonna leave early.",
        note: "head out = 帰る。under the weather = 体調悪い（イディオム）。",
        hint: "I'm not feeling well, so ___."
    },
    {
        id: 45,
        category: "casual",
        scene: "感謝",
        ja: "助かりました、ありがとう！",
        en: "That was really helpful, thanks!",
        alt: "Appreciate it, thanks!",
        note: "Appreciate it = ありがとう（カジュアルだけど丁寧）。",
        hint: "___, thanks!"
    },
    {
        id: 46,
        category: "casual",
        scene: "雑談",
        ja: "最近忙しい？",
        en: "Have you been busy lately?",
        alt: "Things been hectic for you?",
        note: "hectic = 忙しい（バタバタした感じ）。",
        hint: "Have you been ___?"
    },
    {
        id: 47,
        category: "casual",
        scene: "励まし",
        ja: "大変だったね、お疲れ様。",
        en: "That must have been tough. Good job.",
        alt: "Sounds rough. Props to you.",
        note: "must have been tough = 大変だったね。propsは「お疲れ」的なカジュアル表現。",
        hint: "That must have been ___."
    },
    {
        id: 48,
        category: "casual",
        scene: "雑談",
        ja: "コーヒー買ってくるけど、何かいる？",
        en: "I'm grabbing coffee, want anything?",
        alt: "Coffee run — need anything?",
        note: "coffee run = コーヒーを買いに行くこと。",
        hint: "I'm grabbing coffee, ___?"
    },
    {
        id: 49,
        category: "casual",
        scene: "リアクション",
        ja: "まじで？それはやばいね。",
        en: "Seriously? That's crazy.",
        alt: "No way, that's wild.",
        note: "That's crazy/wild = やばい。カジュアルなリアクション。",
        hint: "Seriously? ___."
    },
    {
        id: 50,
        category: "casual",
        scene: "雑談",
        ja: "新しいチームメンバーどんな人？",
        en: "What's the new team member like?",
        alt: "How's the new person on the team?",
        note: "What's ~ like? = 〜はどんな感じ？人について聞く定番。",
        hint: "What's the new ___?"
    },

    // ===== SLACK / テキストコミュニケーション =====
    {
        id: 51,
        category: "slack",
        scene: "Slack",
        ja: "これ見てもらえますか？（リンク共有時）",
        en: "Could you take a look at this?",
        alt: "Mind checking this out?",
        note: "check out = 見る（カジュアル）。Slackでリンクと一緒に。",
        hint: "Could you take a look at ___?"
    },
    {
        id: 52,
        category: "slack",
        scene: "Slack",
        ja: "了解です！",
        en: "Got it!",
        alt: "Sounds good!",
        note: "Got it = 了解。Sounds good = いいね / OK。どちらもSlack頻出。",
        hint: "Got ___!"
    },
    {
        id: 53,
        category: "slack",
        scene: "Slack",
        ja: "後で確認して返事します。",
        en: "I'll check and get back to you.",
        alt: "Let me look into it and follow up.",
        note: "get back to you = 返事する。follow up = フォローする。",
        hint: "I'll check and ___."
    },
    {
        id: 54,
        category: "slack",
        scene: "Slack",
        ja: "すみません、見落としてました。",
        en: "Sorry, I missed this.",
        alt: "Oops, this slipped through. My bad.",
        note: "slipped through = 見落とした。my bad = ごめん（カジュアル）。",
        hint: "Sorry, I missed ___."
    },
    {
        id: 55,
        category: "slack",
        scene: "Slack",
        ja: "ここのスレッドに追加しておきました。",
        en: "I added it in the thread.",
        alt: "Posted it in the thread above.",
        note: "thread = スレッド。in the thread / in the thread above。",
        hint: "I added it in ___."
    },
    {
        id: 56,
        category: "slack",
        scene: "Slack",
        ja: "FYI: この変更、来週リリース予定です。",
        en: "FYI: This change is scheduled for release next week.",
        alt: "Heads up — this ships next week.",
        note: "FYI = For Your Information。ships = リリースされる（カジュアル）。",
        hint: "FYI: This change is ___."
    },
    {
        id: 57,
        category: "slack",
        scene: "Slack",
        ja: "誰かこの問題に詳しい人いますか？",
        en: "Does anyone have context on this issue?",
        alt: "Anyone familiar with this?",
        note: "have context on = 〜の背景を知っている。familiar with = 詳しい。",
        hint: "Does anyone have context on ___?"
    },
    {
        id: 58,
        category: "slack",
        scene: "Slack",
        ja: "対応ありがとうございます！",
        en: "Thanks for handling this!",
        alt: "Appreciate you jumping on this!",
        note: "jumping on this = すぐ対応してくれた感じ。",
        hint: "Thanks for ___!"
    },
    {
        id: 59,
        category: "slack",
        scene: "Slack",
        ja: "この件、一旦保留にしていいですか？",
        en: "Can we put this on hold for now?",
        alt: "Let's table this for now.",
        note: "put on hold / table = 保留にする。for now = 一旦。",
        hint: "Can we put this ___?"
    },
    {
        id: 60,
        category: "slack",
        scene: "Slack",
        ja: "DMで話しましょうか？",
        en: "Want to take this to DMs?",
        alt: "Should we move this to a DM?",
        note: "take this to DMs = DMに移動する。Slackあるある。",
        hint: "Want to take this to ___?"
    },

    // ===== 追加: よく使うフレーズ =====
    {
        id: 61,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "テストを書いているところです。",
        en: "I'm currently writing tests.",
        alt: "I'm in the middle of writing tests.",
        note: "in the middle of = 〜の途中。currently = 現在。",
        hint: "I'm currently ___."
    },
    {
        id: 62,
        category: "opinion",
        scene: "コードレビュー",
        ja: "ここ、もう少しシンプルにできそうですね。",
        en: "I think we can simplify this part.",
        alt: "This could be a bit simpler.",
        note: "simplify = シンプルにする。could be = できそう。",
        hint: "I think we can ___."
    },
    {
        id: 63,
        category: "request",
        scene: "ペアプロ",
        ja: "画面共有してもらえますか？",
        en: "Could you share your screen?",
        alt: "Mind sharing your screen?",
        note: "share your screen = 画面共有する。",
        hint: "Could you share ___?"
    },
    {
        id: 64,
        category: "casual",
        scene: "リモートワーク",
        ja: "今日は家から作業します。",
        en: "I'll be working from home today.",
        alt: "I'm WFH today.",
        note: "WFH = Work From Home。SlackやチャットではWFHで通じる。",
        hint: "I'll be working from ___."
    },
    {
        id: 65,
        category: "opinion",
        scene: "ミーティングで確認",
        ja: "次のステップは何ですか？",
        en: "What are the next steps?",
        alt: "What's the action item here?",
        note: "next steps / action items = 次にやること。ミーティング終わりの定番。",
        hint: "What are the next ___?"
    },
    {
        id: 66,
        category: "request",
        scene: "ヘルプ依頼",
        ja: "ここでハマってるんですが、ヒントもらえますか？",
        en: "I'm stuck here. Any hints?",
        alt: "I'm blocked on this — any pointers?",
        note: "stuck = ハマっている。pointers = ヒント。",
        hint: "I'm stuck here. ___?"
    },
    {
        id: 67,
        category: "slack",
        scene: "Slack",
        ja: "急ぎじゃないけど、いつか見ておいて。",
        en: "No rush, but take a look when you get a chance.",
        alt: "Low priority, but check it out when you can.",
        note: "when you get a chance = 時間あるとき。low priority = 優先度低。",
        hint: "No rush, but ___ when you get a chance."
    },
    {
        id: 68,
        category: "schedule",
        scene: "遅刻連絡",
        ja: "10分遅れます、先に始めてください。",
        en: "I'll be 10 minutes late. Please start without me.",
        alt: "Running 10 min late — go ahead and start.",
        note: "running late = 遅れている。go ahead = 先にどうぞ。",
        hint: "I'll be ___ late. Please start ___."
    },
    {
        id: 69,
        category: "casual",
        scene: "お祝い",
        ja: "おめでとう！すごいね！",
        en: "Congrats! That's amazing!",
        alt: "Way to go! That's awesome!",
        note: "Way to go = よくやった！Congrats = おめでとう。",
        hint: "Congrats! ___!"
    },
    {
        id: 70,
        category: "opinion",
        scene: "ミーティングで質問",
        ja: "すみません、もう一回説明してもらえますか？",
        en: "Sorry, could you explain that again?",
        alt: "Could you go over that one more time?",
        note: "go over = 説明する。one more time = もう一回。聞き返しは恥ずかしくない！",
        hint: "Sorry, could you explain ___?"
    },
    {
        id: 71,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "優先度を確認したいです。",
        en: "I'd like to confirm the priority.",
        alt: "Can we align on priorities?",
        note: "align on = 認識を合わせる。confirm = 確認する。",
        hint: "I'd like to confirm ___."
    },
    {
        id: 72,
        category: "request",
        scene: "フォローアップ",
        ja: "前に話していた件、進展ありましたか？",
        en: "Any updates on what we discussed before?",
        alt: "Have there been any updates on that thing we talked about?",
        note: "any updates on = 〜について進展は？ discussed = 話し合った。",
        hint: "Any updates on ___?"
    },
    {
        id: 73,
        category: "opinion",
        scene: "ブレスト",
        ja: "とりあえずアイデア出しませんか？",
        en: "Why don't we brainstorm some ideas?",
        alt: "Let's just throw out some ideas.",
        note: "throw out ideas = アイデアを出す（カジュアル）。brainstorm = ブレスト。",
        hint: "Why don't we brainstorm ___?"
    },
    {
        id: 74,
        category: "casual",
        scene: "雑談",
        ja: "最近何かおすすめの本ある？",
        en: "Read anything good lately?",
        alt: "Got any book recommendations?",
        note: "Read anything good? = シンプルで自然な聞き方。",
        hint: "Read anything ___?"
    },
    {
        id: 75,
        category: "slack",
        scene: "Slack",
        ja: "明日休みます。何かあればSlackください。",
        en: "I'm off tomorrow. Ping me on Slack if needed.",
        alt: "Taking tomorrow off. Reach out on Slack if anything comes up.",
        note: "ping me = 連絡して。I'm off = 休み。",
        hint: "I'm off tomorrow. ___ if needed."
    },
    {
        id: 76,
        category: "standup",
        scene: "Daily Stand-up",
        ja: "他のチームとの調整が必要です。",
        en: "I need to coordinate with another team.",
        alt: "I'll need to sync up with another team.",
        note: "coordinate / sync up with = 調整する。",
        hint: "I need to coordinate with ___."
    },
    {
        id: 77,
        category: "opinion",
        scene: "設計議論",
        ja: "トレードオフを考えると、こっちの方がいいかも。",
        en: "Considering the tradeoffs, this option might be better.",
        alt: "Given the tradeoffs, I'd lean towards this one.",
        note: "lean towards = 〜寄り。considering / given = 〜を考慮すると。",
        hint: "Considering the tradeoffs, ___."
    },
    {
        id: 78,
        category: "request",
        scene: "確認依頼",
        ja: "これで合ってるか確認してもらえますか？",
        en: "Can you verify if this is correct?",
        alt: "Could you double-check this for me?",
        note: "double-check = ダブルチェックする。verify = 確認する。",
        hint: "Can you verify if ___?"
    },
    {
        id: 79,
        category: "casual",
        scene: "謝罪",
        ja: "ごめん、完全に忘れてた。",
        en: "My bad, I totally forgot.",
        alt: "Sorry, it completely slipped my mind.",
        note: "slipped my mind = 忘れてた。my bad = ごめん（カジュアル）。",
        hint: "My bad, I totally ___."
    },
    {
        id: 80,
        category: "slack",
        scene: "Slack",
        ja: "これ、もっと詳しく書いてもらえますか？",
        en: "Could you elaborate on this?",
        alt: "Can you add more detail here?",
        note: "elaborate = 詳しく説明する。add more detail = もっと詳しく。",
        hint: "Could you elaborate on ___?"
    }
];

const CATEGORIES = [
    { id: "all", label: "全部" },
    { id: "standup", label: "Stand-up" },
    { id: "request", label: "依頼・質問" },
    { id: "opinion", label: "意見" },
    { id: "schedule", label: "スケジュール" },
    { id: "casual", label: "雑談" },
    { id: "slack", label: "Slack" }
];
