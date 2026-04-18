export const locales = ["en", "zh", "ja"] as const;

export type Locale = (typeof locales)[number];
export type SectionKey = "oi" | "developper" | "language";

type ExperienceSection = {
  label: string;
  title: string;
  timeline: string[];
};

type TranslationResource = {
  common: {
    appTitle: string;
    homeLinkAriaLabel: string;
    languageLabel: string;
    languageNames: Record<Locale, string>;
    moreLabel: string;
    themeLightLabel: string;
    themeDarkLabel: string;
    githubLabel: string;
  };
  home: {
    title: string;
    description: string;
    tablistAriaLabel: string;
    totalItemsLabel: string;
    sections: Record<SectionKey, ExperienceSection>;
  };
};

const timelineDataByLocale: Record<Locale, Record<SectionKey, string[]>> = {
  en: {
    oi: [
      "2020/9 Started learning Informatics Olympiad for NOIP(National Olympiad in Informatics in Provinces)",
      "2021/5 Won the 2nd place in Anshun Informatics Competition",
      "2021/8/21 Registered on Luogu",
      "2021/11/20 NOIP2021 Provincial Second Prize(The highest prize I got during my high school)",
      "2022/2/7 Solved 100 problems!",
      "2022/5 Won the1st place in Anshun Informatics Competition",
      "2022/6/1 Solved first blue problem! P1972 [SDOI2009] HH's Necklace",
      "2022/8/2 Solved 200 problems!",
      "2022/11 Ended high school OI journey with NOIP2022 WA0 (forgot to initialize array)",
      "2023/7 Admitted to SCUT, preparing for ACM competitions",
      "2023/10/11 Solved 300 problems! The 300th problem :",
      "2024/4/6 Participated in GDUT ACM contest, solved only one problem",
      "2024/4/7 Solved first purple problem! (CDQ divide and conquer ,an amazing algorithm)",
      "2024/4/13 Blue Bridge Cup Guangdong Provincial First Prize",
      "2024/4/14 School team contest, solved two problems, ranked 31/50",
      "2024/4/15~5/31 Slacking off",
      "2024/6/2 Blue Bridge Cup National Excellent Award",
      "2024/6/4 Unlocked Java language",
      "2024/6/4 Solved 400 problems!",
      "2024/6/5~8/5 Slacking off again",
      "2024/9/8 CCPC Online, solved 3 problems, last place in school",
      "2024/9/21 ICPC Online Prelim, solved 5 problems, still not ideal ranking",
      "2024/11/3, 11/10 School freshman contest, mediocre performance",
      "2025/1/11~1/18 Winter training",
      "2025/3/20 Time to work hard for ACM contests !",
      "2025/7/14~8/19 Nowcoder Summer training ,in school",
      "2025/7/24~8/2 Attended 'Code Sourse' Summer Camp in Guiyang ,met the one of the goats in algorithm competetion--Jiangly ,Du Yuhao and Shi Hanyuan.Their remarkable talent really impressed me",
      "2025/9/7 ICPC Online Contest ,solved 3 problems",
      "2025/9/14 ICPC Online Contest II ,solved 1 problem",
      "2025/9/20 CCPC Online Contest ,solved 3 problems.Finally ,I failed to get a good rank to participate in the next competitions.My Algorithm Competition career comes to an end.",
    ],
    developper: [
      "2023/9 I entered SCUT, major in software engineering.",
      "2024/3~2024/5 I developped a game called 'My Sense of Color is Amazing' in C++,EasyX. That was before AI became widespread thus I coded all by myself. Repository :",
      "2024/10 Started to study HTML,CSS and JavaScript",
      "2024/12/1 Depolyed my first website on Github Pages ,it's a simple static website in pure HTML,CSS and JavaScript.",
      "2025/1/1 Started to study TypeScript,Bootstrap,TailwindCSS,HTTP,Ajax and used them to refine my website",
      "2025/3 Started to study React.js (Next.js) full-stack framework.",
      "2025/4/14 Reconstructed my first website using React.js (Next.js).",
      "2025/5~2025/6 Software Development Training. I participated in the development of a Mail System as a front-end developer.This project uses Next.js,TypeScript for its front-end and Springboot,MySQL for its back-end. I really learned a lot about group collaboration and solving problems. Repository :",
      "2025/7~now Started to study back-end development with Next.js,Prisma,PostgreSQL,Redis.",
    ],
    language: [
      "2013/9 My third grade in primary school, started to learn English.But during the first two years ,my English was a disaster.I often fail English words dictation.",
      "2015 The first semester of my fifth grade.School English word dictation contest, I and my 3 teammates got the 1st place.It was a team competition,Each team has 6 members.When there were only 2 teams left,my team had 4 members but another team had 6 menbers.However ,their team members were eliminated one after another, but our team held on until the end.",
      "2016 The second semester of fifth grade.Endlish Stort Telling Contest.I recited a story about the Three Pigs.It was a big challenge for me to recite a story containing past tense expressions that I had never seen before.Finally, I got the third prize.",
      "2016 The first semester of sixth grade.English Sons Singing Contest.I sang 'Lemon Tree' and got the second prize.",
      "2019 English Song Singing Contest ,again.And I sang 'Lemon Tree' again.This time ,I won the first prize",
      "2020 Studied a little Japanese.Recited kana orders and some basic words.",
      "Neither my English nor my Japanese were significantly improved during 2020 to 2023/10",
      "2023/10 Started to study Japanese systematically.",
      "2024/7 Finished JLPT N3 with a score of 104.Head for JLPT N1.",
      "2024/12 Failed JLPT N1 with a score of 54.Damn so hard ,I couldn't recognize most of the words.And I only got 9 points in the listening test.",
      "2025/7->now Finished JLPT N2 with a score of 106.Now head for JLPT N1.",
    ],
  },
  zh: {
    oi: [
      "2020/9 开始学习信息学奥赛，备战 NOIP（全国青少年信息学奥林匹克联赛省赛）",
      "2021/5 获得安顺市信息学竞赛第 2 名",
      "2021/8/21 注册洛谷",
      "2021/11/20 获得 NOIP2021 省二等奖（高中阶段拿到的最高奖项）",
      "2022/2/7 刷题达到 100 题！",
      "2022/5 获得安顺市信息学竞赛第 1 名",
      "2022/6/1 做出第一道蓝题！P1972 [SDOI2009] HH's Necklace",
      "2022/8/2 刷题达到 200 题！",
      "2022/11 以 NOIP2022 WA0 结束高中 OI 之旅（忘记初始化数组）",
      "2023/7 被华南理工大学录取，开始准备 ACM 竞赛",
      "2023/10/11 刷题达到 300 题！第 300 题：",
      "2024/4/6 参加 GDUT ACM 比赛，只做出 1 题",
      "2024/4/7 做出第一道紫题！（CDQ 分治，一个很惊艳的算法）",
      "2024/4/13 蓝桥杯广东省一等奖",
      "2024/4/14 校队赛做出 2 题，排名 31/50",
      "2024/4/15~5/31 摆烂",
      "2024/6/2 蓝桥杯国赛优秀奖",
      "2024/6/4 解锁 Java 语言",
      "2024/6/4 刷题达到 400 题！",
      "2024/6/5~8/5 再次摆烂",
      "2024/9/8 CCPC 网络赛做出 3 题，校内倒数第一",
      "2024/9/21 ICPC 网络预赛做出 5 题，排名仍不理想",
      "2024/11/3、11/10 校新生赛，发挥一般",
      "2025/1/11~1/18 冬训",
      "2025/3/20 该为 ACM 竞赛认真努力了！",
      "2025/7/14~8/19 校内牛客暑期训练",
      "2025/7/24~8/2 在贵阳参加 “Code Sourse” 夏令营，见到了算法竞赛圈的顶尖选手之一：Jiangly、Du Yuhao 和 Shi Hanyuan。他们的天赋令人震撼",
      "2025/9/7 ICPC 网络赛，做出 3 题",
      "2025/9/14 ICPC 网络赛 II，做出 1 题",
      "2025/9/20 CCPC 网络赛，做出 3 题。最终没能取得进入下一阶段比赛的名次，我的算法竞赛生涯到此结束。",
    ],
    developper: [
      "2023/9 我进入华南理工大学，软件工程专业。",
      "2024/3~2024/5 我用 C++、EasyX 开发了《My Sense of Color is Amazing》小游戏。那时 AI 还未普及，所以几乎全靠自己写。仓库：",
      "2024/10 开始学习 HTML、CSS 和 JavaScript",
      "2024/12/1 在 GitHub Pages 部署了我的第一个网站，是纯 HTML、CSS 和 JavaScript 的静态站点。",
      "2025/1/1 开始学习 TypeScript、Bootstrap、TailwindCSS、HTTP、Ajax，并用于优化我的网站",
      "2025/3 开始学习 React.js（Next.js）全栈框架。",
      "2025/4/14 使用 React.js（Next.js）重构我的第一个网站。",
      "2025/5~2025/6 软件开发实训。我在一个邮件系统项目中担任前端开发。该项目前端使用 Next.js、TypeScript，后端使用 Springboot、MySQL。我在协作与问题解决方面收获很大。仓库：",
      "2025/7~now 开始学习基于 Next.js、Prisma、PostgreSQL、Redis 的后端开发。",
    ],
    language: [
      "2013/9 小学三年级开始学英语。但前两年英语很糟，经常单词听写不及格。",
      "2015 五年级上学期，学校英语单词听写比赛中，我和另外 3 名队友获得第 1 名。这是团队赛，每队 6 人。决赛只剩两队时，我们队只剩 4 人，对面还有 6 人，但他们队员逐个被淘汰，我们坚持到了最后。",
      "2016 五年级下学期，英语故事比赛。我背诵了《三只小猪》。要背含有过去时的故事对当时的我很有挑战，最终拿到三等奖。",
      "2016 六年级上学期，英语歌曲比赛。我唱《Lemon Tree》，获得二等奖。",
      "2019 英语歌曲比赛，再次演唱《Lemon Tree》，这次拿到一等奖。",
      "2020 学过一点日语，背了假名顺序和一些基础词汇。",
      "2020 到 2023/10 期间，我的英语和日语都没有明显提升。",
      "2023/10 开始系统学习日语。",
      "2024/7 通过 JLPT N3，成绩 104，向 N1 冲刺。",
      "2024/12 JLPT N1 失败，成绩 54。太难了，大部分词都不认识，听力只拿了 9 分。",
      "2025/7->now 通过 JLPT N2，成绩 106，继续冲击 N1。",
    ],
  },
  ja: {
    oi: [
      "2020/9 NOIP（全国青少年情報学オリンピック省予選）に向けて情報学オリンピックの学習を開始",
      "2021/5 安順市情報学コンテストで 2 位を獲得",
      "2021/8/21 Luogu に登録",
      "2021/11/20 NOIP2021 省 2 等賞（高校時代で最高の受賞）",
      "2022/2/7 解いた問題が 100 問に到達！",
      "2022/5 安順市情報学コンテストで 1 位を獲得",
      "2022/6/1 初めての青難易度問題を解いた！P1972 [SDOI2009] HH's Necklace",
      "2022/8/2 解いた問題が 200 問に到達！",
      "2022/11 NOIP2022 WA0 で高校 OI の旅を終了（配列初期化忘れ）",
      "2023/7 SCUT に合格し、ACM 競技の準備を開始",
      "2023/10/11 解いた問題が 300 問に到達！300 問目：",
      "2024/4/6 GDUT ACM コンテストに参加、1 問のみ AC",
      "2024/4/7 初めての紫難易度問題を解いた！（CDQ 分治、すごいアルゴリズム）",
      "2024/4/13 ブルーブリッジカップ広東省 1 等賞",
      "2024/4/14 校内チーム戦で 2 問 AC、31/50 位",
      "2024/4/15~5/31 サボり期間",
      "2024/6/2 ブルーブリッジカップ全国優秀賞",
      "2024/6/4 Java 言語を解禁",
      "2024/6/4 解いた問題が 400 問に到達！",
      "2024/6/5~8/5 またサボり",
      "2024/9/8 CCPC オンラインで 3 問 AC、校内最下位",
      "2024/9/21 ICPC オンライン予選で 5 問 AC、順位は依然として理想的でない",
      "2024/11/3、11/10 学内新入生コンテスト、結果は平凡",
      "2025/1/11~1/18 冬季トレーニング",
      "2025/3/20 ACM 競技に向けて本気で頑張る時期！",
      "2025/7/14~8/19 学内の Nowcoder 夏季トレーニング",
      "2025/7/24~8/2 貴陽で『Code Sourse』サマーキャンプに参加し、競技アルゴ界のトップの一人である Jiangly、Du Yuhao、Shi Hanyuan に会った。圧倒的な才能に強く衝撃を受けた",
      "2025/9/7 ICPC オンラインコンテスト、3 問 AC",
      "2025/9/14 ICPC オンラインコンテスト II、1 問 AC",
      "2025/9/20 CCPC オンラインコンテスト、3 問 AC。結局、次の大会に進むための順位を取れず、私の競技プログラミング人生はここで終わった。",
    ],
    developper: [
      "2023/9 SCUT に入学、専攻はソフトウェア工学。",
      "2024/3~2024/5 C++ と EasyX で『My Sense of Color is Amazing』というゲームを開発。当時は AI がまだ普及しておらず、ほぼ一人で実装した。リポジトリ：",
      "2024/10 HTML、CSS、JavaScript の学習開始",
      "2024/12/1 初めての Web サイトを GitHub Pages にデプロイ。純粋な HTML/CSS/JavaScript の静的サイト。",
      "2025/1/1 TypeScript、Bootstrap、TailwindCSS、HTTP、Ajax を学び、サイト改善に活用",
      "2025/3 React.js（Next.js）フルスタックフレームワークの学習開始。",
      "2025/4/14 React.js（Next.js）で最初のサイトを再構築。",
      "2025/5~2025/6 ソフトウェア開発実習。メールシステム開発でフロントエンド担当。フロントは Next.js/TypeScript、バックエンドは Springboot/MySQL。チーム開発と問題解決を多く学んだ。リポジトリ：",
      "2025/7~now Next.js、Prisma、PostgreSQL、Redis を使ったバックエンド開発の学習開始。",
    ],
    language: [
      "2013/9 小学 3 年で英語学習を開始。ただ最初の 2 年間は壊滅的で、英単語の書き取りでよく失点した。",
      "2015 小学 5 年上学期、学校の英単語書き取り大会で私と 3 人のチームメイトが優勝。6 人 1 チームの団体戦で、最後 2 チームになった時、私たちは 4 人、相手は 6 人だったが、相手が次々脱落し、私たちは最後まで残った。",
      "2016 小学 5 年下学期、英語ストーリーテリング大会。『三匹の子豚』を暗唱。過去形を含む長文暗唱は当時の私には大きな挑戦で、最終的に 3 等賞。",
      "2016 小学 6 年上学期、英語歌唱コンテストで『Lemon Tree』を歌い 2 等賞。",
      "2019 英語歌唱コンテストで再び『Lemon Tree』を歌い、今回は 1 等賞。",
      "2020 少しだけ日本語を学び、かな配列と基本単語を暗記。",
      "2020〜2023/10 の間、英語も日本語も大きな伸びはなかった。",
      "2023/10 日本語を体系的に学び始めた。",
      "2024/7 JLPT N3 合格（104 点）。次は N1 を目指す。",
      "2024/12 JLPT N1 不合格（54 点）。難しすぎて語彙の大半が分からず、リスニングは 9 点だけだった。",
      "2025/7->now JLPT N2 合格（106 点）。次は N1 へ。",
    ],
  },
};

const sectionTextByLocale: Record<
  Locale,
  Record<SectionKey, { label: string; title: string }>
> = {
  en: {
    oi: {
      label: "OI-ACM",
      title: "My OI-ACM Career (2020/9-2025/9)",
    },
    developper: {
      label: "Developper",
      title: "My Growth As A Developper (2023/9~now)",
    },
    language: {
      label: "Language",
      title: "Fun facts Abouts my Foreign Languages Learning (2013/9~now)",
    },
  },
  zh: {
    oi: {
      label: "OI-ACM",
      title: "我的 OI-ACM 生涯（2020/9-2025/9）",
    },
    developper: {
      label: "开发者",
      title: "我的开发者成长（2023/9~至今）",
    },
    language: {
      label: "语言",
      title: "我的外语学习趣事（2013/9~至今）",
    },
  },
  ja: {
    oi: {
      label: "OI-ACM",
      title: "私の OI-ACM キャリア（2020/9-2025/9）",
    },
    developper: {
      label: "開発者",
      title: "開発者としての成長（2023/9~現在）",
    },
    language: {
      label: "言語",
      title: "語学学習の記録（2013/9~現在）",
    },
  },
};

const buildSections = (locale: Locale): Record<SectionKey, ExperienceSection> => {
  const sectionText = sectionTextByLocale[locale];
  const timelineData = timelineDataByLocale[locale];

  return {
    oi: {
      ...sectionText.oi,
      timeline: timelineData.oi,
    },
    developper: {
      ...sectionText.developper,
      timeline: timelineData.developper,
    },
    language: {
      ...sectionText.language,
      timeline: timelineData.language,
    },
  };
};

export const defaultLocale: Locale = "en";

export const resources: Record<Locale, TranslationResource> = {
  en: {
    common: {
      appTitle: "My Portfolio",
      homeLinkAriaLabel: "Go to home page",
      languageLabel: "Language",
      languageNames: {
        en: "English",
        zh: "中文",
        ja: "日本語",
      },
      moreLabel: "More",
      themeLightLabel: "Light",
      themeDarkLabel: "Dark",
      githubLabel: "GitHub Profile",
    },
    home: {
      title: "My Professional Journey",
      description:
        "Switch tabs to browse my OI-ACM path, development growth, and language learning experiences.",
      tablistAriaLabel: "Experience categories",
      totalItemsLabel: "items",
      sections: buildSections("en"),
    },
  },
  zh: {
    common: {
      appTitle: "我的作品集",
      homeLinkAriaLabel: "返回首页",
      languageLabel: "语言",
      languageNames: {
        en: "English",
        zh: "中文",
        ja: "日本語",
      },
      moreLabel: "更多",
      themeLightLabel: "浅色",
      themeDarkLabel: "深色",
      githubLabel: "GitHub 主页",
    },
    home: {
      title: "我的成长轨迹",
      description: "通过标签切换查看我的 OI-ACM、开发者成长和外语学习经历。",
      tablistAriaLabel: "经历分类",
      totalItemsLabel: "条记录",
      sections: buildSections("zh"),
    },
  },
  ja: {
    common: {
      appTitle: "マイポートフォリオ",
      homeLinkAriaLabel: "ホームへ移動",
      languageLabel: "言語",
      languageNames: {
        en: "English",
        zh: "中文",
        ja: "日本語",
      },
      moreLabel: "More",
      themeLightLabel: "ライト",
      themeDarkLabel: "ダーク",
      githubLabel: "GitHub プロフィール",
    },
    home: {
      title: "私の成長の軌跡",
      description:
        "タブで OI-ACM、開発者としての成長、語学学習の経験を切り替えて閲覧できます。",
      tablistAriaLabel: "経験カテゴリ",
      totalItemsLabel: "件",
      sections: buildSections("ja"),
    },
  },
};

