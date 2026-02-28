import type { SyntaxQuestion } from "@/types/syntax";

export const syntaxQuestions: SyntaxQuestion[] = [
  // ─── 5級 ───────────────────────────────────────────────
  {
    japanese: "私は学生です。",
    answer: "I am a student.",
    words: ["I", "am", "a", "student."],
    level: "5級",
    point: "be動詞 (am)",
    explanation:
      "【ポイント】be動詞 am / is / are\n" +
      "「私は〜です」は I am + 名詞/形容詞 で表します。\n" +
      "主語が I → am、he/she/it → is、you/we/they → are と変わります。",
  },
  {
    japanese: "彼女は犬を飼っています。",
    answer: "She has a dog.",
    words: ["She", "has", "a", "dog."],
    level: "5級",
    point: "一般動詞の現在形 (三単現)",
    explanation:
      "【ポイント】三人称単数現在形\n" +
      "主語が he / she / it のとき、一般動詞の語尾に -s / -es をつけます。\n" +
      "have は特殊で、三単現は has になります。",
  },
  {
    japanese: "彼らは公園で遊んでいます。",
    answer: "They are playing in the park.",
    words: ["They", "are", "playing", "in", "the", "park."],
    level: "5級",
    point: "現在進行形",
    explanation:
      "【ポイント】現在進行形 be動詞 + 動詞-ing\n" +
      "「今〜しているところです」は be動詞（am/is/are）+ 動詞の -ing 形 で表します。\n" +
      "They → are を使います。",
  },
  {
    japanese: "これは私の本です。",
    answer: "This is my book.",
    words: ["This", "is", "my", "book."],
    level: "5級",
    point: "指示代名詞 this",
    explanation:
      "【ポイント】指示代名詞 this / that\n" +
      "This は「これ」、That は「あれ・それ」を表します。\n" +
      "my は「私の」を意味する所有格です。",
  },

  // ─── 4級 ───────────────────────────────────────────────
  {
    japanese: "私は昨日図書館に行きました。",
    answer: "I went to the library yesterday.",
    words: ["I", "went", "to", "the", "library", "yesterday."],
    level: "4級",
    point: "一般動詞の過去形",
    explanation:
      "【ポイント】一般動詞の過去形\n" +
      "go の過去形は went（不規則変化）です。\n" +
      "規則動詞は語尾に -ed をつけますが、不規則動詞は形が変わります。\n" +
      "「図書館へ」は to the library、「昨日」は yesterday で文末に置きます。",
  },
  {
    japanese: "彼は私より背が高いです。",
    answer: "He is taller than me.",
    words: ["He", "is", "taller", "than", "me."],
    level: "4級",
    point: "比較級",
    explanation:
      "【ポイント】比較級 形容詞 + -er than\n" +
      "2つのものを比べるとき、形容詞に -er をつけて than を続けます。\n" +
      "tall → taller。「私より」は than me または than I（フォーマル）です。",
  },
  {
    japanese: "私はテレビを見るのが好きです。",
    answer: "I like watching TV.",
    words: ["I", "like", "watching", "TV."],
    level: "4級",
    point: "動名詞 (動詞 + -ing)",
    explanation:
      "【ポイント】動名詞 動詞-ing\n" +
      "like / enjoy / finish などの後ろには動詞の -ing 形（動名詞）を使います。\n" +
      "like to watch でも正解ですが、like watching の方が自然な口語表現です。",
  },
  {
    japanese: "彼女は毎朝コーヒーを飲みます。",
    answer: "She drinks coffee every morning.",
    words: ["She", "drinks", "coffee", "every", "morning."],
    level: "4級",
    point: "頻度を表す副詞句",
    explanation:
      "【ポイント】頻度表現\n" +
      "every morning（毎朝）、every day（毎日）などの副詞句は文末に置くのが基本です。\n" +
      "She が主語のため、drink → drinks（三単現の -s）になります。",
  },

  // ─── 3級 ───────────────────────────────────────────────
  {
    japanese: "私は東京に行ったことがあります。",
    answer: "I have been to Tokyo.",
    words: ["I", "have", "been", "to", "Tokyo."],
    level: "3級",
    point: "現在完了形（経験）",
    explanation:
      "【ポイント】現在完了形 have + 過去分詞\n" +
      "「〜したことがある」という経験は have/has + 過去分詞 で表します。\n" +
      "be の過去分詞は been です。\n" +
      "go to ではなく have been to で「〜に行ったことがある」という経験を表します（have gone to は「行ってしまった＝今ここにいない」意味になります）。",
  },
  {
    japanese: "彼は英語を話すことができます。",
    answer: "He can speak English.",
    words: ["He", "can", "speak", "English."],
    level: "3級",
    point: "助動詞 can",
    explanation:
      "【ポイント】助動詞 can\n" +
      "「〜することができる」は助動詞 can + 動詞の原形 で表します。\n" +
      "助動詞の後ろは必ず動詞の原形（speaks ではなく speak）になります。",
  },
  {
    japanese: "私は部屋を掃除しなければなりません。",
    answer: "I have to clean my room.",
    words: ["I", "have", "to", "clean", "my", "room."],
    level: "3級",
    point: "have to（義務）",
    explanation:
      "【ポイント】have to + 動詞原形\n" +
      "「〜しなければならない」は have to + 動詞の原形 で表します。\n" +
      "must と同じ意味ですが、have to はより日常的な表現です。\n" +
      "否定形の「〜しなくてよい」は don't have to（must not は「してはいけない」で意味が違います）。",
  },
  {
    japanese: "彼女は昨日から具合が悪いです。",
    answer: "She has been sick since yesterday.",
    words: ["She", "has", "been", "sick", "since", "yesterday."],
    level: "3級",
    point: "現在完了形（継続） + since",
    explanation:
      "【ポイント】現在完了形の継続用法\n" +
      "「昨日から（ずっと）具合が悪い」は現在完了形 has been で表します。\n" +
      "since + 過去の時点（「〜から」）、for + 期間（「〜の間」）の使い分けが重要です。",
  },

  // ─── 準2級 ─────────────────────────────────────────────
  {
    japanese: "この本は多くの人に読まれています。",
    answer: "This book is read by many people.",
    words: ["This", "book", "is", "read", "by", "many", "people."],
    level: "準2級",
    point: "受動態（現在形）",
    explanation:
      "【ポイント】受動態 be動詞 + 過去分詞\n" +
      "「〜される」という受け身の表現は be動詞 + 動詞の過去分詞 で表します。\n" +
      "「〜によって」は by + 動作主 で表します。\n" +
      "read の過去分詞は read（形は同じですが発音は /rɛd/）です。",
  },
  {
    japanese: "彼女は医者になるために一生懸命勉強しています。",
    answer: "She is studying hard to become a doctor.",
    words: ["She", "is", "studying", "hard", "to", "become", "a", "doctor."],
    level: "準2級",
    point: "不定詞の副詞的用法（目的）",
    explanation:
      "【ポイント】to + 動詞原形（目的）\n" +
      "「〜するために」という目的を表すには to + 動詞の原形 を使います。\n" +
      "in order to と同じ意味で、より簡潔な表現です。\n" +
      "hard は「一生懸命に」という副詞（hardly は「ほとんど〜ない」で意味が異なります）。",
  },
  {
    japanese: "その問題は先週解決されました。",
    answer: "The problem was solved last week.",
    words: ["The", "problem", "was", "solved", "last", "week."],
    level: "準2級",
    point: "受動態（過去形）",
    explanation:
      "【ポイント】受動態の過去形 was/were + 過去分詞\n" +
      "過去の受け身は was/were + 動詞の過去分詞 で表します。\n" +
      "主語が単数（The problem）なので was を使います。\n" +
      "solve（解決する）の過去分詞は solved です。",
  },
  {
    japanese: "彼が話しかけていた女性は私の先生です。",
    answer: "The woman he was talking to is my teacher.",
    words: ["The", "woman", "he", "was", "talking", "to", "is", "my", "teacher."],
    level: "準2級",
    point: "接触節（関係代名詞の省略）",
    explanation:
      "【ポイント】接触節（関係代名詞の省略）\n" +
      "目的格の関係代名詞（whom/that）は省略できます。\n" +
      "The woman [that] he was talking to → The woman he was talking to\n" +
      "talk to で「〜に話しかける」という意味の句動詞です。to を忘れないように注意しましょう。",
  },

  // ─── 2級 ───────────────────────────────────────────────
  {
    japanese: "彼は何年も英語を勉強し続けています。",
    answer: "He has been studying English for years.",
    words: ["He", "has", "been", "studying", "English", "for", "years."],
    level: "2級",
    point: "現在完了進行形",
    explanation:
      "【ポイント】現在完了進行形 have/has + been + 動詞-ing\n" +
      "「ずっと〜し続けている」という動作の継続は現在完了進行形で表します。\n" +
      "現在完了形（has studied）が状態の継続に使われるのに対し、\n" +
      "現在完了進行形（has been studying）は動作が今も続いていることを強調します。\n" +
      "for years は「何年もの間」を表します。",
  },
  {
    japanese: "天気が良ければ、外で昼食を食べましょう。",
    answer: "If the weather is nice, let's have lunch outside.",
    words: ["If", "the", "weather", "is", "nice,", "let's", "have", "lunch", "outside."],
    level: "2級",
    point: "条件節（仮定法現在）",
    explanation:
      "【ポイント】if 節（現実的な仮定）\n" +
      "現実的な可能性を表す条件文では if 節の中でも現在形を使います（未来形 will は使いません）。\n" +
      "let's は let us の短縮形で「〜しましょう」という提案を表します。\n" +
      "have lunch で「昼食を食べる」（eat lunch とも言えます）。",
  },
  {
    japanese: "彼女が来るまでここで待っていてください。",
    answer: "Please wait here until she comes.",
    words: ["Please", "wait", "here", "until", "she", "comes."],
    level: "2級",
    point: "時の接続詞 until",
    explanation:
      "【ポイント】時の接続詞 until / till\n" +
      "until（〜まで）は動作や状態が継続する終点を表します。\n" +
      "if 節と同様、時の接続詞節の中では現在形で未来を表します（× until she will come）。\n" +
      "Please + 動詞原形 は丁寧な命令文です。",
  },
  {
    japanese: "彼女は彼が何を言おうとしているのか理解できませんでした。",
    answer: "She couldn't understand what he was trying to say.",
    words: ["She", "couldn't", "understand", "what", "he", "was", "trying", "to", "say."],
    level: "2級",
    point: "間接疑問文",
    explanation:
      "【ポイント】間接疑問文 疑問詞 + 主語 + 動詞\n" +
      "疑問詞が文の中に組み込まれる間接疑問文では、語順が平叙文と同じ（主語 + 動詞）になります。\n" +
      "× what was he trying to say → ○ what he was trying to say\n" +
      "try to + 動詞原形 は「〜しようとする」を表します。",
  },

  // ─── 準1級 ─────────────────────────────────────────────
  {
    japanese: "彼が真実を話していなかったのは明らかです。",
    answer: "It is clear that he was not telling the truth.",
    words: ["It", "is", "clear", "that", "he", "was", "not", "telling", "the", "truth."],
    level: "準1級",
    point: "形式主語 It",
    explanation:
      "【ポイント】形式主語 It ... that 節\n" +
      "長い主語（that 節など）を文末に置き、文頭に形式的な it を置く構文です。\n" +
      "It is + 形容詞 + that + 主語 + 動詞 の形をとります。\n" +
      "tell the truth で「真実を話す」という慣用表現です。",
  },
  {
    japanese: "努力なしに成功することはできません。",
    answer: "You cannot succeed without making an effort.",
    words: ["You", "cannot", "succeed", "without", "making", "an", "effort."],
    level: "準1級",
    point: "前置詞 without + 動名詞",
    explanation:
      "【ポイント】without + 動名詞\n" +
      "without は前置詞なので、後ろに動詞を続けるときは動名詞（動詞 -ing 形）を使います。\n" +
      "× without to make → ○ without making\n" +
      "make an effort / make efforts で「努力する」という意味の慣用表現です。",
  },
  {
    japanese: "彼女のスピーチを聞いた瞬間、私は感動しました。",
    answer: "The moment I heard her speech, I was moved.",
    words: ["The", "moment", "I", "heard", "her", "speech,", "I", "was", "moved."],
    level: "準1級",
    point: "接続詞的な名詞句 the moment",
    explanation:
      "【ポイント】接続詞的な名詞句\n" +
      "the moment（〜した瞬間）、the instant、the minute なども as soon as と同じように接続詞として使えます。\n" +
      "be moved で「感動する」（受動態で感情を表す表現）。\n" +
      "moving は「感動させる」、moved は「感動している（状態）」と使い分けます。",
  },
  {
    japanese: "彼の成功した主な理由は彼の粘り強さにあります。",
    answer: "The main reason he succeeded is his perseverance.",
    words: ["The", "main", "reason", "he", "succeeded", "is", "his", "perseverance."],
    level: "準1級",
    point: "同格・接触節",
    explanation:
      "【ポイント】reason + 接触節\n" +
      "reason の後に that（省略可）を使って節を続けることができます（接触節）。\n" +
      "× the reason why he succeeded is ... という形も正しいですが、\n" +
      "× the reason because は誤りです（reason と because は意味が重複するため）。\n" +
      "perseverance は「粘り強さ・忍耐力」を表す名詞です。",
  },

  // ─── 1級 ───────────────────────────────────────────────
  {
    japanese: "どれほど困難な状況であっても、諦めてはなりません。",
    answer: "However difficult the situation may be, you must not give up.",
    words: ["However", "difficult", "the", "situation", "may", "be,", "you", "must", "not", "give", "up."],
    level: "1級",
    point: "譲歩の副詞節 however",
    explanation:
      "【ポイント】however + 形容詞/副詞 + 主語 + 動詞\n" +
      "「どれほど〜であっても」は however + 形容詞 + 主語 + may be の語順になります。\n" +
      "no matter how difficult it may be とほぼ同じ意味です。\n" +
      "must not は「してはならない」という強い禁止を表します（don't have to は「しなくてよい」）。",
  },
  {
    japanese: "その問題は予想よりもはるかに複雑であることが判明した。",
    answer: "The problem turned out to be far more complex than expected.",
    words: ["The", "problem", "turned", "out", "to", "be", "far", "more", "complex", "than", "expected."],
    level: "1級",
    point: "句動詞 turn out + 強調比較級 far",
    explanation:
      "【ポイント】turn out to be / 強調の far\n" +
      "turn out to be は「〜であることが判明する・〜とわかる」という句動詞です。\n" +
      "比較級を強調する副詞には far, much, a lot, even, still などがあります（× very は使いません）。\n" +
      "than expected は than it was expected の省略形です（分詞構文的用法）。",
  },
  {
    japanese: "その計画の成否は資金調達にかかっています。",
    answer: "The success or failure of the plan depends on raising funds.",
    words: ["The", "success", "or", "failure", "of", "the", "plan", "depends", "on", "raising", "funds."],
    level: "1級",
    point: "depend on + 動名詞",
    explanation:
      "【ポイント】depend on + 名詞/動名詞\n" +
      "depend on は「〜にかかっている・〜次第である」を表す句動詞です。\n" +
      "前置詞 on の後は動名詞（raising）を使います。\n" +
      "success or failure（成否）のように A or B の形で対概念を並べる表現は書き言葉でよく使われます。",
  },
  {
    japanese: "彼らがその案に反対したことが、プロジェクトの遅延を招きました。",
    answer: "Their opposition to the plan resulted in a delay of the project.",
    words: ["Their", "opposition", "to", "the", "plan", "resulted", "in", "a", "delay", "of", "the", "project."],
    level: "1級",
    point: "名詞構文 + result in",
    explanation:
      "【ポイント】名詞構文と result in\n" +
      "動詞句（they opposed the plan）を名詞句（their opposition to the plan）に変換することを名詞構文と言います。\n" +
      "result in は「〜という結果をもたらす」、result from は「〜が原因で生じる」と方向が逆になります。\n" +
      "cause A / lead to A / bring about A なども同様の意味で使えます。",
  },
];
