/*
  Japanese study notes: all content lives here.
  Phrase entries: [japanese, note, romaji, english, soundsLike]
  To add a Pimsleur lesson, append an object to NOTES.lessons (newest last).
*/
window.NOTES = {
  updated: "2027-01-02",

  hiragana: [
    ["vowel", [["あ","a","ah"],["い","i","ee"],["う","u","oo"],["え","e","eh"],["お","o","oh"]]],
    ["k", [["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"]]],
    ["s", [["さ","sa"],["し","shi","she"],["す","su"],["せ","se"],["そ","so"]]],
    ["t", [["た","ta"],["ち","chi","chee"],["つ","tsu","cats + oo"],["て","te"],["と","to"]]],
    ["n", [["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"]]],
    ["h", [["は","ha"],["ひ","hi"],["ふ","fu","soft f"],["へ","he"],["ほ","ho"]]],
    ["m", [["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"]]],
    ["y", [["や","ya"],null,["ゆ","yu"],null,["よ","yo"]]],
    ["r", [["ら","ra","light tap"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"]]],
    ["w", [["わ","wa"],null,null,null,["を","wo","said “o”"]]],
    ["n", [["ん","n"],null,null,null,null]]
  ],

  dakuten: [
    ["g", [["が","ga","hard g"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"]]],
    ["z", [["ざ","za"],["じ","ji","jee"],["ず","zu"],["ぜ","ze"],["ぞ","zo"]]],
    ["d", [["だ","da"],["ぢ","ji","rare"],["づ","zu","rare"],["で","de"],["ど","do"]]],
    ["b", [["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"]]],
    ["p", [["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"]]]
  ],

  combos: {
    heads: [["き","ky"],["し","sh"],["ち","ch"],["に","ny"],["ひ","hy"],["み","my"],["り","ry"],["ぎ","gy"],["じ","j"],["び","by"],["ぴ","py"]],
    smalls: [["ゃ","a"],["ゅ","u"],["ょ","o"]],
    seen: ["じゃ","じょ"]
  },

  lookAlikes: [
    ["あ お", "お (o) has an extra little flick on the right; あ is a."],
    ["ぬ め", "ぬ (nu) ends in a small loop, め (me) does not."],
    ["る ろ", "る (ru) curls into a loop, ろ (ro) stays open."],
    ["は ほ", "ほ (ho) has a second bar that closes the top; は is ha."],
    ["さ ち", "Mirror twins: さ (sa) bulges left, ち (chi) bulges right."],
    ["き さ", "き (ki) has two crossbars, さ (sa) only one."],
    ["ね れ わ", "ね (ne) ends in a loop, れ (re) kicks out, わ (wa) curls in."],
    ["い り", "い (i): the left stroke is longer. り (ri): the right one is."]
  ],

  rules: [
    ["Small っ: pause, then double", "きって", "kitte · stamp", "A tiny stop before the next sound, which is doubled: kit·te."],
    ["Long vowels: hold the sound", "ありがとう", "arigatō", "う after o, and い after e, mostly stretch the vowel. Pimsleur just writes arigato."],
    ["Particles read differently", "こんにちは", "konnichiwa", "Used as a particle, は (ha) is read wa, を (wo) is read o and へ (he) is read e."],
    ["Whispered u and i", "です · ます", "dess · mahss", "After s, k, sh or t, u and i almost vanish: すこし (sukoshi) sounds like s’koshi."]
  ],

  soundKey: [
    ["ah ee oo eh oh", "short, pure"], ["u", "oo, lips relaxed"], ["ai", "as in “eye”"],
    ["r", "tt in “butter”"], ["fu", "soft f, lips apart"], ["tsu", "ts in “cats”"],
    ["g", "always hard, “go”"], ["j / ch", "“jam” / “church”"], ["s", "always “sun”"],
    ["oh / ee-ee", "held twice as long"], ["’", "vowel whispered"], ["stress", "none, keep it even"]
  ],

  phraseGroups: [
    { title: "My Pimsleur phrases", jp: "覚えた言葉", items: [
      ["ありがとうございます。", "", "arigatō gozaimasu", "Thank you (polite).", "ah-ree-gah-toh go-zye-mahss"],
      ["いいおてんきですね。", "Pimsleur shows: いいお天気ですね。", "ii otenki desu ne", "Nice weather, isn’t it?", "ee-ee oh-ten-kee dess neh"],
      ["じゃあ、また。", "", "jaa, mata", "See you.", "jah, mah-tah"],
      ["おはようございます。", "", "ohayō gozaimasu", "Good morning (formal).", "oh-hah-yoh go-zye-mahss"],
      ["じょうずです。", "Pimsleur shows: 上手です。", "jōzu desu", "You are skilled.", "joh-zoo dess"],
      ["じょうずじゃありません。", "Pimsleur shows: 上手じゃありません。", "jōzu ja arimasen", "I’m not very good.", "joh-zoo jah ah-ree-mah-sen"],
      ["わたしはじょうずじゃありません。", "Pimsleur shows: 私は上手じゃありません。", "watashi wa jōzu ja arimasen", "As for me, I’m not skilled.", "wah-tah-shee wah joh-zoo jah ah-ree-mah-sen"],
      ["にほんごがじょうずですね。", "Pimsleur shows: 日本語が上手ですね。", "nihongo ga jōzu desu ne", "You’re good at Japanese, aren’t you?", "nee-hon-go gah joh-zoo dess neh"],
      ["わたしはにほんごがすこしわかります。", "Pimsleur shows: 私は日本語が少しわかります。", "watashi wa nihongo ga sukoshi wakarimasu", "I understand a little Japanese.", "wah-tah-shee wah nee-hon-go gah s’koh-shee wah-kah-ree-mahss"],
      ["そうですね。", "", "sō desu ne", "That’s right, isn’t it? / Indeed.", "soh dess neh"]
    ]},
    { title: "Speak Easy dialogue", jp: "会話", items: [
      ["すみません。えいごがわかりますか。", "Pimsleur shows: すみません。英語がわかりますか。", "sumimasen. eigo ga wakarimasu ka?", "Excuse me. Do you understand English?", "s’mee-mah-sen. ay-go gah wah-kah-ree-mahss kah?"],
      ["いいえ、わかりません。にほんごがわかりますか。", "Pimsleur shows: いいえ、わかりません。日本語がわかりますか。", "iie, wakarimasen. nihongo ga wakarimasu ka?", "No, I don’t. Do you understand Japanese?", "ee-eh, wah-kah-ree-mah-sen. nee-hon-go gah wah-kah-ree-mahss kah?"],
      ["はい、すこしわかります。", "", "hai, sukoshi wakarimasu", "Yes, a little.", "hi, s’ko-shee wah-kah-ree-mahss"],
      ["アメリカのかたですか。", "アメリカ (amerika) is katakana. の (no) = of, かた (kata) = person (polite)", "amerika no kata desu ka?", "Are you American? (lit. a person of America?)", "ah-meh-ree-kah no kah-tah dess kah?"],
      ["はい、アメリカじんです。", "Pimsleur shows: はい、アメリカ人です。 じん (jin, 人) = nationality", "hai, amerikajin desu", "Yes, I’m American.", "hi, ah-meh-ree-kah-jeen dess"]
    ]},
    { title: "Where are you from?", jp: "出身", items: [
      ["どこからきましたか。", "Kanji form: どこから来ましたか。", "doko kara kimashita ka?", "Where are you from? (lit. where did you come from?)", "doh-koh kah-rah kee-mahsh-tah kah?"],
      ["フランスのかたですか。", "フランス (furansu) is katakana", "furansu no kata desu ka?", "Are you French?", "foo-rahn-soo no kah-tah dess kah?"],
      ["フランスじん", "Kanji form: フランス人", "furansujin", "French person", "foo-rahn-soo-jeen"],
      ["いいえ、フランスじんです。", "Kanji form: いいえ、フランス人です。", "iie, furansujin desu", "No, I’m French. (answer to “Are you American?”)", "ee-eh, foo-rahn-soo-jeen dess"],
      ["フランスからきました。", "Kanji form: フランスから来ました。", "furansu kara kimashita", "I’m from France. (lit. I came from France)", "foo-rahn-soo kah-rah kee-mahsh-tah"],
      ["にほんご、はじめたばかりです。", "Kanji form: 日本語、始めたばかりです。 はじめた (hajimeta) = started, ばかり (bakari) = just now. Perfect reply to にほんごがじょうずですね (nihongo ga jōzu desu ne, your Japanese is good)", "nihongo, hajimeta bakari desu", "I’ve just started learning Japanese.", "nee-hon-go, hah-jee-meh-tah bah-kah-ree dess"]
    ]},
    { title: "Essentials: everyday", jp: "基本", items: [
      ["はい", "", "hai", "Yes.", "hi"],
      ["いいえ", "", "iie", "No.", "ee-eh"],
      ["すみません", "", "sumimasen", "Excuse me / Sorry.", "s’mee-mah-sen"],
      ["おねがいします", "", "onegai shimasu", "Please (asking for something).", "oh-neh-guy shee-mahss"],
      ["どうぞ", "", "dōzo", "Please, go ahead.", "doh-zoh"],
      ["だいじょうぶです", "Kanji: 大丈夫です. Very useful: it’s fine / no problem. Also a polite “no thanks”, e.g. when the cashier offers a bag. As a question: だいじょうぶですか (daijōbu desu ka) = are you OK? / is that OK?", "daijōbu desu", "It’s OK / I’m fine.", "dye-joh-boo dess"],
      ["いいです。", "いい (ii) = good. Depending on the tone: “that’s fine” or a polite “no thanks”", "ii desu", "It’s fine.", "ee-ee dess"],
      ["いいですか。", "Also “May I?” (e.g. pointing at a seat or a photo). Answer: はい、どうぞ (hai, dōzo).", "ii desu ka?", "Is it all right?", "ee-ee dess kah?"],
      ["わかりません", "", "wakarimasen", "I don’t understand.", "wah-kah-ree-mah-sen"]
    ]},
    { title: "Essentials: greetings", jp: "挨拶", items: [
      ["こんにちは", "は here is read wa", "konnichiwa", "Hello (daytime).", "kon-nee-chee-wah"],
      ["こんばんは", "", "konbanwa", "Good evening.", "kom-bahn-wah"],
      ["おやすみなさい", "", "oyasumi nasai", "Good night.", "oh-yah-soo-mee nah-sye"],
      ["はじめまして", "", "hajimemashite", "Nice to meet you.", "hah-jee-meh-mahsh-teh"]
    ]},
    { title: "Essentials: how are you?", short: "How are you?", jp: "お元気ですか", items: [
      ["おげんきですか。", "Kanji: お元気ですか。 Polite. Not a daily “hi, how are you”: you ask it to someone you haven’t seen for a while", "o genki desu ka?", "How are you? (polite)", "oh-ghen-kee dess kah?"],
      ["げんき？", "Kanji: 元気？ Casual, with friends. Say it with a rising tone", "genki?", "How are you? (casual)", "ghen-kee?"],
      ["さいきんどう？", "Kanji: 最近どう？ さいきん (saikin) = lately · どう (dō) = how. Casual, with friends", "saikin dō?", "What’s up? / How’s it going lately?", "sye-keen doh?"],
      ["げんきです。", "Kanji: 元気です。 With friends just げんき (genki) or げんきだよ (genki da yo)", "genki desu", "I’m fine.", "ghen-kee dess"],
      ["はい、おかげさまで。", "Kanji: お陰様で. Literally “thanks to you”. The classic polite answer to おげんきですか (o genki desu ka)", "hai, okagesama de", "Yes, I’m well, thank you.", "hye, oh-kah-geh-sah-mah deh"],
      ["まあまあです。", "With friends just まあまあ (māmā)", "māmā desu", "So-so.", "mah-mah dess"],
      ["○○さんは？", "Turn the question back. Example: たなかさんは？ (Tanaka san wa?) は is read wa", "○○ san wa?", "And you?", "… sahn wah?"]
    ]},
    { title: "Essentials: food and out", jp: "食事", items: [
      ["いただきます", "Kanji: 頂きます. Literally “I humbly receive”. Said just before the first bite, often with hands together. Also when someone offers you food or a drink. After the meal: ごちそうさまでした (gochisōsama deshita)", "itadakimasu", "Said before eating (“thank you for the food”).", "ee-tah-dah-kee-mahss"],
      ["ごちそうさまでした", "Kanji: ご馳走様でした. Said when you finish, and to the staff as you leave a restaurant. Casual: ごちそうさま (gochisōsama)", "gochisōsama deshita", "Said after the meal: thank you.", "go-chee-soh-sah-mah desh-tah"],
      ["おいしい", "", "oishii", "Delicious.", "oh-ee-shee"],
      ["かんぱい", "", "kanpai", "Cheers!", "kahm-pie"],
      ["いくらですか", "", "ikura desu ka", "How much is it?", "ee-koo-rah dess kah"],
      ["トイレはどこですか", "トイレ (toire) is katakana", "toire wa doko desu ka", "Where is the toilet?", "toy-reh wah doh-koh dess kah"]
    ]},
    { title: "Small words: questions", short: "Question words", jp: "疑問詞", src: "smallwords", items: [
      ["なに / なん", "Pimsleur shows: 何. なん (nan) before です (desu): なんですか (nan desu ka). なに (nani) elsewhere: なにをたべますか (nani o tabemasu ka)", "nani / nan", "What?", "nah-nee / nahn"],
      ["どこ", "えきはどこですか (eki wa doko desu ka) = where is the station?", "doko", "Where?", "doh-koh"],
      ["だれ", "Pimsleur shows: 誰. だれですか (dare desu ka) = who is it?", "dare", "Who?", "dah-reh"],
      ["いつ", "いつたべますか (itsu tabemasu ka) = when shall we eat?", "itsu", "When?", "ee-tsoo"],
      ["どうして", "Not in your lessons yet. Casual: なんで (nande). どうしてですか (dōshite desu ka) = why is that?", "dōshite", "Why?", "doh-sh’teh"],
      ["いくら", "Not in your lessons yet. いくらですか (ikura desu ka) = how much is it?", "ikura", "How much (money)?", "ee-koo-rah"],
      ["どれ", "Not in your lessons yet. どれですか (dore desu ka) = which one?", "dore", "Which one?", "doh-reh"]
    ]},
    { title: "Small words: linking", short: "Linking words", jp: "つなぐ言葉", src: "smallwords", items: [
      ["と", "A と B: you take both. コーヒーとこうちゃ (kōhī to kōcha) = coffee and tea", "to", "And (A and B).", "toh"],
      ["か", "A か B: you take one. コーヒーかこうちゃ (kōhī ka kōcha) = coffee or tea", "ka", "Or (A or B).", "kah"],
      ["でも", "Starts the sentence: でも、まだまだです (demo, mada mada desu) = but I still have a long way to go", "demo", "But.", "deh-moh"],
      ["も", "Replaces は (wa) or が (ga): わたしも (watashi mo) = me too", "mo", "Too, also.", "moh"],
      ["の", "A の B = A’s B: ホテルのレストラン (hoteru no resutoran) = the hotel’s restaurant", "no", "’s, of.", "noh"],
      ["から", "After the word: いまから (ima kara) = from now, ホテルから (hoteru kara) = from the hotel", "kara", "From.", "kah-rah"],
      ["まで", "After the word: きょうとまで (Kyōto made) = to Kyoto (tickets). いまから…まで (ima kara … made) = from now until…", "made", "Until, as far as.", "mah-deh"]
    ]},
    { title: "Small words: here and there", short: "Here & there", jp: "こそあど", src: "smallwords", items: [
      ["ここ", "Near me. ここでたべます (koko de tabemasu) = I’ll eat here", "koko", "Here.", "koh-koh"],
      ["そこ", "Near you. Not in your lessons yet", "soko", "There (near you).", "soh-koh"],
      ["あそこ", "Far from both of us. あそこです (asoko desu) = it’s over there", "asoko", "Over there.", "ah-soh-koh"],
      ["これ", "This thing (near me). これをください (kore o kudasai) = this one, please", "kore", "This (one).", "koh-reh"],
      ["それ", "That thing (near you). Not in your lessons yet", "sore", "That (one).", "soh-reh"],
      ["あれ", "That thing over there. Not in your lessons yet", "are", "That (one) over there.", "ah-reh"]
    ]},
    { title: "Small words: time", short: "Time words", jp: "時の言葉", src: "smallwords", items: [
      ["いま", "Pimsleur shows: 今. いまのみます (ima nomimasu) = I’ll drink now", "ima", "Now.", "ee-mah"],
      ["あとで", "Pimsleur shows: 後で. あとでたべます (atode tabemasu) = I’ll eat later", "atode", "Later.", "ah-toh-deh"],
      ["いまから", "Pimsleur shows: 今から. いまからなにをしますか (ima kara nani o shimasu ka) = what are you doing now?", "ima kara", "From now on.", "ee-mah kah-rah"],
      ["まだ", "まだまだです (mada mada desu) = I still have a long way to go", "mada", "Still, not yet.", "mah-dah"]
    ]},
    { title: "Getting around", jp: "旅の言葉", items: [
      ["○○はどこですか。", "Pattern from Lesson 4. Example: トイレはどこですか (toire wa doko desu ka). Where is the toilet?", "○○ wa doko desu ka?", "Where is ○○?", "… wah doh-koh dess kah?"],
      ["○○にいきたいです。", "Kanji form: ○○に行きたいです。 に (ni) = to (a place) · いきたい (ikitai) = want to go. Example: うえのえきにいきたいです (Ueno eki ni ikitai desu). I want to go to Ueno Station.", "○○ ni ikitai desu", "I want to go to ○○.", "… nee ee-kee-tye dess"],
      ["にほんごがわかりません。", "Kanji form: 日本語がわかりません。 ～ます (-masu) → ～ません (-masen) = negative (Lesson 5)", "nihongo ga wakarimasen", "I don’t understand Japanese.", "nee-hon-go gah wah-kah-ree-mah-sen"],
      ["えいごではなしてくれませんか。", "Kanji form: 英語で話してくれませんか。 で (de) = in (a language) · はなしてくれませんか (hanashite kuremasen ka) = could you (speak) for me? (はなします, hanashimasu, Lesson 4)", "eigo de hanashite kuremasen ka?", "Could you speak in English?", "ay-go deh hah-nahsh-teh koo-reh-mah-sen kah?"]
    ]},
    { title: "Survival: restaurant", short: "Restaurant", jp: "レストラン", src: "survival", items: [
      ["なんめいさまですか。", "Kanji form: 何名様ですか。 What the staff asks at the door", "nanmei-sama desu ka?", "How many people? (staff)", "nahn-may-sah-mah dess kah?"],
      ["ふたりです。", "Kanji form: 二人です。 ひとり (hitori) = one person", "futari desu", "Two people.", "foo-tah-ree dess"],
      ["ふたり、おねがいします。", "Kanji form: 二人、お願いします。 Said at the door", "futari, onegai shimasu", "Two people, please.", "foo-tah-ree, oh-neh-guy shee-mahss"],
      ["ふたりですが、せきはありますか。", "Kanji form: 二人ですが、席はありますか。 せき (seki) = seat, table · が (ga) here = a soft “and / but”", "futari desu ga, seki wa arimasu ka?", "There are two of us, do you have a table?", "foo-tah-ree dess gah, seh-kee wah ah-ree-mahss kah?"],
      ["メニューをおねがいします。", "メニュー (menyū) is katakana", "menyū o onegai shimasu", "The menu, please.", "meh-nyoo oh oh-neh-guy shee-mahss"],
      ["これをください。", "Point at the menu. ください (kudasai) = please give me", "kore o kudasai", "This one, please.", "koh-reh oh koo-dah-sye"],
      ["これをふたつください。", "Kanji form: これを二つください。 Point at the menu. ふたつ (futatsu) = two (things)", "kore o futatsu kudasai", "Two of these, please.", "koh-reh oh foo-tah-tsoo koo-dah-sye"],
      ["おすすめはなんですか。", "Kanji form: おすすめは何ですか。", "osusume wa nan desu ka?", "What do you recommend?", "oh-soo-soo-meh wah nahn dess kah?"],
      ["おみずをください。", "Kanji form: お水をください。", "omizu o kudasai", "Water, please.", "oh-mee-zoo oh koo-dah-sye"],
      ["〜はたべられません。", "Kanji form: 〜は食べられません。 Example: にくはたべられません (niku wa taberaremasen). I can’t eat meat.", "~ wa taberaremasen", "I can’t eat ~.", "… wah tah-beh-rah-reh-mah-sen"],
      ["おかいけいをおねがいします。", "Kanji form: お会計をお願いします。 Often said without を (o): おかいけいおねがいします (okaikei onegai shimasu)", "okaikei o onegai shimasu", "The bill, please.", "oh-kye-kay oh oh-neh-guy shee-mahss"],
      ["カードでいいですか。", "カード (kādo) is katakana", "kādo de ii desu ka?", "Can I pay by card?", "kah-doh deh ee-ee dess kah?"],
      ["カードで。", "カード (kādo) is katakana. で (de) = by, with", "kādo de", "By card.", "kah-doh deh"],
      ["げんきんで。", "Kanji form: 現金で。 げんきん (genkin) = cash", "genkin de", "In cash.", "ghen-keen deh"]
    ]},
    { title: "Survival: booking a table", short: "Booking", jp: "予約", src: "survival", items: [
      ["こんや、ふたりでよやくできますか。", "Kanji form: 今夜、二人で予約できますか。 On the phone. こんや (kon’ya) = tonight · よやく (yoyaku) = booking · できますか (dekimasu ka) = is it possible?", "kon’ya, futari de yoyaku dekimasu ka?", "Can I book for two tonight?", "kohn-yah, foo-tah-ree deh yoh-yah-koo deh-kee-mahss kah?"],
      ["こんやしちじに、ふたりでよやくできますか。", "Kanji form: 今夜七時に、二人で予約できますか。 Change the hour: ろくじ (roku ji) = 6, はちじ (hachi ji) = 8, くじ (ku ji) = 9", "kon’ya shichi ji ni, futari de yoyaku dekimasu ka?", "Can I book for two tonight at 7?", "kohn-yah shee-chee jee nee, foo-tah-ree deh yoh-yah-koo deh-kee-mahss kah?"],
      ["こんやしちじはんに、ふたりでよやくできますか。", "Kanji form: 今夜七時半に、二人で予約できますか。 はん (han) = half past", "kon’ya shichi ji han ni, futari de yoyaku dekimasu ka?", "Can I book for two tonight at 7:30?", "kohn-yah shee-chee jee hahn nee, foo-tah-ree deh yoh-yah-koo deh-kee-mahss kah?"],
      ["はちじに、ふたりでよやくしています。", "Kanji form: 八時に、二人で予約しています。 When you arrive. Does not say morning or evening", "hachi ji ni, futari de yoyaku shite imasu", "We have a reservation for two at 8.", "hah-chee jee nee, foo-tah-ree deh yoh-yah-koo shteh ee-mahss"]
    ]},
    { title: "Survival: saying thank you", short: "Thank you", jp: "お礼", src: "survival", items: [
      ["とてもおいしかったです。", "Kanji form: とても美味しかったです。 とても (totemo) = very · おいしかった (oishikatta) = was delicious. As you leave, add ごちそうさまでした (gochisōsama deshita)", "totemo oishikatta desu", "It was delicious.", "toh-teh-moh oh-ee-shee-kaht-tah dess"],
      ["さいこうでした。", "Kanji form: 最高でした。 For a visit, a stay, a day", "saikō deshita", "It was fantastic.", "sye-koh desh-tah"]
    ]},
    { title: "Survival: train and station", short: "Train", jp: "駅", src: "survival", items: [
      ["〜まで、いちまいください。", "Kanji form: 〜まで、一枚ください。 Example: きょうとまで、にまいください (Kyōto made, nimai kudasai). Two tickets to Kyoto.", "~ made, ichimai kudasai", "One ticket to ~, please.", "… mah-deh, ee-chee-my koo-dah-sye"],
      ["このでんしゃは〜にいきますか。", "Kanji form: この電車は〜に行きますか。", "kono densha wa ~ ni ikimasu ka?", "Does this train go to ~?", "koh-noh den-shah wah … nee ee-kee-mahss kah?"],
      ["なごやゆきです。", "Kanji form: 名古屋行きです。 Place + ゆき (yuki, 行き) = bound for. On signs and boards: 名古屋行", "Nagoya yuki desu", "It’s the one for Nagoya.", "nah-goh-yah yoo-kee dess"],
      ["なごやゆきはどこですか。", "Kanji form: 名古屋行きはどこですか。 Change the place: たかやまゆき (Takayama yuki) = the one for Takayama", "Nagoya yuki wa doko desu ka?", "Where is the train for Nagoya?", "nah-goh-yah yoo-kee wah doh-koh dess kah?"],
      ["なごやゆきはなんばんせんですか。", "Kanji form: 名古屋行きは何番線ですか。 なんばんせん (nanbansen) = which platform", "Nagoya yuki wa nanbansen desu ka?", "Which platform is the train for Nagoya?", "nah-goh-yah yoo-kee wah nahn-bahn-sen dess kah?"],
      ["なんばんせんですか。", "Kanji form: 何番線ですか。", "nanbansen desu ka?", "Which platform?", "nahn-bahn-sen dess kah?"],
      ["にばんせん", "Kanji form: 2番線. A possible answer: number + ばんせん (bansen)", "ni bansen", "Platform 2.", "nee bahn-sen"],
      ["のりかえはどこですか。", "Kanji form: 乗り換えはどこですか。", "norikae wa doko desu ka?", "Where do I change trains?", "noh-ree-kah-eh wah doh-koh dess kah?"],
      ["つぎのでんしゃはなんじですか。", "Kanji form: 次の電車は何時ですか。", "tsugi no densha wa nanji desu ka?", "What time is the next train?", "tsoo-gee noh den-shah wah nahn-jee dess kah?"],
      ["していせき", "Kanji form: 指定席", "shiteiseki", "Reserved seat.", "shee-tay-seh-kee"],
      ["じゆうせき", "Kanji form: 自由席", "jiyūseki", "Unreserved seat.", "jee-yoo-seh-kee"]
    ]},
    { title: "Survival: hotel", short: "Hotel", jp: "ホテル", src: "survival", items: [
      ["よやくしています。", "Kanji form: 予約しています。", "yoyaku shite imasu", "I have a reservation.", "yoh-yah-koo shteh ee-mahss"],
      ["チェックインをおねがいします。", "チェックイン (chekkuin) is katakana", "chekkuin o onegai shimasu", "Check-in, please.", "check-een oh oh-neh-guy shee-mahss"],
      ["にもつをあずかってもらえますか。", "Kanji form: 荷物を預かってもらえますか。", "nimotsu o azukatte moraemasu ka?", "Could you keep our luggage?", "nee-moh-tsoo oh ah-zoo-kaht-teh moh-rah-eh-mahss kah?"],
      ["Wi-Fiのパスワードはなんですか。", "パスワード (pasuwādo) is katakana", "waifai no pasuwādo wa nan desu ka?", "What is the Wi-Fi password?", "wye-fye noh pah-soo-wah-doh wah nahn dess kah?"],
      ["ちょうしょくはなんじからですか。", "Kanji form: 朝食は何時からですか。", "chōshoku wa nanji kara desu ka?", "From what time is breakfast?", "choh-shoh-koo wah nahn-jee kah-rah dess kah?"]
    ]},
    { title: "Survival: shopping", short: "Shopping", jp: "買い物", src: "survival", items: [
      ["これはいくらですか。", "", "kore wa ikura desu ka?", "How much is this?", "koh-reh wah ee-koo-rah dess kah?"],
      ["みているだけです。", "Kanji form: 見ているだけです。", "mite iru dake desu", "I’m just looking.", "mee-teh ee-roo dah-keh dess"],
      ["カードはつかえますか。", "Kanji form: カードは使えますか。", "kādo wa tsukaemasu ka?", "Do you take cards?", "kah-doh wah tsoo-kah-eh-mahss kah?"],
      ["ふくろはいりません。", "Kanji form: 袋はいりません。", "fukuro wa irimasen", "I don’t need a bag.", "foo-koo-roh wah ee-ree-mah-sen"],
      ["めんぜいできますか。", "Kanji form: 免税できますか。 Bring your passport", "menzei dekimasu ka?", "Can I buy tax-free?", "men-zay deh-kee-mahss kah?"]
    ]},
    { title: "Survival: sending your luggage", short: "Luggage", jp: "宅急便", src: "survival", items: [
      ["たっきゅうびんおねがいします。", "Kanji form: 宅急便お願いします。 たっきゅうびん (takkyūbin) = luggage delivery service", "takkyūbin onegai shimasu", "I’d like to send this by takkyūbin, please.", "tahk-kyoo-been oh-neh-guy shee-mahss"],
      ["にもつのおくりじょうをください。", "Kanji form: 荷物の送り状をください。 にもつ (nimotsu) = luggage · おくりじょう (okurijō) = shipping slip", "nimotsu no okurijō o kudasai", "A shipping slip, please.", "nee-moh-tsoo noh oh-koo-ree-joh oh koo-dah-sye"],
      ["はいたつにはなんにちかかりますか。", "Kanji form: 配達には何日かかりますか。 はいたつ (haitatsu) = delivery · なんにち (nannichi) = how many days", "haitatsu ni wa nannichi kakarimasu ka?", "How many days will delivery take?", "hye-tah-tsoo nee wah nahn-nee-chee kah-kah-ree-mahss kah?"],
      ["いちにち", "Kanji: 一日. A possible answer", "ichi nichi", "One day.", "ee-chee nee-chee"],
      ["ふつか", "Kanji: 二日. A possible answer", "futsuka", "Two days.", "foo-tsoo-kah"],
      ["みっか", "Kanji: 三日. A possible answer", "mikka", "Three days.", "meek-kah"]
    ]},
    { title: "Survival: when you need help", short: "Help", jp: "困ったとき", src: "survival", items: [
      ["もういちどおねがいします。", "Kanji form: もう一度お願いします。", "mō ichido onegai shimasu", "Once more, please.", "moh ee-chee-doh oh-neh-guy shee-mahss"],
      ["ゆっくりおねがいします。", "", "yukkuri onegai shimasu", "More slowly, please.", "yook-koo-ree oh-neh-guy shee-mahss"],
      ["みちにまよいました。", "Kanji form: 道に迷いました。", "michi ni mayoimashita", "I’m lost.", "mee-chee nee mah-yoh-ee-mahsh-tah"],
      ["びょういんはどこですか。", "Kanji form: 病院はどこですか。", "byōin wa doko desu ka?", "Where is a hospital?", "byoh-een wah doh-koh dess kah?"],
      ["けいさつをよんでください。", "Kanji form: 警察を呼んでください。", "keisatsu o yonde kudasai", "Please call the police.", "kay-sah-tsoo oh yohn-deh koo-dah-sye"],
      ["たすけて！", "Kanji form: 助けて！", "tasukete!", "Help!", "tah-soo-keh-teh!"]
    ]},
    { title: "Signs to recognize", short: "Signs", jp: "看板", src: "survival", items: [
      ["入口", "Read: いりぐち (iriguchi)", "iriguchi", "Entrance.", "ee-ree-goo-chee"],
      ["出口", "Read: でぐち (deguchi). Stations also have 東口 (higashiguchi) east, 西口 (nishiguchi) west, 南口 (minamiguchi) south, 北口 (kitaguchi) north exits", "deguchi", "Exit.", "deh-goo-chee"],
      ["改札", "Read: かいさつ (kaisatsu)", "kaisatsu", "Ticket gates.", "kye-sah-tsoo"],
      ["お手洗い", "Read: おてあらい (otearai). Also written トイレ (toire)", "otearai", "Toilets.", "oh-teh-ah-rye"],
      ["男 / 女", "Read: おとこ (otoko) / おんな (onna)", "otoko / onna", "Men / Women.", "oh-toh-koh / ohn-nah"],
      ["営業中", "Read: えいぎょうちゅう (eigyōchū)", "eigyōchū", "Open (for business).", "ay-gyoh-choo"],
      ["準備中", "Read: じゅんびちゅう (junbichū)", "junbichū", "Closed (preparing).", "joon-bee-choo"],
      ["禁煙", "Read: きんえん (kin’en)", "kin’en", "No smoking.", "keen-en"],
      ["押 / 引", "Read: おす (osu) / ひく (hiku). On doors", "osu / hiku", "Push / Pull.", "oh-soo / hee-koo"]
    ]},
    { title: "Numbers", short: "Numbers", jp: "数字", src: "numbers", items: [
      ["いち", "Kanji: 一", "ichi", "1", "ee-chee"],
      ["に", "Kanji: 二", "ni", "2", "nee"],
      ["さん", "Kanji: 三", "san", "3", "sahn"],
      ["よん", "Kanji: 四. Also し (shi), avoided because it sounds like “death”", "yon", "4", "yohn"],
      ["ご", "Kanji: 五", "go", "5", "goh"],
      ["ろく", "Kanji: 六", "roku", "6", "roh-koo"],
      ["なな", "Kanji: 七. Also しち (shichi)", "nana", "7", "nah-nah"],
      ["はち", "Kanji: 八", "hachi", "8", "hah-chee"],
      ["きゅう", "Kanji: 九. Also く (ku), used for 9 o’clock: くじ (ku ji)", "kyū", "9", "kyoo"],
      ["じゅう", "Kanji: 十", "jū", "10", "joo"],
      ["じゅういち", "Kanji: 十一. 10 + 1", "jū ichi", "11", "joo ee-chee"],
      ["にじゅう", "Kanji: 二十. 2 × 10", "ni jū", "20", "nee joo"],
      ["ひゃく", "Kanji: 百", "hyaku", "100", "hyah-koo"],
      ["さんびゃく", "Irregular: h → b", "sanbyaku", "300", "sahn-byah-koo"],
      ["ろっぴゃく", "Irregular: h → pp", "roppyaku", "600", "rohp-pyah-koo"],
      ["はっぴゃく", "Irregular: h → pp", "happyaku", "800", "hahp-pyah-koo"],
      ["せん", "Kanji: 千", "sen", "1,000", "sen"],
      ["さんぜん", "Irregular: s → z", "sanzen", "3,000", "sahn-zen"],
      ["はっせん", "Irregular", "hassen", "8,000", "hahs-sen"],
      ["いちまん", "Kanji: 一万. Japanese counts in blocks of 10,000 (man), not 1,000", "ichi man", "10,000", "ee-chee mahn"],
      ["えん", "Kanji: 円. Written ¥", "en", "Yen.", "en"]
    ]},
    { title: "Numbers: counting things", short: "Things", jp: "〜つ", src: "numbers", items: [
      ["ひとつ", "Kanji: 一つ. For objects and dishes", "hitotsu", "One (thing).", "hee-toh-tsoo"],
      ["ふたつ", "Kanji: 二つ", "futatsu", "Two (things).", "foo-tah-tsoo"],
      ["みっつ", "Kanji: 三つ", "mittsu", "Three (things).", "meet-tsoo"],
      ["よっつ", "Kanji: 四つ", "yottsu", "Four (things).", "yoht-tsoo"],
      ["いつつ", "Kanji: 五つ", "itsutsu", "Five (things).", "ee-tsoo-tsoo"]
    ]},
    { title: "Numbers: counting people", short: "People", jp: "〜人", src: "numbers", items: [
      ["ひとり", "Kanji: 一人. Irregular", "hitori", "One person.", "hee-toh-ree"],
      ["ふたり", "Kanji: 二人. Irregular", "futari", "Two people.", "foo-tah-ree"],
      ["さんにん", "Kanji: 三人. From three on: number + にん (nin)", "san nin", "Three people.", "sahn neen"],
      ["よにん", "Kanji: 四人. よ (yo), not よん (yon)", "yo nin", "Four people.", "yoh neen"],
      ["ごにん", "Kanji: 五人", "go nin", "Five people.", "goh neen"]
    ]},
    { title: "Bonus: eating and drinking", short: "Eating & drinking", jp: "食事", src: "bonus", items: [
      ["ランチをたべます。", "Kanji: ランチを食べます。 ランチ (ranchi) is katakana, from “lunch”. Same as ひるごはん (hirugohan)", "ranchi o tabemasu", "I’ll have lunch.", "rahn-chee oh tah-beh-mahss"],
      ["ランチたべる？", "Kanji: ランチ食べる？ Casual: たべる (taberu) = たべます (tabemasu), and を (o) is dropped", "ranchi taberu?", "Want to have lunch? (casual)", "rahn-chee tah-beh-roo?"],
      ["いつごはんにしますか。", "Kanji: いつご飯にしますか。 いつ (itsu) = when · ごはんにします (gohan ni shimasu) = decide on a meal", "itsu gohan ni shimasu ka?", "When shall we eat?", "ee-tsoo go-hahn nee shee-mahss kah?"],
      ["いつごはんにする？", "Kanji: いつご飯にする？ Casual: する (suru) = します (shimasu)", "itsu gohan ni suru?", "When shall we eat? (casual)", "ee-tsoo go-hahn nee soo-roo?"],
      ["なにたべる？", "Kanji: 何食べる？ Casual: なにをたべますか (nani o tabemasu ka)", "nani taberu?", "What do you want to eat? (casual)", "nah-nee tah-beh-roo?"],
      ["なにのむ？", "Kanji: 何飲む？ Casual: のむ (nomu) = のみます (nomimasu)", "nani nomu?", "What will you drink? (casual)", "nah-nee noh-moo?"],
      ["おちゃかジュース、おねがいします。", "Kanji: お茶かジュース、お願いします。 か (ka) = or · おちゃ (ocha) = green tea · ジュース (jūsu) = juice", "ocha ka jūsu, onegai shimasu", "Tea or juice, please.", "oh-chah kah joo-soo, oh-neh-guy shee-mahss"],
      ["りょくちゃ", "Kanji: 緑茶 (literally “green tea”), the word on bottles and menus. In conversation people mostly say おちゃ (ocha). To order: りょくちゃをください (ryokucha o kudasai)", "ryokucha", "Green tea.", "ryoh-koo-chah"],
      ["ビール、ふたつおねがいします。", "Kanji: ビール、二つお願いします。 ふたつ (futatsu) = two (things)", "bīru, futatsu onegai shimasu", "Two beers, please.", "bee-roo, foo-tah-tsoo oh-neh-guy shee-mahss"],
      ["ノンアルがほしいです。", "ノンアル (non’aru) is short for ノンアルコール (non’arukōru), alcohol-free. Alcohol-free beer: ノンアルビール (non’aru bīru)", "non’aru ga hoshii desu", "I’d like something without alcohol.", "nohn-ah-roo gah hoh-shee dess"],
      ["ダイエットちゅうです。", "Kanji: ダイエット中です。 ちゅう (chū, 中) = in the middle of", "daietto chū desu", "I’m on a diet.", "dye-et-toh choo dess"],
      ["しょくよくない。", "Kanji: 食欲ない。 しょくよく (shokuyoku) = appetite · ない (nai) = there is none. Polite: しょくよくがありません (shokuyoku ga arimasen)", "shokuyoku nai", "I have no appetite. (casual)", "shoh-koo-yoh-koo nye"],
      ["いまはいいです。", "Kanji: 今はいいです。 A polite “not now”, for a drink or a dish you are offered", "ima wa ii desu", "I’m fine for now, thanks.", "ee-mah wah ee-ee dess"],
      ["いまはいい。", "Kanji: 今はいい。 Casual version", "ima wa ii", "I’m fine for now. (casual)", "ee-mah wah ee-ee"]
    ]},
    { title: "Bonus: plans", short: "Plans", jp: "予定", src: "bonus", items: [
      ["よていがありますか。", "Kanji: 予定がありますか。 よてい (yotei) = plans", "yotei ga arimasu ka?", "Do you have plans?", "yoh-tay gah ah-ree-mahss kah?"],
      ["よていは？", "Kanji: 予定は？ Casual, は (read wa) = and what about…", "yotei wa?", "Any plans? (casual)", "yoh-tay wah?"],
      ["すぐ？", "Kanji: 直ぐ (rarely written)", "sugu?", "Right away?", "soo-goo?"],
      ["いつものところで。", "Kanji: いつもの所で。 いつもの (itsumo no) = the usual · ところ (tokoro) = place · で (de) = at", "itsumo no tokoro de", "At the usual place.", "ee-tsoo-moh noh toh-koh-roh deh"],
      ["うちで。", "Kanji: 家で。 うち (uchi) = home, my place", "uchi de", "At home. / At my place.", "oo-chee deh"],
      ["おてあらいはどこですか。", "Kanji: お手洗いはどこですか。 A politer word than トイレ (toire)", "otearai wa doko desu ka?", "Where is the restroom?", "oh-teh-ah-rye wah doh-koh dess kah?"]
    ]},
    { title: "Bonus: understanding", short: "Understanding", jp: "分かる", src: "bonus", items: [
      ["わかる。", "Kanji: 分かる。 Casual of わかります (wakarimasu)", "wakaru", "I get it. (casual)", "wah-kah-roo"],
      ["わかる？", "Kanji: 分かる？ Casual of わかりますか (wakarimasu ka)", "wakaru?", "Get it? / Do you understand? (casual)", "wah-kah-roo?"],
      ["わかんない？", "Kanji: 分かんない？ Spoken, very casual form of わかりません (wakarimasen). Without the question: わかんない (wakannai) = I don’t get it", "wakannai?", "You don’t get it? (casual)", "wah-kahn-nye?"],
      ["わかった。", "Kanji: 分かった。 Casual of わかりました (wakarimashita)", "wakatta", "Got it. (casual)", "wah-kaht-tah"],
      ["りょうかい。", "Kanji: 了解。 Like “roger, noted”. Fine with friends and colleagues, a bit too casual for a boss or a client", "ryōkai", "Understood. / Roger.", "ryoh-kye"]
    ]},
    { title: "Bonus: quick replies", short: "Quick replies", jp: "あいづち", src: "bonus", items: [
      ["うん、いいね。", "Casual. うん (un) = yeah, casual はい (hai)", "un, ii ne", "Yeah, sounds good. (casual)", "oon, ee-ee neh"],
      ["うん、いいよ。", "Casual. よ (yo) adds “sure, I tell you”", "un, ii yo", "Yeah, sure. (casual)", "oon, ee-ee yoh"],
      ["そうそう！", "Repeating そう (sō) = exactly, that’s it", "sō sō!", "Right, right! / That’s it!", "soh soh!"],
      ["おなじ。", "Kanji: 同じ。 Polite: おなじです (onaji desu)", "onaji", "Same. (casual)", "oh-nah-jee"],
      ["だいじょうぶ？", "Kanji: 大丈夫？ Casual of だいじょうぶですか (daijōbu desu ka)", "daijōbu?", "Are you OK? / Is it OK? (casual)", "dye-joh-boo?"],
      ["ごめん。", "Casual. Polite: ごめんなさい (gomen nasai) or すみません (sumimasen)", "gomen", "Sorry. (casual)", "goh-men"]
    ]}
  ],

  /* Rules page: grammar reference. lesson = also shown inside that lesson; from = where it came up */
  grammar: [
    { key: "sentence", label: "Building a sentence", jp: "文の形", mark: "文", rules: [
      { from: "Lesson 1", title: "The verb comes last", jp: "語順", keys: "word order verb end sentence structure",
        lead: "Japanese keeps the verb for the very end. Who, what and where come before it.",
        cols: [
          { mark: "〜ます", ro: "-masu", label: "always at the end", ex: [["わたしはコーヒーを", "のみます", "", "watashi wa kōhī o nomimasu", "I drink coffee"], ["ホテルのレストランで", "たべます", "", "hoteru no resutoran de tabemasu", "I eat at the hotel restaurant"], ["いまからなにを", "しますか", "", "ima kara nani o shimasu ka?", "What will you do now?"]] }
        ],
        foot: "When it is obvious who you mean, drop わたしは (watashi wa): コーヒーをのみます (kōhī o nomimasu) is enough." },
      { from: "Lesson 1", title: "です (desu), か (ka) and ね (ne)", jp: "です・か・ね", keys: "desu ka ne question ending is am are tone sentence end",
        lead: "Small endings that change the whole sentence.",
        cols: [
          { mark: "です", ro: "desu", label: "it is", ex: [["アメリカじん", "です", "", "amerikajin desu", "I’m American"], ["げんき", "です", "", "genki desu", "I’m fine"]] },
          { mark: "か", ro: "ka", label: "question", ex: [["わかります", "か", "", "wakarimasu ka?", "Do you understand?"], ["どこです", "か", "", "doko desu ka?", "Where is it?"]] },
          { mark: "ね", ro: "ne", label: "isn’t it?", ex: [["いいです", "ね", "", "ii desu ne", "Sounds good"], ["そうです", "ね", "", "sō desu ne", "Let me see… / Right"]] }
        ],
        foot: "か (ka) is the question mark: no need to change the word order. The u of です (desu) and ます (masu) is almost silent: “dess”, “mahss”." },
      { lesson: 10, title: "〜はどうですか (wa dō desu ka): how about…?", jp: "どうですか", keys: "dou dō desu ka how about suggest suggestion propose",
        lead: "Put what you suggest first, then は どうですか (wa dō desu ka).",
        cols: [
          { mark: "どう", ro: "dō", label: "how about…?", ex: [["いちじは", "どう", "ですか", "ichi ji wa dō desu ka?", "How about one o’clock?"], ["ホテルのレストランは", "どう", "ですか", "hoteru no resutoran wa dō desu ka?", "How about the hotel restaurant?"], ["コーヒーは", "どう", "ですか", "kōhī wa dō desu ka?", "How about a coffee?"]] }
        ],
        foot: "Answer yes with いいですね (ii desu ne, sounds good), then close the plan: じゃあ、いちじに (jā, ichi ji ni) = see you at one, then." },
      { from: "Lesson 5", title: "Question word + か (ka) = some…", jp: "なにか", keys: "nanika dareka dokoka something someone somewhere question word ka",
        lead: "Add か (ka) to a question word and it turns into “some…”.",
        cols: [
          { mark: "？", ro: "", label: "question", ex: [["なに", "", "", "nani", "what?"], ["だれ", "", "", "dare", "who?"], ["どこ", "", "", "doko", "where?"]] },
          { mark: "＋か", ro: "+ka", label: "some…", ex: [["なに", "か", "", "nanika", "something"], ["だれ", "か", "", "dareka", "someone"], ["どこ", "か", "", "dokoka", "somewhere"]] }
        ],
        foot: "なにかたべませんか (nanika tabemasen ka) = would you like to eat something?" }
    ]},
    { key: "particles", label: "Particles", jp: "助詞", mark: "助", rules: [
      { from: "Lesson 1", title: "は (wa): the topic", jp: "は", keys: "wa ha topic as for particle",
        lead: "Says what you are talking about, like “as for…”. Written は, read wa.",
        cols: [
          { mark: "は", ro: "wa", label: "as for…", ex: [["わたし", "は", "アメリカじんです", "watashi wa amerikajin desu", "I am American"], ["トイレ", "は", "どこですか", "toire wa doko desu ka?", "Where is the toilet?"], ["レストラン", "は", "どこですか", "resutoran wa doko desu ka?", "Where is the restaurant?"]] }
        ],
        foot: "Also read wa at the end of こんにちは (konnichiwa) and こんばんは (konbanwa)." },
      { lesson: 7, title: "を (o) or が (ga)?", jp: "を・が", keys: "particle o wo ga object subject want understand drink eat",
          lead: "The word after decides, not the thing itself.",
          cols: [
            { mark: "を", ro: "o", label: "an action", ex: [["コーヒー", "を", "のみます", "kōhī o nomimasu", "I drink coffee"], ["なに", "を", "たべますか", "nani o tabemasu ka", "What will you eat?"]] },
            { mark: "が", ro: "ga", label: "a state", ex: [["コーヒー", "が", "ほしいです", "kōhī ga hoshii desu", "I want coffee"], ["にほんご", "が", "わかります", "nihongo ga wakarimasu", "I understand Japanese"]] }
          ],
          foot: "が (ga) also with じょうず (jōzu) and すき (suki). But 〜たい (-tai, want to do) keeps を (o): コーヒーをのみたいです (kōhī o nomitai desu)." },
      { lesson: 9, title: "も (mo): too, also", jp: "も", keys: "mo too also me too as well particle",
        lead: "Goes right after the word it applies to, and takes the place of は (wa) or が (ga).",
        cols: [
          { mark: "は", ro: "wa", label: "plain", ex: [["さとうさん", "は", "たべます", "Satō san wa tabemasu", "Satō is eating"], ["わたし", "は", "コーヒーがほしいです", "watashi wa kōhī ga hoshii desu", "I want coffee"]] },
          { mark: "も", ro: "mo", label: "too", ex: [["パーカーさん", "も", "たべませんか", "Pākā san mo tabemasen ka?", "Won’t you eat too?"], ["わたし", "も", "コーヒーがほしいです", "watashi mo kōhī ga hoshii desu", "I want coffee too"]] }
        ],
        foot: "Never はも (wa mo) or がも (ga mo): も (mo) replaces them. On its own: わたしも (watashi mo) = me too." },
      { from: "Lesson 1", title: "の (no): ’s, of", jp: "の", keys: "no possessive of 's link nouns",
        lead: "Links two nouns. The owner or the kind comes first.",
        cols: [
          { mark: "の", ro: "no", label: "’s / of", ex: [["ホテル", "の", "レストラン", "hoteru no resutoran", "the hotel’s restaurant"], ["わたし", "の", "おきにいり", "watashi no okiniiri", "my favorite"], ["アメリカ", "の", "かた", "amerika no kata", "a person from America"]] }
        ],
        foot: "Read it backwards in English: A の B (A no B) = B of A." },
      { from: "Lesson 5", title: "で (de): where it happens", jp: "で", keys: "de place location at in language by means because of reason allergy",
        lead: "After a place: where the action happens. After a language or a way of paying: “in, by”. After a cause: “because of”.",
        cols: [
          { mark: "で", ro: "de", label: "at (a place)", ex: [["ホテルのレストラン", "で", "たべます", "hoteru no resutoran de tabemasu", "I’ll eat at the hotel restaurant"], ["どこ", "で", "たべますか", "doko de tabemasu ka?", "Where shall we eat?"]] },
          { mark: "で", ro: "de", label: "in, by (how)", ex: [["えいご", "で", "はなしてくれませんか", "eigo de hanashite kuremasen ka?", "Could you speak in English?"], ["げんきん", "で", "", "genkin de", "in cash"], ["カード", "で", "いいですか", "kādo de ii desu ka?", "Is a card OK?"]] },
          { mark: "で", ro: "de", label: "because of", ex: [["アレルギー", "で", "たべられません", "arerugī de taberaremasen", "I can’t eat it because of an allergy"]] }
        ],
        foot: "No action, no で (de): レストランはどこですか (resutoran wa doko desu ka) only asks where it is." },
      { lesson: 9, title: "に (ni): at a time", jp: "に", keys: "ni at time hour when nanji ni",
        lead: "After an hour it means “at”.",
        cols: [
          { mark: "に", ro: "ni", label: "at (a time)", ex: [["はちじ", "に", "たべます", "hachi ji ni tabemasu", "I’ll eat at 8"], ["なんじ", "に", "たべますか", "nan ji ni tabemasu ka?", "What time shall we eat?"]] }
        ],
        foot: "No に (ni) after words like いま (ima, now), あとで (atode, later), きょう (kyō, today), あした (ashita, tomorrow) or こんばん (konban, tonight): あしたたべます (ashita tabemasu) = I’ll eat tomorrow." },
      { from: "Lesson 8", title: "と (to) and か (ka): and, or", jp: "と・か", keys: "to ka and or with together between nouns",
        lead: "Between two nouns only, not between sentences.",
        cols: [
          { mark: "と", ro: "to", label: "and · with", ex: [["コーヒー", "と", "こうちゃ", "kōhī to kōcha", "coffee and black tea"], ["パーカーさん", "と", "いっしょに", "Pākā san to issho ni", "together with Parker"]] },
          { mark: "か", ro: "ka", label: "or", ex: [["コーヒー", "か", "こうちゃ", "kōhī ka kōcha", "coffee or black tea"], ["いま", "か", "あとで", "ima ka atode", "now or later"]] }
        ],
        foot: "To offer another choice in a new question, start with それとも (soretomo, or): いちじ？それとも、ごじ？ (ichi ji? soretomo, go ji?). For “but”, start the sentence with でも (demo): あとでたべます。でも、なにかのみたいです (atode tabemasu. demo, nanika nomitai desu)." },
      { from: "Lesson 8", title: "から (kara): from", jp: "から", keys: "kara from starting since",
        lead: "Like every particle, it comes after the word: “now from”.",
        cols: [
          { mark: "から", ro: "kara", label: "from", ex: [["いま", "から", "", "ima kara", "from now"], ["ホテル", "から", "", "hoteru kara", "from the hotel"], ["いま", "から", "なにをしますか", "ima kara nani o shimasu ka?", "What will you do now?"]] }
        ],
        foot: "" }
    ]},
    { key: "verbs", label: "Verbs", jp: "動詞", mark: "動", rules: [
      { lesson: 7, title: "〜ます, 〜たい or 〜ましょう? (-masu, -tai, -mashō)", jp: "ます・たい・ましょう", keys: "verb ending masu tai mashou mashō want let's do drink eat go nomitai tabetai ikimashou",
          lead: "Same verb, new ending: keep the start のみ (nomi), change the end.",
          cols: [
            { mark: "〜ます", ro: "-masu", label: "I do it", ex: [["のみ", "ます", "", "nomimasu", "I drink / I’ll drink"], ["たべ", "ます", "", "tabemasu", "I eat / I’ll eat"]] },
            { mark: "〜たい", ro: "-tai desu", label: "I want to", ex: [["のみ", "たい", "です", "nomitai desu", "I want to drink"], ["たべ", "たい", "です", "tabetai desu", "I want to eat"]] },
            { mark: "〜ましょう", ro: "-mashō", label: "let’s do it", ex: [["のみ", "ましょう", "", "nomimashō", "Let’s drink"], ["いき", "ましょう", "", "ikimashō", "Let’s go"]] }
          ],
          foot: "Works with every verb: いきます (ikimasu, I go) → いきたいです (ikitai desu, I want to go) → いきましょう (ikimashō, let’s go)." },
      { lesson: 10, title: "〜たいです or 〜たくありません? (-tai desu, -taku arimasen)", jp: "たい・たくない", keys: "tai taku arimasen want don't want not want negative tabetaku nomitaku hoshiku",
        lead: "To say you don’t want to: change たい (tai) into たくありません (taku arimasen).",
        cols: [
          { mark: "〜たい", ro: "-tai", label: "I want to", ex: [["たべ", "たい", "です", "tabetai desu", "I want to eat"], ["のみ", "たい", "です", "nomitai desu", "I want to drink"]] },
          { mark: "〜たく", ro: "-taku", label: "don’t want to", ex: [["たべ", "たく", "ありません", "tabetaku arimasen", "I don’t want to eat"], ["のみ", "たく", "ありません", "nomitaku arimasen", "I don’t want to drink"]] }
        ],
        foot: "Same change for ほしい (hoshii, want a thing): ほしくありません (hoshiku arimasen) = I don’t want it." },
      { lesson: 14, title: "あります (arimasu): there is, do you have?", jp: "あります", keys: "arimasu arimasen arimasu ka there is there isn't have do you have exist shop restaurant",
        lead: "For things: there is, or I have. Add か (ka) to ask, swap to ません (masen) to say no.",
        cols: [
          { mark: "あります", ro: "arimasu", label: "there is", ex: [["たくさん", "あります", "", "takusan arimasu", "There are lots"], ["げんきんが", "あります", "", "genkin ga arimasu", "I have cash"]] },
          { mark: "ありますか", ro: "arimasu ka", label: "is there?", ex: [["ビールは", "ありますか", "", "bīru wa arimasu ka?", "Do you have beer?"], ["トイレは", "ありますか", "", "toire wa arimasu ka?", "Is there a toilet?"]] },
          { mark: "ありません", ro: "arimasen", label: "there isn’t", ex: [["すみません、", "ありません", "", "sumimasen, arimasen", "Sorry, we don’t have any"], ["げんきんが", "ありません", "", "genkin ga arimasen", "I don’t have cash"]] }
        ],
        foot: "Only for things. For people and animals Japanese uses another verb, います (imasu). The same ありません ends たくありません (taku arimasen, I don’t want to)." },
      { lesson: 15, title: "かえます (kaemasu), たべられます (taberaremasu): I can…", jp: "えます・られます", keys: "can can't cannot able potential kaemasu kaemasen taberaremasu taberaremasen nomemasu ikemasu buy eat allergy",
        lead: "To say you can, change the sound just before ます (masu). For “can’t”, swap ます (masu) for ません (masen) as usual.",
        cols: [
          { mark: "i → e", ro: "", label: "most verbs", ex: [["か", "え", "ます", "kaemasu", "I can buy (from kaimasu)"], ["の", "め", "ます", "nomemasu", "I can drink (from nomimasu)"], ["い", "け", "ます", "ikemasu", "I can go (from ikimasu)"]] },
          { mark: "＋られ", ro: "+rare", label: "tabemasu type", ex: [["たべ", "られ", "ます", "taberaremasu", "I can eat"]] },
          { mark: "〜ません", ro: "-masen", label: "I can’t", ex: [["かえ", "ません", "", "kaemasen", "I can’t buy"], ["たべられ", "ません", "", "taberaremasen", "I can’t eat"]] }
        ],
        foot: "One sound apart: かいます (kaimasu) = I buy, かえます (kaemasu) = I can buy. わかります (wakarimasu) needs no change: it already covers “I can understand”." },
      { from: "Lesson 5", title: "〜ません and 〜ませんか (-masen, -masen ka)", jp: "ません・ませんか", keys: "masen masen ka negative not invitation won't you would you like past mashita",
        lead: "Swap ます (masu) for ません (masen) to say no. Add か (ka) to invite.",
        cols: [
          { mark: "〜ません", ro: "-masen", label: "I don’t", ex: [["たべ", "ません", "", "tabemasen", "I don’t eat"], ["わかり", "ません", "", "wakarimasen", "I don’t understand"]] },
          { mark: "〜ませんか", ro: "-masen ka", label: "won’t you…?", ex: [["たべ", "ませんか", "", "tabemasen ka?", "Won’t you eat?"], ["のみ", "ませんか", "", "nomimasen ka?", "Would you like to drink?"]] }
        ],
        foot: "Answer an invitation with ええ、ぜひ (ee, zehi) = yes, I’d love to. Past: 〜ました (-mashita), as in わかりました (wakarimashita) = got it." },
      { from: "Lesson 8", title: "ほしい (hoshii) or 〜たい (-tai)? Wanting", jp: "ほしい・たい", keys: "hoshii tai want thing want to do wanting order",
        lead: "Want a thing: ほしい (hoshii). Want to do something: 〜たい (-tai).",
        cols: [
          { mark: "ほしい", ro: "hoshii", label: "a thing", ex: [["コーヒーが", "ほしい", "です", "kōhī ga hoshii desu", "I want a coffee"], ["なにが", "ほしい", "ですか", "nani ga hoshii desu ka?", "What do you want?"]] },
          { mark: "〜たい", ro: "-tai", label: "to do", ex: [["コーヒーをのみ", "たい", "です", "kōhī o nomitai desu", "I want to drink coffee"], ["なにかたべ", "たい", "です", "nanika tabetai desu", "I want to eat something"]] }
        ],
        foot: "To order, ほしい (hoshii) sounds a bit blunt. Say おねがいします (onegai shimasu): コーヒーをおねがいします (kōhī o onegai shimasu)." }
    ]},
    { key: "polite", label: "Polite or casual", jp: "丁寧", mark: "礼", rules: [
      { from: "Phrases", title: "Polite or casual", jp: "です・ます", keys: "polite casual formal friends desu masu genki onegai",
        lead: "Strangers, staff, older people: polite. Friends: drop the ending.",
        cols: [
          { mark: "", ro: "", label: "polite", ex: [["おげんき", "ですか", "", "o genki desu ka?", "How are you?"], ["コーヒーをおねがい", "します", "", "kōhī o onegai shimasu", "A coffee, please"], ["げんき", "です", "", "genki desu", "I’m fine"]] },
          { mark: "", ro: "", label: "casual", ex: [["げんき？", "", "", "genki?", "How are you?"], ["コーヒー、おねがい", "", "", "kōhī, onegai", "Coffee, please"], ["げんき", "", "", "genki", "I’m fine"]] }
        ],
        foot: "As a traveler, stay polite: です (desu) and ます (masu) are always safe." },
      { from: "Bonus", title: "Casual verbs: たべる (taberu) instead of たべます (tabemasu)", jp: "る・う", keys: "casual plain dictionary form taberu nomu suru wakaru wakatta wakannai friends verb",
        lead: "With friends, verbs lose ます (masu). Questions just rise at the end, no か (ka).",
        cols: [
          { mark: "ます", ro: "masu", label: "polite", ex: [["たべ", "ます", "", "tabemasu", "I eat"], ["の", "みます", "", "nomimasu", "I drink"], ["し", "ます", "", "shimasu", "I do"], ["わか", "りました", "", "wakarimashita", "Got it"]] },
          { mark: "る", ro: "ru", label: "casual", ex: [["たべ", "る", "", "taberu", "I eat"], ["の", "む", "", "nomu", "I drink"], ["", "する", "", "suru", "I do"], ["わか", "った", "", "wakatta", "Got it"]] }
        ],
        foot: "Questions: なにたべる？ (nani taberu?) = なにをたべますか (nani o tabemasu ka). Negative: わかんない (wakannai) = わかりません (wakarimasen). Listen for it, but speak polite with strangers." }
    ]},
    { key: "numbers", label: "Time and numbers", jp: "時間と数字", mark: "数", rules: [
      { lesson: 9, title: "Telling the hour: number + じ (ji)", jp: "〜じ", keys: "time hour o'clock oclock ji nanji what time ichiji hachiji kuji yoji shichiji number",
          lead: "Say the number, add じ (ji). Three hours change their number.",
          cols: [
            { mark: "じ", ro: "ji", label: "as usual", ex: [["いち", "じ", "", "ichi ji", "1 o’clock"], ["に", "じ", "", "ni ji", "2 o’clock"], ["はち", "じ", "", "hachi ji", "8 o’clock"]] },
            { mark: "4·7·9", ro: "ji", label: "special", ex: [["よ", "じ", "", "yo ji", "4 o’clock (not yon)"], ["しち", "じ", "", "shichi ji", "7 o’clock (not nana)"], ["く", "じ", "", "ku ji", "9 o’clock (not kyū)"]] }
          ],
          foot: "To ask: なんじですか (nan ji desu ka) = what time is it? · なんじに (nan ji ni) = at what time? Answer: くじに (ku ji ni) = at 9." },
      { lesson: 14, title: "Number + ばん (ban): number fifteen, track 2", jp: "〜ばん", keys: "ban bansen number track platform ichiban best which number nanban station train seat",
        lead: "Add ばん (ban) to a number for its place in a series. Add せん (sen) on top for a train track.",
        cols: [
          { mark: "番", ro: "ban", label: "number…", ex: [["いち", "ばん", "", "ichiban", "Number 1 / the best"], ["じゅうご", "ばん", "", "jū go ban", "Number 15"], ["なん", "ばん", "ですか", "nan ban desu ka?", "What number?"]] },
          { mark: "番線", ro: "bansen", label: "track", ex: [["に", "ばんせん", "", "ni bansen", "Track 2"], ["なん", "ばんせん", "ですか", "nan bansen desu ka?", "Which track?"]] }
        ],
        foot: "Station boards write it 2番線 (ni bansen). Not the same ばん as 晩 (ban, evening) in こんばんは (konbanwa)." },
      { from: "Phrases", title: "Hundreds and thousands: sound changes", jp: "びゃく・ぜん", keys: "numbers price hyaku byaku pyaku sen zen man hundred thousand yen",
        lead: "For prices: 3, 6 and 8 change the sound of ひゃく (hyaku, 100) and せん (sen, 1,000).",
        cols: [
          { mark: "百", ro: "hyaku", label: "100s", ex: [["さん", "びゃく", "", "sanbyaku", "300"], ["ろっ", "ぴゃく", "", "roppyaku", "600"], ["はっ", "ぴゃく", "", "happyaku", "800"]] },
          { mark: "千", ro: "sen", label: "1,000s", ex: [["さん", "ぜん", "", "sanzen", "3,000"], ["はっ", "せん", "", "hassen", "8,000"], ["いち", "まん", "", "ichi man", "10,000"]] }
        ],
        foot: "Only 3 and 8 change: にせん (ni sen), よんせん (yon sen), ごせん (go sen), ろくせん (roku sen), ななせん (nana sen), きゅうせん (kyū sen) stay regular. Japanese counts in blocks of 10,000 (まん, man): 20,000 yen = にまんえん (ni man en)." }
    ]}
  ],

  lessons: [
    { number: 1, jp: "第1課",
      words: [
        ["アメリカじん", "Pimsleur shows: アメリカ人. アメリカ (amerika) is katakana, じん (jin, 人) = person", "amerikajin", "American (person).", "ah-meh-ree-kah-jeen"],
        ["いいえ", "", "iie", "No.", "ee-eh"],
        ["えいご", "Pimsleur shows: 英語", "eigo", "English (language).", "ay-go"],
        ["です", "Ends a polite sentence, like “is / am / are”. The final u is almost silent", "desu", "Is / am / are.", "dess"],
        ["わかりません", "", "wakarimasen", "I don’t understand.", "wah-kah-ree-mah-sen"],
        ["わかりますか。", "か (ka) at the end turns it into a question", "wakarimasu ka?", "Do you understand?", "wah-kah-ree-mahss kah?"],
        ["アメリカのかた", "Pimsleur shows: アメリカの方. かた (kata) = polite word for “person”", "amerika no kata", "An American (polite).", "ah-meh-ree-kah noh kah-tah"],
        ["にほんご", "Pimsleur shows: 日本語", "nihongo", "Japanese (language).", "nee-hon-go"],
        ["はい", "", "hai", "Yes.", "hi"],
        ["すこし", "Pimsleur shows: 少し", "sukoshi", "A little.", "s’koh-shee"],
        ["わかります", "", "wakarimasu", "I understand.", "wah-kah-ree-mahss"]
      ]
    },
    { number: 2, jp: "第2課",
      words: [
        ["じょうず", "Pimsleur shows: 上手", "jōzu", "Skilled, good at (something).", "joh-zoo"],
        ["ありがとう", "Casual. Add ございます (gozaimasu) to be polite", "arigatō", "Thanks.", "ah-ree-gah-toh"],
        ["じゃあ、また", "Pimsleur shows: じゃあ、また", "jaa, mata", "See you, then.", "jah, mah-tah"],
        ["ありがとうございます", "", "arigatō gozaimasu", "Thank you (polite).", "ah-ree-gah-toh go-zye-mahss"],
        ["いい", "", "ii", "Good, nice.", "ee-ee"],
        ["そう", "", "sō", "So, like that.", "soh"],
        ["おてんき", "Pimsleur shows: お天気. お (o) makes it polite", "otenki", "Weather.", "oh-ten-kee"],
        ["じょうずじゃありません", "Pimsleur shows: 上手じゃありません", "jōzu ja arimasen", "I’m not good (at it).", "joh-zoo jah ah-ree-mah-sen"],
        ["そうですね", "", "sō desu ne", "That’s right. / Let me see…", "soh dess neh"],
        ["おはよう", "Casual. おはようございます (ohayō gozaimasu) is the polite form", "ohayō", "Good morning (casual).", "oh-hah-yoh"]
      ],
      dialogues: [
        { title: "Speak Easy · do you understand Japanese?", note: "Pimsleur Speak Easy dialogue.", lines: [
          ["A", "すみません。にほんごがわかりますか。", "sumimasen. nihongo ga wakarimasu ka?", "Excuse me. Do you understand Japanese?"],
          ["B", "はい、すこし。", "hai, sukoshi", "Yes, a little."],
          ["A", "アメリカのかたですか。", "amerika no kata desu ka?", "Are you American?"],
          ["B", "はい。アメリカじんです。えいごがわかりますか。", "hai. amerikajin desu. eigo ga wakarimasu ka?", "Yes, I’m American. Do you understand English?"],
          ["A", "いいえ、わかりません。", "iie, wakarimasen", "No, I don’t understand."]
        ]}
      ]
    },
    { number: 3, jp: "第3課",
      words: [
        ["まだまだです", "", "mada mada desu", "I still have a long way to go. (modest reply to a compliment)", "mah-dah mah-dah dess"],
        ["どうも", "Example: どうもありがとうございます (dōmo arigatō gozaimasu). Thank you very much.", "dōmo", "Very much, indeed. Alone: a quick “thanks”.", "doh-moh"],
        ["こんにちは", "は here is read wa", "konnichiwa", "Good afternoon / hello.", "kon-nee-chee-wah"],
        ["まだ", "", "mada", "Still / not yet.", "mah-dah"],
        ["いやな", "Example: いやなおてんきですね (iya na otenki desu ne). Nasty weather, isn’t it?", "iyana", "Unpleasant, nasty (e.g. weather).", "ee-yah-nah"],
        ["にほんのかた", "Pimsleur shows: 日本のかた", "nihon no kata", "A Japanese person (polite).", "nee-hon no kah-tah"],
        ["にほんじん", "Pimsleur shows: 日本人", "nihonjin", "Japanese (person).", "nee-hon-jeen"],
        ["でも", "", "demo", "But / however.", "deh-moh"],
        ["よく", "Example: にほんごがよくわかりますね (nihongo ga yoku wakarimasu ne) = you understand Japanese well", "yoku", "Well (as in “you understand well”).", "yoh-koo"],
        ["にほん", "Pimsleur shows: 日本", "nihon", "Japan.", "nee-hon"],
        ["まだじょうずじゃありません。", "Pimsleur shows: まだ上手じゃありません。", "mada jōzu ja arimasen", "I’m not good yet.", "mah-dah joh-zoo jah ah-ree-mah-sen"],
        ["にほんじんじゃありません。", "Pimsleur shows: 日本人じゃありません。", "nihonjin ja arimasen", "I’m not Japanese.", "nee-hon-jeen jah ah-ree-mah-sen"],
        ["そうです", "Without ね (ne): a plain “yes, that’s it” (そうですね, sō desu ne = “indeed, isn’t it?”)", "sō desu", "That’s right / Yes, it is.", "soh dess"],
        ["ええ", "", "ee", "Yes (softer, more conversational than はい).", "eh-eh"],
        ["おじょうずです", "Pimsleur shows: お上手です. お (o) = polite: said about someone else, never about yourself", "ojōzu desu", "You’re very skilled (polite).", "oh-joh-zoo dess"]
      ],
      dialogues: [
        { title: "Speak Easy 1 · the compliment", note: "Pimsleur dialogue, lesson 3.", lines: [
          ["A", "すみません。にほんのかたですか。", "sumimasen. nihon no kata desu ka?", "Excuse me. Are you Japanese?"],
          ["B", "はい、そうです。", "hai, sō desu", "Yes, I am."],
          ["A", "わたしはアメリカじんです。", "watashi wa amerikajin desu", "I’m American."],
          ["B", "でも、にほんごがよくわかりますね。", "demo, nihongo ga yoku wakarimasu ne", "But you understand Japanese well."],
          ["A", "ええ、すこし。でも、まだまだです。", "ee, sukoshi. demo, mada mada desu", "Yes, a little. But I still have a long way to go."],
          ["B", "いいえ、おじょうずです。", "iie, ojōzu desu", "No, you’re very good."],
          ["A", "ありがとうございます。", "arigatō gozaimasu", "Thank you."]
        ]},
        { title: "Speak Easy 2 · good morning", note: "Pimsleur dialogue, lesson 3.", lines: [
          ["A", "おはようございます。", "ohayō gozaimasu", "Good morning."],
          ["B", "おはようございます。", "ohayō gozaimasu", "Good morning."],
          ["A", "いいおてんきですね。", "ii otenki desu ne", "Nice weather, isn’t it?"],
          ["B", "あ、にほんごがわかりますか。", "a, nihongo ga wakarimasu ka?", "Oh, you understand Japanese?"],
          ["A", "はい、すこし。でも、まだじょうずじゃありません。", "hai, sukoshi. demo, mada jōzu ja arimasen", "Yes, a little. But I’m not good yet."],
          ["B", "アメリカのかたですか。", "amerika no kata desu ka?", "Are you American?"],
          ["A", "はい。", "hai", "Yes."],
          ["B", "でも、にほんごがよくわかりますね。", "demo, nihongo ga yoku wakarimasu ne", "But you understand Japanese well."]
        ]}
      ]
    },
    { number: 4, jp: "第4課",
      words: [
        ["どこ", "Example: えきはどこですか (eki wa doko desu ka). Where is the station?", "doko", "Where?", "doh-koh"],
        ["じょうずに", "Pimsleur shows: 上手に. Example: にほんごをじょうずにはなしますね (nihongo o jōzu ni hanashimasu ne). You speak Japanese well.", "jōzu ni", "Well, skillfully (how you do something).", "joh-zoo nee"],
        ["ここ", "ここ (koko) here, near me · あそこ (asoko) over there, far from both of us", "koko", "Here.", "koh-koh"],
        ["えき", "Pimsleur shows: 駅", "eki", "Station.", "eh-kee"],
        ["こうえん", "Pimsleur shows: 公園", "kōen", "Park.", "koh-en"],
        ["あそこ", "", "asoko", "Over there.", "ah-soh-koh"],
        ["なんですか", "Pimsleur shows: なんですか (何ですか)", "nan desu ka?", "What is it?", "nahn dess kah?"],
        ["うえのこうえん", "Pimsleur shows: 上野公園", "Ueno kōen", "Ueno Park (Tokyo).", "oo-eh-noh koh-en"],
        ["はなします", "Pimsleur shows: 話します", "hanashimasu", "I / you speak.", "hah-nah-shee-mahss"],
        ["うえのえきはどこですか。", "Pimsleur shows: 上野駅はどこですか？ (は is read wa)", "Ueno eki wa doko desu ka?", "Where is Ueno Station?", "oo-eh-noh eh-kee wah doh-koh dess kah?"]
      ],
      dialogues: [
        { title: "Speak Easy · Ueno Park", note: "Pimsleur dialogue, lesson 4.", lines: [
          ["A", "あのう、すみません。", "anō, sumimasen", "Um, excuse me. (あのう, anō = polite hesitation)"],
          ["B", "はい、なんですか。", "hai, nan desu ka?", "Yes, what is it?"],
          ["A", "うえのこうえんはどこですか。", "Ueno kōen wa doko desu ka?", "Where is Ueno Park?"],
          ["B", "あそこです。", "asoko desu", "It’s over there."],
          ["A", "うえのえきは？", "Ueno eki wa?", "And Ueno Station?"],
          ["B", "ここですよ。", "koko desu yo", "It’s right here. (よ, yo = “I tell you”)"],
          ["A", "どうもありがとうございます。", "dōmo arigatō gozaimasu", "Thank you very much."]
        ]}
      ]
    },
    { number: 5, jp: "第5課",
      words: [
        ["たべます", "Pimsleur shows: 食べます", "tabemasu", "I / you eat.", "tah-beh-mahss"],
        ["たべませんか", "Pimsleur shows: 食べませんか. ～ませんか (-masen ka) = “won’t you…?”, a polite invitation", "tabemasen ka?", "Would you like to eat?", "tah-beh-mah-sen kah?"],
        ["なにか", "Pimsleur shows: 何か. Example: なにかたべませんか (nanika tabemasen ka). Would you like to eat something?", "nanika", "Something.", "nah-nee-kah"],
        ["そうですね", "Here: thinking before you answer. Also “that’s right, isn’t it?” (Phrases)", "sō desu ne", "Well… let me see.", "soh dess neh"],
        ["いえ", "A shorter, softer いいえ (iie)", "ie", "No (as in “No, thank you”).", "ee-eh (short)"],
        ["たべません", "Pimsleur shows: 食べません. ～ます (-masu) = do · ～ません (-masen) = don’t", "tabemasen", "I / you don’t eat.", "tah-beh-mah-sen"],
        ["のみます", "Pimsleur shows: 飲みます", "nomimasu", "I / you drink.", "noh-mee-mahss"],
        ["いえ、けっこうです", "Pimsleur shows: いえ、結構です. Small っ = short pause: kek·kō", "ie, kekkō desu", "No, thank you. (polite refusal)", "ee-eh, keck-koh dess"],
        ["のみませんか", "Pimsleur shows: 飲みませんか", "nomimasen ka?", "Would you like to drink (something)?", "noh-mee-mah-sen kah?"]
      ],
      dialogue: [
        ["A", "なにかたべませんか。", "nanika tabemasen ka?", "Would you like to eat something?"],
        ["B", "いえ、けっこうです。", "ie, kekkō desu", "No, thank you."],
        ["A", "なにかのみませんか。", "nanika nomimasen ka?", "Would you like something to drink?"],
        ["B", "そうですね…ええ、ありがとうございます。", "sō desu ne… ee, arigatō gozaimasu", "Let me see… yes, thank you."]
      ]
    },
    { number: 6, jp: "第6課",
      words: [
        ["どこで", "Where an action happens. Example: どこでたべますか (doko de tabemasu ka). Where shall we eat?", "doko de", "Where (at which place)?", "doh-koh deh"],
        ["わたしの", "Pimsleur shows: 私の. の (no) = ’s / of. Example: わたしのおきにいりのレストラン (watashi no okiniiri no resutoran), my favorite restaurant", "watashi no", "My.", "wah-tah-shee noh"],
        ["はなしません", "Pimsleur shows: 話しません. ～ます (-masu) → ～ません (-masen), Lesson 5", "hanashimasen", "I / you don’t speak.", "hah-nah-shee-mah-sen"],
        ["いつ", "Example: いつたべますか (itsu tabemasu ka). When shall we eat?", "itsu", "When?", "ee-tsoo"],
        ["レストラン", "Katakana (from English “restaurant”)", "resutoran", "Restaurant.", "reh-soo-toh-rahn"],
        ["あとで", "Pimsleur shows: 後で. Example: あとでたべます (atode tabemasu). I’ll eat later.", "atode", "Later.", "ah-toh-deh"],
        ["おきにいりの", "Pimsleur shows: お気に入りの", "okiniiri no", "Favorite.", "oh-kee-nee-ee-ree noh"],
        ["わたしも", "Pimsleur shows: 私も. も (mo) = too, also", "watashi mo", "Me too / I also.", "wah-tah-shee moh"],
        ["いま", "Pimsleur shows: 今. Example: いまのみます (ima nomimasu). I’ll drink now.", "ima", "Now.", "ee-mah"],
        ["カフェ", "Katakana (from French “café”)", "kafe", "Café.", "kah-feh"]
      ],
      sentences: [
        ["いまたべません。", "Pimsleur shows: 今食べません。", "ima tabemasen", "I’m not going to eat now.", "ee-mah tah-beh-mah-sen"],
        ["どこでたべますか。", "Pimsleur shows: どこで食べますか。", "doko de tabemasu ka?", "Where are you going to eat?", "doh-koh deh tah-beh-mahss kah?"],
        ["わたしもはなしません。", "Pimsleur shows: 私も話しません。", "watashi mo hanashimasen", "I don’t speak (it) either.", "wah-tah-shee moh hah-nah-shee-mah-sen"],
        ["いい、でもあとで。", "Pimsleur shows: いい、でも後で。 いい (ii) = good, fine (here: yes) · でも (demo) = but · あとで (atode) = later", "ii, demo atode", "OK, but later.", "ee-ee, deh-moh ah-toh-deh"],
        ["カフェでなにかのみませんか。", "Pimsleur shows: カフェで何か飲みませんか。 で (de) = at (where you do it)", "kafe de nanika nomimasen ka?", "Won’t you drink something at the café?", "kah-feh deh nah-nee-kah noh-mee-mah-sen kah?"]
      ],
      dialogues: [
        { title: "Speak Easy · coffee", note: "Pimsleur dialogue, lesson 6.", lines: [
          ["A", "こんにちは。", "konnichiwa", "Hello."],
          ["B", "こんにちは。いいおてんきですね。", "konnichiwa. ii otenki desu ne", "Hello. Nice weather, isn’t it?"],
          ["A", "そうですね。", "sō desu ne", "Yes, it is."],
          ["B", "なにかたべませんか。", "nanika tabemasen ka?", "Would you like to eat something?"],
          ["A", "いえ、けっこうです。でも、なにかのみます。", "ie, kekkō desu. demo, nanika nomimasu", "No, thank you. But I’ll drink something."],
          ["B", "なにをのみますか。", "nani o nomimasu ka?", "What will you drink? (なに, nani = what · を, read o, marks the object)"],
          ["A", "コーヒーをのみます。", "kōhī o nomimasu", "I’ll have coffee. (コーヒー, kōhī, is katakana)"],
          ["B", "わたしもコーヒーをのみます。", "watashi mo kōhī o nomimasu", "I’ll have coffee too."]
        ]}
      ]
    },
    { number: 7, jp: "第7課",
      words: [
        ["ほしいです", "Pimsleur shows: 欲しいです. Example: コーヒーがほしいです (kōhī ga hoshii desu). I want a coffee.", "hoshii desu", "I want (a thing).", "hoh-shee dess"],
        ["ほしくありません", "Pimsleur shows: 欲しくありません. Negative of ほしいです (hoshii desu)", "hoshiku arimasen", "I don’t want (it).", "hoh-shee-koo ah-ree-mah-sen"],
        ["コーヒー", "Katakana (from “coffee”)", "kōhī", "Coffee.", "koh-hee"],
        ["ラテ", "Katakana (from “latte”)", "rate", "Latte.", "rah-teh"],
        ["こうちゃ", "Pimsleur shows: 紅茶 (literally “red tea”)", "kōcha", "Black tea.", "koh-chah"],
        ["ひるごはん", "Pimsleur shows: 昼ご飯. ひる (hiru) = noon · ごはん (gohan) = meal (also “rice”)", "hirugohan", "Lunch.", "hee-roo-go-hahn"],
        ["いいです", "Here: agreeing, “OK”. (Also “no thanks” depending on the tone)", "ii desu", "OK.", "ee-ee dess"],
        ["ここで", "Where an action happens (like どこで, doko de). Example: ここでたべます (koko de tabemasu). I’ll eat here.", "koko de", "Here (at this place).", "koh-koh deh"],
        ["わかりませんか", "Pimsleur shows: わかりませんか", "wakarimasen ka?", "You don’t know? / Don’t you understand?", "wah-kah-ree-mah-sen kah?"],
        ["いいですか。", "Asking for permission or agreement. Same いい (ii) as “good”, said with a rising tone", "ii desu ka?", "Is it OK? / Is that all right?", "ee-ee dess kah?"],
        ["いきましょう", "Pimsleur shows: 行きましょう. いきます (ikimasu, go) → 〜ましょう (-mashō) = “let’s…”", "ikimashō", "Let’s go.", "ee-kee-mah-shoh"],
        ["なにを", "Pimsleur shows: 何を. を (read “o”) marks what you eat, drink, want to do. Example: なにをたべますか (nani o tabemasu ka). What will you eat?", "nani o", "What (as the object).", "nah-nee oh"]
      ],
      sentences: [
        ["なにをたべますか。", "Pimsleur shows: 何を食べますか。", "nani o tabemasu ka?", "What will you eat?", "nah-nee oh tah-beh-mahss kah?"],
        ["ひるごはんをたべます。", "Pimsleur shows: 昼ご飯を食べます。", "hirugohan o tabemasu", "I’ll eat lunch.", "hee-roo-go-hahn oh tah-beh-mahss"],
        ["コーヒーをのみます。", "Pimsleur shows: コーヒーを飲みます。 を (read “o”) marks what you drink", "kōhī o nomimasu", "I’ll drink coffee. / I’ll have a coffee.", "koh-hee oh noh-mee-mahss"],
        ["コーヒーがほしいです。", "Pimsleur shows: コーヒーが欲しいです。 With ほしい (hoshii) the thing you want takes が (ga), not を (o)", "kōhī ga hoshii desu", "I want a coffee.", "koh-hee gah hoh-shee dess"]
      ],
      dialogues: [
        { title: "Speak Easy · my favorite café", note: "Pimsleur dialogue, lesson 7.", lines: [
          ["A", "いまなにかたべますか。", "ima nanika tabemasu ka?", "Are you going to eat something now?"],
          ["B", "あとでたべます。でも、なにかのみたいです。", "atode tabemasu. demo, nanika nomitai desu", "I’ll eat later. But I’d like to drink something. (〜たい, -tai = want to)"],
          ["A", "どこで？", "doko de?", "Where?"],
          ["B", "そうですね…わたしのおきにいりのカフェで。", "sō desu ne… watashi no okiniiri no kafe de", "Let me see… at my favorite café."],
          ["A", "いいですね。どこですか。", "ii desu ne. doko desu ka?", "Sounds good. Where is it?"],
          ["B", "あそこです。いきましょう。", "asoko desu. ikimashō", "It’s over there. Let’s go. (〜ましょう, -mashō = let’s)"]
        ]}
      ]
    },
    { number: 8, jp: "第8課",
      words: [
        ["かいます", "Pimsleur shows: 買います", "kaimasu", "I buy / I’ll buy.", "kye-mahss"],
        ["かいますか。", "Pimsleur shows: 買いますか。", "kaimasu ka?", "Will you buy (it)?", "kye-mahss kah?"],
        ["ごとうちグッズ", "Pimsleur shows: ご当地グッズ. Souvenirs you only find in that town or region (local snacks, keychains, mascots). グッズ (guzzu) is katakana, from “goods”", "gotōchi guzzu", "Local souvenirs.", "go-toh-chee goo-zzoo"],
        ["と", "Joins nouns: コーヒーとこうちゃ (kōhī to kōcha) = coffee and black tea", "to", "And (A と B = A and B).", "toh"],
        ["します", "Very common verb. Same endings as のみます (nomimasu): しません (shimasen) = don’t do · したいです (shitai desu) = want to do · しましょう (shimashō) = let’s do. Example: なにをしますか (nani o shimasu ka) = what will you do?", "shimasu", "I do / I’ll do.", "shee-mahss"],
        ["か", "Between two things it means “or”: コーヒーかこうちゃ (kōhī ka kōcha) = coffee or black tea. At the end of a sentence it makes a question (…ですか, desu ka)", "ka", "Or (A か B = A or B).", "kah"],
        ["だれ", "Pimsleur shows: 誰", "dare", "Who?", "dah-reh"],
        ["いまから", "Pimsleur shows: 今から. いま (ima) now + から (kara) from", "ima kara", "From now on / starting now.", "ee-mah kah-rah"],
        ["ホテル", "Katakana (from “hotel”)", "hoteru", "Hotel.", "hoh-teh-roo"],
        ["から", "Comes after the word: いまから (ima kara) = from now, ホテルから (hoteru kara) = from the hotel", "kara", "From.", "kah-rah"],
        ["おねがいします", "Pimsleur shows: お願いします. Put the thing you ask for in front: コーヒーをおねがいします (kōhī o onegai shimasu). Among friends: おねがい (onegai)", "onegai shimasu", "Please (asking for something).", "oh-neh-guy shee-mahss"],
        ["ホテルのレストラン", "の (no) links two nouns, like “’s”: the hotel’s restaurant", "hoteru no resutoran", "The hotel restaurant.", "hoh-teh-roo noh reh-s’toh-rahn"]
      ],
      sentences: [
        ["コーヒーをおねがいします。", "Pimsleur shows: コーヒーをお願いします。 In quick speech the を (o) is often dropped: コーヒー、おねがいします (kōhī, onegai shimasu)", "kōhī o onegai shimasu", "A coffee, please.", "koh-hee oh oh-neh-guy shee-mahss"],
        ["いまからなにをしますか。", "Pimsleur shows: 今から何をしますか。 いまから (ima kara) = from now · なにを (nani o) = what · します (shimasu) = to do", "ima kara nani o shimasu ka?", "What are you going to do now?", "ee-mah kah-rah nah-nee oh shee-mahss kah?"],
        ["レストランはどこですか。", "は is read “wa” here. Same pattern as うえのえきはどこですか (Ueno eki wa doko desu ka, Lesson 4): [place] は どこですか (wa doko desu ka)", "resutoran wa doko desu ka?", "Where is the restaurant?", "reh-s’toh-rahn wah doh-koh dess kah?"]
      ],
      dialogues: [
        { title: "Speak Easy · two coffees", note: "Pimsleur dialogue, lesson 8. Notice を (o) with のみます (nomimasu) but が (ga) with ほしい (hoshii).", lines: [
          ["A", "たなかさん、なにかたべますか。", "Tanaka san, nanika tabemasu ka?", "Mr. / Ms. Tanaka, will you eat something?"],
          ["B", "いいえ、でもなにかのみたいです。", "iie, demo nanika nomitai desu", "No, but I’d like to drink something."],
          ["A", "なにをのみますか。", "nani o nomimasu ka?", "What will you drink?"],
          ["B", "そうですね…こうちゃ、いいえ、コーヒーをのみます。", "sō desu ne… kōcha, iie, kōhī o nomimasu", "Let me see… black tea, no, I’ll have coffee."],
          ["A", "わたしもコーヒーがほしいです。…すみません！コーヒーをふたつおねがいします。", "watashi mo kōhī ga hoshii desu… sumimasen! kōhī o futatsu onegai shimasu", "I want coffee too… Excuse me! Two coffees, please. (ふたつ futatsu = two things)"]
        ]}
      ]
    },
    { number: 9, jp: "第9課",
      words: [
        ["じ", "Pimsleur shows: 時. Goes after the number: いちじ (ichi ji) = 1 o’clock, はちじ (hachi ji) = 8 o’clock", "ji", "O’clock.", "jee"],
        ["いちじ", "Pimsleur shows: 一時. いち (ichi) one + じ (ji)", "ichi ji", "1 o’clock.", "ee-chee jee"],
        ["に", "Pimsleur shows: 二. So にじ (ni ji) = 2 o’clock", "ni", "2", "nee"],
        ["はち", "Pimsleur shows: 八", "hachi", "8", "hah-chee"],
        ["はちじ", "Pimsleur shows: 八時", "hachi ji", "8 o’clock.", "hah-chee jee"],
        ["くじ", "Pimsleur shows: 九時. 9 is usually きゅう (kyū), but for the hour it is く (ku): くじ (ku ji), never きゅうじ", "ku ji", "9 o’clock.", "koo jee"],
        ["いっしょに", "Pimsleur shows: 一緒に. Example: いっしょにたべませんか (issho ni tabemasen ka) = shall we eat together?", "issho ni", "Together.", "ees-shoh nee"],
        ["といっしょに", "Pimsleur shows: と一緒に. The person comes first: パーカーさんといっしょに (Pākā san to issho ni) = together with Mr. Parker", "to issho ni", "(Together) with someone.", "toh ees-shoh nee"],
        ["なんじに", "Pimsleur shows: 何時に. なん (nan) what + じ (ji) hour + に (ni) at. Example: なんじにたべますか (nan ji ni tabemasu ka) = what time shall we eat? Answer with the hour + に: はちじに (hachi ji ni) = at 8", "nan ji ni", "At what time?", "nahn jee nee"],
        ["ぜひ", "Kanji: 是非 (rarely used). The warm way to accept an invitation: ええ、ぜひ (ee, zehi) = yes, I’d love to. Answer to たべませんか (tabemasen ka, won’t you eat?)", "zehi", "By all means / I’d love to.", "zeh-hee"],
        ["わかりました", "Pimsleur shows: わかりました. Past of わかります (wakarimasu). What you say when someone tells you a time or a plan", "wakarimashita", "Got it / Understood / OK.", "wah-kah-ree-mahsh-tah"]
      ],
      sentences: [
        ["パーカーさんもたべませんか。", "Pimsleur shows: パーカーさんも食べませんか。 も (mo) = too · 〜ませんか (-masen ka) = won’t you…? (a friendly invitation, Lesson 5)", "Pākā san mo tabemasen ka?", "Would you like to eat too, Mr. / Ms. Parker?", "pah-kah sahn moh tah-beh-mah-sen kah?"],
        ["ホテルのレストランで？", "で (de) = at (where it happens), like どこで (doko de)", "hoteru no resutoran de?", "At the hotel restaurant?", "hoh-teh-roo noh reh-s’toh-rahn deh?"]
      ],
      dialogues: [
        { title: "Speak Easy · lunch at the hotel", note: "Pimsleur dialogue, lesson 9. A friendly invitation with 〜ませんか (-masen ka).", lines: [
          ["A", "さとうさん、こんにちは。", "Satō san, konnichiwa", "Hello, Mr. / Ms. Satō."],
          ["B", "あ、パーカーさん、こんにちは。", "a, Pākā san, konnichiwa", "Oh, Mr. / Ms. Parker, hello."],
          ["A", "さとうさん、いまからなにをしますか。", "Satō san, ima kara nani o shimasu ka?", "Mr. / Ms. Satō, what are you going to do now?"],
          ["B", "ひるごはんをたべます。パーカーさんもたべませんか。", "hirugohan o tabemasu. Pākā san mo tabemasen ka?", "I’m going to have lunch. Would you like to eat too, Mr. / Ms. Parker?"],
          ["A", "ええ、どこでたべますか。", "ee, doko de tabemasu ka?", "Yes. Where shall we eat?"],
          ["B", "そうですね、ホテルのレストランで？", "sō desu ne, hoteru no resutoran de?", "Let me see… at the hotel restaurant?"],
          ["A", "ええ、いいですね。", "ee, ii desu ne", "Yes, sounds good."]
        ]}
      ]
    },
    { number: 10, jp: "第10課",
      words: [
        ["たべたいです", "Pimsleur shows: 食べたいです. たべます (tabemasu) → たべたいです (tabetai desu)", "tabetai desu", "I want to eat.", "tah-beh-tye dess"],
        ["たべたくありません", "Pimsleur shows: 食べたくありません. Negative of たべたいです (tabetai desu): 〜たい (-tai) → 〜たくありません (-taku arimasen). Same pattern as ほしくありません (hoshiku arimasen, Lesson 7)", "tabetaku arimasen", "I don’t want to eat.", "tah-beh-tah-koo ah-ree-mah-sen"],
        ["のみたいです", "Pimsleur shows: 飲みたいです", "nomitai desu", "I want to drink.", "noh-mee-tye dess"],
        ["ちょっと", "Pimsleur shows: ちょっと. Casual cousin of すこし (sukoshi). Also a soft way to say no: ちょっと… (chotto…) = that’s a bit difficult", "chotto", "A little bit.", "choht-toh"],
        ["さん", "Pimsleur shows: 三. Same sound as the さん (san) after names, different meaning", "san", "3", "sahn"],
        ["よ", "Pimsleur shows: 四. 4 is usually よん (yon), but for the hour it is よ (yo)", "yo", "4 (with o’clock).", "yoh"],
        ["よじ", "Pimsleur shows: 四時. Never よんじ (yon ji)", "yo ji", "4 o’clock.", "yoh jee"],
        ["ご", "Pimsleur shows: 五", "go", "5", "goh"],
        ["ごじ", "Pimsleur shows: 五時", "go ji", "5 o’clock.", "goh jee"],
        ["く", "Pimsleur shows: 九. 9 is usually きゅう (kyū), but for the hour it is く (ku): くじ (ku ji)", "ku", "9 (with o’clock).", "koo"],
        ["それとも", "“Or” at the start of a question, to offer another choice. Between two nouns you use か (ka): コーヒーかこうちゃ (kōhī ka kōcha)", "soretomo", "Or (offering another choice).", "soh-reh-toh-moh"],
        ["だいじょうぶです", "Kanji: 大丈夫です. Very useful: it’s fine / no problem. Also a polite “no thanks”, e.g. when the cashier offers a bag. As a question: だいじょうぶですか (daijōbu desu ka) = are you OK? / is that OK?", "daijōbu desu", "It’s fine / No problem.", "dye-joh-boo dess"]
      ],
      sentences: [
        ["それとも、ごじ？", "Pimsleur shows: それとも五時？", "soretomo, go ji?", "Or five o’clock?", "soh-reh-toh-moh, goh jee?"],
        ["いちじはどうですか。", "Pimsleur shows: 一時はどうですか。 [thing] は どうですか (wa dō desu ka) = how about [thing]? Use it to suggest anything: コーヒーはどうですか (kōhī wa dō desu ka)", "ichi ji wa dō desu ka?", "How about one o’clock?", "ee-chee jee wah doh dess kah?"],
        ["いっしょにひるごはんをたべませんか。", "Pimsleur shows: 一緒に昼ご飯を食べませんか。 いっしょに (issho ni) = together · 〜ませんか (-masen ka) = won’t you…?", "issho ni hirugohan o tabemasen ka?", "Would you like to have lunch together?", "ees-shoh nee hee-roo-go-hahn oh tah-beh-mah-sen kah?"],
        ["じゃあ、いちじに。", "Pimsleur shows: じゃあ、一時に。 Closing a plan: じゃあ (jā) = well then · に (ni) = at", "jā, ichi ji ni", "See you at one, then.", "jah, ee-chee jee nee"]
      ],
      dialogues: [
        { title: "Speak Easy · lunch at one", note: "Pimsleur dialogue, lesson 10. Making a plan: invite, set a time, pick a place.", lines: [
          ["A", "さとうさん、いっしょにひるごはんをたべませんか。", "Satō san, issho ni hirugohan o tabemasen ka?", "Mr. / Ms. Satō, would you like to have lunch together?"],
          ["B", "ええ、ぜひ。なんじにたべますか。", "ee, zehi. nan ji ni tabemasu ka?", "Yes, I’d love to. What time shall we eat?"],
          ["A", "いちじはどうですか。", "ichi ji wa dō desu ka?", "How about one o’clock?"],
          ["B", "わかりました。どこでたべますか。", "wakarimashita. doko de tabemasu ka?", "OK. Where shall we eat?"],
          ["A", "ホテルとうきょうのレストランはどうですか。", "Hoteru Tōkyō no resutoran wa dō desu ka?", "How about the restaurant at the Hotel Tokyo? (とうきょう, Tōkyō, usually written 東京)"],
          ["B", "いいですね。じゃあ、いちじに。", "ii desu ne. jā, ichi ji ni", "Sounds good. See you at one, then."]
        ]}
      ]
    },
    { number: 11, jp: "第11課",
      words: [
        ["こんばん", "Pimsleur shows: 今晩. こん (kon) = this · ばん (ban) = evening. Same ばん as in こんばんは (konbanwa, good evening)", "konban", "This evening / tonight.", "kohm-bahn"],
        ["ばんごはん", "Pimsleur shows: 晩ご飯. Like ひるごはん (hirugohan, lunch): ばん (ban) evening + ごはん (gohan) meal", "bangohan", "Dinner.", "bahn-go-hahn"],
        ["しちじ", "Pimsleur shows: 七時. 7 is usually なな (nana), but for the hour it is しち (shichi)", "shichi ji", "7 o’clock.", "shee-chee jee"],
        ["じゅうじ", "Pimsleur shows: 十時", "jū ji", "10 o’clock.", "joo jee"],
        ["きょう", "Pimsleur shows: 今日", "kyō", "Today.", "kyoh"],
        ["あした", "Pimsleur shows: 明日", "ashita", "Tomorrow.", "ah-shtah"],
        ["よる", "Pimsleur shows: 夜. Later than ばん (ban): よる (yoru) is the night", "yoru", "Night.", "yoh-roo"],
        ["あしたのよる", "Pimsleur shows: 明日の夜. の (no) links the two: tomorrow’s night", "ashita no yoru", "Tomorrow night.", "ah-shtah noh yoh-roo"],
        ["じゃあ", "Pimsleur shows: じゃあ. Starts a decision or wraps up: じゃあ、しちじに (jā, shichi ji ni) = OK then, at seven", "jā", "Then / in that case / OK then.", "jah"],
        ["たのしみです", "Kanji: 楽しみです. What you say once a plan is set: あしたのよる？たのしみです (ashita no yoru? tanoshimi desu) = tomorrow night? I’m looking forward to it. Casual: たのしみ！ (tanoshimi!)", "tanoshimi desu", "I’m looking forward to it.", "tah-noh-shee-mee dess"],
        ["きょうは", "Pimsleur shows: 今日は. は is read wa: “as for today…”. Fun fact: こんにちは (konnichiwa) comes from the same idea, “as for today…”", "kyō wa", "As for today…", "kyoh wah"],
        ["おさけ", "Pimsleur shows: お酒. お (o) makes it polite. さけ (sake) means alcohol in general, and also Japanese sake. To be precise about rice wine: にほんしゅ (nihonshu, 日本酒)", "osake", "Alcohol / sake (polite).", "oh-sah-keh"],
        ["いくら", "Pimsleur shows: いくら. To ask a price: いくらですか (ikura desu ka) = how much is it?", "ikura", "How much?", "ee-koo-rah"],
        ["えん", "Pimsleur shows: 円. Written ¥ on price tags. Price + えん: にせんえん (ni sen en) = 2,000 yen", "en", "Yen.", "en"],
        ["にせん", "Pimsleur shows: 二千. せん (sen) = thousand", "ni sen", "2,000", "nee sen"],
        ["さんぜん", "Pimsleur shows: 三千. Sound change: after さん (san), せん becomes ぜん (zen)", "sanzen", "3,000", "sahn-zen"],
        ["よんせん", "Pimsleur shows: 四千. Here 4 is よん (yon), not よ (yo) as for the hour", "yon sen", "4,000", "yohn sen"],
        ["ごせん", "Pimsleur shows: 五千", "go sen", "5,000", "goh sen"],
        ["ろくせん", "Pimsleur shows: 六千", "roku sen", "6,000", "roh-koo sen"],
        ["ななせん", "Pimsleur shows: 七千. Here 7 is なな (nana), not しち (shichi) as for the hour", "nana sen", "7,000", "nah-nah sen"],
        ["せんえん", "Pimsleur shows: 千円. 1,000 is just せん (sen), no いち (ichi) in front. The ¥1,000 note is the one you’ll use most (konbini, ramen, train tickets)", "sen en", "1,000 yen.", "sen en"]
      ]
    },
    { number: 13, jp: "第13課",
      words: [
        ["はい、どうぞ。", "Pimsleur shows: はい、どうぞ. What you say when you hand something over (money, a card, a menu). どうぞ (dōzo) alone = please, go ahead", "hai, dōzo", "Here you are.", "hye, doh-zoh"],
        ["ください", "Pimsleur shows: 下さい. Goes after the thing: ビールをください (bīru o kudasai) = a beer, please. Close to おねがいします (onegai shimasu), which sounds a little softer", "kudasai", "Please give me…", "koo-dah-sye"],
        ["げんきん", "Pimsleur shows: 現金. Many small restaurants, temples and shops still take only cash", "genkin", "Cash.", "ghen-keen"],
        ["クレジットカード", "Katakana (from “credit card”). Often just カード (kādo)", "kurejitto kādo", "Credit card.", "koo-reh-jeet-toh kah-doh"],
        ["ドル", "Katakana (from “dollar”)", "doru", "Dollars.", "doh-roo"],
        ["ドルで", "で (de) = with, by means of: how you pay", "doru de", "In dollars.", "doh-roo deh"],
        ["えんで", "Pimsleur shows: 円で. Same で (de): げんきんで (genkin de) = in cash, カードで (kādo de) = by card", "en de", "In yen.", "en deh"],
        ["じゅうろく", "Pimsleur shows: 十六. 10 + 6", "jū roku", "16", "joo roh-koo"],
        ["やきとり、よんほん", "Pimsleur shows: 焼き鳥、四本. やきとり (yakitori) = grilled chicken skewers. 本 (hon) counts long thin things: skewers, bottles, pens. Sound changes: いっぽん (ippon) 1, さんぼん (sanbon) 3, ろっぽん (roppon) 6", "yakitori, yon hon", "Four yakitori (skewers).", "yah-kee-toh-ree, yohn hohn"]
      ],
      sentences: [
        ["もしもし、ケリーさん？たなかです。", "もしもし (moshi moshi) = hello, only on the phone. On the phone you give your name with です (desu)", "moshi moshi, Kerī san? Tanaka desu", "Hello? Kerry? It’s Tanaka.", "moh-shee moh-shee, keh-ree sahn? tah-nah-kah dess"],
        ["じゃあ、またあした。", "Pimsleur shows: じゃあ、また明日。 また (mata) = again. Without あした: じゃあ、また (jā, mata) = see you", "jā, mata ashita", "See you tomorrow, then.", "jah, mah-tah ah-shtah"]
      ],
      dialogues: [
        { title: "Speak Easy · dinner tomorrow at seven", note: "Pimsleur dialogue, lesson 13. A phone call to set up a dinner.", lines: [
          ["A", "もしもし、ケリーさん？たなかです。", "moshi moshi, Kerī san? Tanaka desu", "Hello? Kerry? It’s Tanaka."],
          ["B", "たなかさん、こんにちは。", "Tanaka san, konnichiwa", "Hello, Mr. / Ms. Tanaka."],
          ["A", "こんにちは。ケリーさん、あしたのよる、いっしょにばんごはんをたべませんか。", "konnichiwa. Kerī san, ashita no yoru issho ni bangohan o tabemasen ka?", "Hello. Kerry, would you like to have dinner together tomorrow night?"],
          ["B", "いいですね。どこで、なんじにたべますか。", "ii desu ne. doko de, nan ji ni tabemasu ka?", "Sounds good. Where, and at what time shall we eat?"],
          ["A", "ホテルのレストランで、しちじはどうですか。", "hoteru no resutoran de, shichi ji wa dō desu ka?", "At the hotel restaurant, how about seven o’clock?"],
          ["B", "ええ、だいじょうぶです。じゃあ、あしたのよるしちじに。たのしみです。", "ee, daijōbu desu. jā, ashita no yoru shichi ji ni. tanoshimi desu", "Yes, that’s fine. Then tomorrow night at seven. I’m looking forward to it."],
          ["A", "わたしもたのしみです。じゃあ、またあした。", "watashi mo tanoshimi desu. jā, mata ashita", "I’m looking forward to it too. See you tomorrow, then."]
        ]}
      ]
    },
    { number: 14, jp: "第14課",
      words: [
        ["きゅうせん", "Pimsleur shows: 九千. For thousands, 9 is きゅう (kyū), not く (ku) as for the hour: くじ (ku ji) = 9 o’clock", "kyū sen", "9,000", "kyoo sen"],
        ["じゅうはち", "Pimsleur shows: 十八. 10 + 8", "jū hachi", "18", "joo hah-chee"],
        ["じゅうごばん", "Pimsleur shows: 十五番. Number + ばん (ban) = number…", "jū go ban", "Number fifteen.", "joo goh bahn"],
        ["はっせん", "Pimsleur shows: 八千. Sound change: はち (hachi) + せん (sen) becomes はっせん (hassen). The small っ doubles the s", "hassen", "8,000", "hahs-sen"],
        ["じゅうきゅう", "Pimsleur shows: 十九. You may also hear じゅうく (jū ku)", "jū kyū", "19", "joo kyoo"],
        ["ばん", "Pimsleur shows: 番. A number in a series: seat, bus, train track, your turn in a queue. いちばん (ichiban) = number one, the best. Not the same ばん as 晩 (ban, evening) in こんばんは (konbanwa)", "ban", "Number (in a series).", "bahn"],
        ["あります", "For things, not people or animals. Also means “I have”: げんきんがあります (genkin ga arimasu) = I have cash", "arimasu", "There is / I have.", "ah-ree-mahss"],
        ["ありますか", "The question you’ll use most in shops and restaurants: ビールはありますか (bīru wa arimasu ka?) = do you have beer?", "arimasu ka?", "Is there…? / Do you have…?", "ah-ree-mahss kah?"],
        ["ありません", "What you’ll hear when they’re out of it: すみません、ありません (sumimasen, arimasen) = sorry, we don’t have any", "arimasen", "There isn’t / we don’t have.", "ah-ree-mah-sen"],
        ["たくさん", "たくさんあります (takusan arimasu) = there are lots. Also たくさんたべます (takusan tabemasu) = I eat a lot", "takusan", "Many / a lot (of).", "tah-koo-sahn"]
      ],
      sentences: [
        ["げんきんをもっていますか。", "Pimsleur shows: 現金を持っていますか。 もっています (motte imasu) = I have it (on me). げんきんがありますか (genkin ga arimasu ka?) asks nearly the same", "genkin o motte imasu ka?", "Do you have cash?", "ghen-keen oh moht-teh ee-mahss kah?"],
        ["じゃあ、あとごせんえんかしましょうか。", "あと (ato) = more, in addition. かします (kashimasu) = lend. 〜ましょうか (-mashō ka) = shall I…? A polite offer", "jā, ato go sen en kashimashō ka?", "Then shall I lend you another 5,000 yen?", "jah, ah-toh goh sen en kah-shee-mah-shoh kah?"]
      ],
      dialogues: [
        { title: "Speak Easy · shopping for local goods", note: "Pimsleur dialogue, lesson 14. ごとうちグッズ (gotōchi guzzu, ご当地グッズ) = goods you can only buy in that region: local snacks, keychains, mascot items. すみません (sumimasen) here means “that’s kind of you”, not “sorry”.", lines: [
          ["A", "メアリーさん、なにかかいますか。", "Mearī san, nanika kaimasu ka?", "Mary, are you going to buy something?"],
          ["B", "ごとうちグッズをかいます。", "gotōchi guzzu o kaimasu", "I’m going to buy some local goods."],
          ["A", "げんきんをもっていますか。", "genkin o motte imasu ka?", "Do you have cash?"],
          ["B", "ええ、ごせんえんもっています。", "ee, go sen en motte imasu", "Yes, I have 5,000 yen."],
          ["A", "じゃあ、あとごせんえんかしましょうか。", "jā, ato go sen en kashimashō ka?", "Then shall I lend you another 5,000 yen?"],
          ["B", "すみません、でもだいじょうぶです。クレジットカードをもっています。", "sumimasen, demo daijōbu desu. kurejitto kādo o motte imasu", "That’s kind of you, but I’m fine. I have a credit card."]
        ]}
      ]
    },
    { number: 15, jp: "第15課",
      words: [
        ["わたしに", "Pimsleur shows: 私に. に (ni) after a person = to, for", "watashi ni", "For me.", "wah-tah-shee nee"],
        ["アレルギー", "Katakana (from German “Allergie”), so the g is hard, as in “get”. Restaurants may ask: アレルギーはありますか (arerugī wa arimasu ka?) = do you have any allergies?", "arerugī", "Allergy.", "ah-reh-roo-ghee"],
        ["かえます", "Pimsleur shows: 買えます. One sound away from かいます (kaimasu) = I buy", "kaemasu", "I can buy.", "kah-eh-mahss"],
        ["たべられません", "Pimsleur shows: 食べられません. Can’t, not won’t: たべません (tabemasen) = I don’t eat", "taberaremasen", "I can’t eat.", "tah-beh-rah-reh-mah-sen"],
        ["かえません", "Pimsleur shows: 買えません. The opposite of かえます (kaemasu)", "kaemasen", "I can’t buy.", "kah-eh-mah-sen"],
        ["アレルギーで", "で (de) here gives the reason: because of", "arerugī de", "Because of an allergy.", "ah-reh-roo-ghee deh"],
        ["ぜんぜん", "Pimsleur shows: 全然. Goes with a negative verb: ぜんぜんわかりません (zenzen wakarimasen) = I don’t understand at all", "zenzen", "(Not) at all.", "zen-zen"],
        ["あります", "Same word as in lesson 14. Japanese makes no difference between “there is” and “there are”", "arimasu", "There are.", "ah-ree-mahss"],
        ["すし", "Pimsleur shows: 寿司. Often おすし (osushi), more polite", "sushi", "Sushi.", "soo-shee"],
        ["じゅうなな", "Pimsleur shows: 十七. 10 + 7. You may also hear じゅうしち (jū shichi)", "jū nana", "17", "joo nah-nah"],
        ["たべられます", "Pimsleur shows: 食べられます. Add か (ka) to ask: たべられますか (taberaremasu ka?) = can you eat it?", "taberaremasu", "I can eat.", "tah-beh-rah-reh-mahss"]
      ],
      sentences: [
        ["アレルギーでたべられません。", "Built from this lesson’s words, not a Pimsleur card. Point at the dish or name the food first", "arerugī de taberaremasen", "I can’t eat it because of an allergy.", "ah-reh-roo-ghee deh tah-beh-rah-reh-mah-sen"],
        ["すしはぜんぜんたべられません。", "Built from this lesson’s words, not a Pimsleur card. Swap すし (sushi) for any food", "sushi wa zenzen taberaremasen", "I can’t eat sushi at all.", "soo-shee wah zen-zen tah-beh-rah-reh-mah-sen"],
        ["ここでかえますか。", "Built from this lesson’s words, not a Pimsleur card. For tickets, stamps, a transit card…", "koko de kaemasu ka?", "Can I buy it here?", "koh-koh deh kah-eh-mahss kah?"]
      ]
    }
  ]
};
