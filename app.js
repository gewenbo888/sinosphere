// Sinosphere · 中华文化圈
// Plain JS · template literals throughout for CJK safety

(function () {
  "use strict";

  const root = document.documentElement;
  const LANG_KEY = "sino-lang";
  const THEME_KEY = "sino-theme";

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.langSet === lang);
    });
    document.querySelectorAll("[data-en-placeholder]").forEach(el => {
      const v = el.getAttribute(`data-${lang}-placeholder`);
      if (v) el.placeholder = v;
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.addEventListener("click", () => applyLang(b.dataset.langSet));
  });
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.addEventListener("click", () => applyTheme(b.dataset.themeSet));
  });
  try {
    const sl = localStorage.getItem(LANG_KEY); if (sl) applyLang(sl);
    const st = localStorage.getItem(THEME_KEY); if (st) applyTheme(st);
  } catch (_) {}

  function renderCards(hostId, items) {
    const host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = items.map(c => `
      <div class="card ${c.cls || ""}">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }

  // ─── Module 02 · Philosophers ────────────────────────────────────
  const philosophers = [
    { glyph: "孔", nameEn: "Confucius", nameZh: "孔子", when: "551–479 BCE",
      descEn: `Founder of the tradition. Argues that virtue is taught through ritual practice, study of classical texts, and moral example — not legislated.`,
      descZh: `儒家奠基者。主张通过礼仪实践、经典学习与道德垂范——而非立法——以教化德行。` },
    { glyph: "孟", nameEn: "Mencius", nameZh: "孟子", when: "372–289 BCE",
      descEn: `Argues human nature is fundamentally good. Government legitimacy depends on ruler&apos;s benevolence; people may rightfully overthrow a tyrant.`,
      descZh: `主性善。政府合法性系于君之仁;民可推翻暴君。` },
    { glyph: "荀", nameEn: "Xunzi", nameZh: "荀子", when: "310–235 BCE",
      descEn: `Counters Mencius: human nature is naturally crooked; ritual and education are needed to straighten it. Influenced later Legalist statecraft.`,
      descZh: `驳孟子:人性本恶/欠正;须以礼乐教化使之正直。影响了后来的法家治术。` },
    { glyph: "朱", nameEn: "Zhu Xi", nameZh: "朱熹", when: "1130–1200 CE",
      descEn: `Re-systematizes Confucianism after a millennium of Buddhist and Daoist influence. His commentaries become the orthodox canon for the next 700 years of examinations.`,
      descZh: `经历千年佛道影响后,重新系统化儒家。其注解成为之后七百年科举的正统经典。` },
    { glyph: "王", nameEn: "Wang Yangming", nameZh: "王阳明", when: "1472–1529 CE",
      descEn: `Unites knowledge with action: moral knowing is itself moral acting. Influences Korean and especially Japanese reformers; later cited by Meiji intellectuals.`,
      descZh: `主"知行合一":道德之知即道德之行。影响朝鲜、尤其日本改革者;明治知识分子常援引之。` }
  ];
  function renderPhilosophers() {
    const host = document.getElementById("philosGrid");
    if (!host) return;
    host.innerHTML = philosophers.map(p => `
      <div class="philos">
        <div class="glyph">${p.glyph}</div>
        <div class="name"><span lang="en">${p.nameEn}</span><span lang="zh">${p.nameZh}</span></div>
        <div class="when">${p.when}</div>
        <div class="desc"><span lang="en">${p.descEn}</span><span lang="zh">${p.descZh}</span></div>
      </div>
    `).join("");
  }
  renderPhilosophers();

  // Five virtues / concepts
  const virtues = [
    {
      kicker: ["仁 · Rén", "仁 · Rén"],
      titleEn: "Benevolence",
      titleZh: "仁(惠济)",
      bodyEn: `The disposition to recognize the other person as fully human. The concept that does the most work in Confucian ethics — not because it is mystical, but because every other virtue presupposes it.`,
      bodyZh: `视他人为完整之人的心性。在儒家伦理中承担最多份额的概念——不因其神秘,而因每一其他德行皆以之为前提。`,
      cls: "seal"
    },
    {
      kicker: ["禮 · Lǐ", "禮 · Lǐ"],
      titleEn: "Ritual / appropriate form",
      titleZh: "礼(仪轨)",
      bodyEn: `Not empty ceremony — the patterned behaviour by which a society makes its values visible and teachable. Funerals, weddings, court etiquette, daily greetings: each carries social information.`,
      bodyZh: `非空洞礼节——而是一个社会通过它将价值观显化并可教的图式化行为。葬礼、婚礼、朝仪、日常问候皆承载社会信息。`,
      cls: "gold"
    },
    {
      kicker: ["孝 · Xiào", "孝 · Xiào"],
      titleEn: "Filial piety",
      titleZh: "孝(承续)",
      bodyEn: `Ethical duty toward parents and lineage. Frequently misread by outside observers as servility; understood internally as the basic test of moral seriousness — if you cannot honour those who shaped you, you cannot honour anyone.`,
      bodyZh: `对父母与宗祧的伦理责任。外人常误读为屈从;在内部视为道德严肃性的基本检验——若不能感念造就你之人,则无法感念任何人。`,
      cls: "jade"
    },
    {
      kicker: ["中庸 · Zhōngyōng", "中庸"],
      titleEn: "The mean",
      titleZh: "中庸"
,
      bodyEn: `The Aristotelian concept arrived independently here: virtue lies between extremes. Courage is between cowardice and recklessness; generosity between miserliness and prodigality. Most Confucian moral training is recalibration, not absolutism.`,
      bodyZh: `亚里士多德式概念在此独立出现:德行处于两极之间。勇在怯与莽之间;慷慨在吝与奢之间。儒家道德训练多为校准,而非绝对化。`,
      cls: "ash"
    },
    {
      kicker: ["格物 · Géwù", "格物"],
      titleEn: "Investigation of things",
      titleZh: "格物(穷理)",
      bodyEn: `The epistemological injunction to study the world directly. Late-imperial reformers and Meiji thinkers seized on this concept as a Confucian charter for empirical science. Whether it was originally meant that way is debated; its modern usage is real.`,
      bodyZh: `直接研习世界的知识训令。晚清改革派与明治思想家以此作为儒家学说中支持经验科学的纲领。其原意是否如此有争议;而其现代化用法真实存在。`,
      cls: "seal"
    }
  ];
  renderCards("virtueCards", virtues);

  // ─── Module 03 · Examination cards ───────────────────────────────
  const examCards = [
    {
      kicker: ["605–1905 CE", "605–1905 年"],
      titleEn: "1300 years of competitive testing",
      titleZh: "一千三百年的竞争性考试",
      bodyEn: `Founded under the Sui, refined under the Tang, expanded under the Song, codified under the Ming and Qing. A theoretically meritocratic ladder from village to imperial court — with prefectural, provincial, and metropolitan examinations gating each rung. Korea&apos;s gwageo (958–1894) and Vietnam&apos;s khoa cử (1075–1919) are direct adaptations.`,
      bodyZh: `创于隋,精于唐,广于宋,定于明清。理论上从乡里到殿廷的科举阶梯——县试、省试、会试、殿试逐级把守。朝鲜科举 (958–1894) 与越南科举 (1075–1919) 是直接的本地化移植。`,
      cls: "seal"
    },
    {
      kicker: ["Selection ratio", "录取率"],
      titleEn: "About 1 in 30,000 reached the highest tier",
      titleZh: "约三万选一者方达最高级",
      bodyEn: `In late-Ming and Qing, the metropolitan examination accepted around 200–300 candidates from a pool of ~5 million prefectural-level entrants empire-wide. The selectivity was stricter than any modern university; the prestige was correspondingly absolute.`,
      bodyZh: `明末与清,会试约从全国五百万县试士子中录取 200–300 人。其选拔率严于任何现代大学,声望亦相应绝对。`,
      cls: "gold"
    },
    {
      kicker: ["Curriculum", "考程"],
      titleEn: "Four Books, Five Classics, eight-legged essay",
      titleZh: "四书五经 · 八股文",
      bodyEn: `From the Ming onward, the canonical syllabus narrowed to nine texts in Zhu Xi&apos;s commentaries, examined in the highly formalized eight-legged essay (bagu wen). The narrowness produced both extraordinary cultural unity and, by the 19th century, a curriculum largely unable to incorporate the technical knowledge that nearby colonial powers were monopolizing.`,
      bodyZh: `自明以降,正统教程窄化为九部经典,以朱熹注本为准,以高度规范化的八股文应试。窄度既产出非凡的文化统一,也在十九世纪使其难以吸纳邻近殖民列强所垄断的技术知识。`,
      cls: "ash"
    },
    {
      kicker: ["Unintended consequences", "非意图后果"],
      titleEn: "What the system created besides officials",
      titleZh: "除官员之外它所造就的"
,
      bodyEn: `The keju produced not only civil servants but a continent-wide reading public, a professional teaching class, a manuscript and printing economy, a memorization culture transferable to other intellectual domains, and — by selecting on examination performance — a strong cultural reading of education as the legitimate pathway to status. All of these long outlived the system itself.`,
      bodyZh: `科举所造不仅是文官,还包括跨大陆的读书人群、职业教师阶层、抄写与印刷经济、可迁移至其他智识领域的记诵文化,并因以考试成绩选才,养成"教育为身份合法路径"的强烈文化解读。这些皆远比制度本身长寿。`,
      cls: "jade"
    }
  ];
  renderCards("examCards", examCards);

  // ─── Module 04 · Family cards ────────────────────────────────────
  const familyCards = [
    {
      kicker: ["Lineage", "宗族"],
      titleEn: "The lineage temple as small bank, school, court",
      titleZh: "祠堂作为小型银行、学塾、法庭",
      bodyEn: `A well-organized lineage held collective land (族田), funded examination candidates (族产助学), supported widows of members who died on the road, ran lineage schools, and adjudicated internal disputes before they reached the magistrate. The temple was not folklore — it was a unit of governance the state could rely on.`,
      bodyZh: `一个有组织的宗族持有族田,以族产助学,资助殁于他乡之族人遗孀,办族学,在纠纷上达县令之前先行裁断。祠堂并非民俗,而是国家可倚仗的治理单位。`,
      cls: "seal"
    },
    {
      kicker: ["Kinship arithmetic", "亲属计算"],
      titleEn: "Names that encode generation",
      titleZh: "包含辈分的命名"
,
      bodyEn: `Many Han Chinese given names encode the generation of the bearer through a shared character drawn from a lineage poem (字辈). A stranger could place you in a kin web within seconds of hearing your full name. This is not vestigial — it remains active in many overseas Chinese communities.`,
      bodyZh: `许多汉族名讳以源自家谱字辈诗的共字标识一辈。陌生人闻全名数秒便可将你置于亲缘网络。此非遗留——许多海外华人社区至今活跃。`,
      cls: "gold"
    },
    {
      kicker: ["Family-firm", "家族企业"],
      titleEn: "Why Confucian capitalism trends family-firm",
      titleZh: "儒家资本主义偏家族企业之故"
,
      bodyEn: `Trust within kin is cheaper to establish than trust across strangers. In environments with weak contract enforcement, family-firms have lower coordination costs than non-kin partnerships. The pattern persists in modern East Asia despite excellent legal infrastructure — institutional inertia, not absence of alternatives.`,
      bodyZh: `亲缘内的信任建立成本低于陌生人之间。在合同执行较弱的环境中,家族企业比非亲合伙的协调成本更低。现代东亚虽具完善法律基础,该模式仍延续——是制度惯性,而非缺乏替代。`,
      cls: "jade"
    },
    {
      kicker: ["Honest cost", "诚实代价"],
      titleEn: "Patriarchal load",
      titleZh: "父权负担"
,
      bodyEn: `The Confucian family was patriarchal. Footbinding, female infanticide, low women&apos;s literacy, exclusion of women from examinations — all are part of the same record as the lineage temple and clan school. Reform-era and modern East Asian feminism is not external imposition; it is contestation within a shared inheritance.`,
      bodyZh: `儒家家庭具父权属性。缠足、溺女婴、女性识字率低、女性被排斥于科举之外,皆与祠堂族学一同列于同一份记录。改革时期与当代的东亚女权主义并非外来施加,而是同一遗产之内的对话与争辩。`,
      cls: "ash"
    }
  ];
  renderCards("familyCards", familyCards);

  // ─── Module 05 · Modernization regions ───────────────────────────
  const regions = [
    {
      cls: "cn",
      nameEn: "China (PRC)", nameZh: "中国(中华人民共和国)",
      since: "1949 founding · 1978 reform",
      bodyEn: `The home polity. Modernization compressed into roughly three decades after 1978 — at a scale (1.4B) and pace (~10% growth/yr for 30 yr) without precedent. State capacity restored along Confucian-bureaucratic lines; civil-service exam (gaokao) replaces keju at the foundational level; family form remains dominant in civil society.`,
      bodyZh: `母国政体。1978 年后约三十年间压缩完成现代化——其规模(14 亿)与速度(三十年年均约 10%)前所未有。国家能力沿儒家官僚路径恢复;高考在基础层面取代科举;家族在公民社会中仍占主导。`
    },
    {
      cls: "jp",
      nameEn: "Japan", nameZh: "日本",
      since: "Meiji 1868 · Postwar 1945",
      bodyEn: `Earliest Confucian-heritage modernizer. Took the examination ethos of Tokugawa-era samurai and Confucian-influenced merchant academies and re-pointed it at Western technical knowledge. The result: an industrial and democratic modernization without political revolution, achieved largely intact through the Meiji oligarchy.`,
      bodyZh: `最早完成儒家传承现代化者。把江户武士与受儒家影响的商人学馆中的考试伦理,转向西方技术知识。结果是:无政治革命的工业化与民主化,经明治寡头基本完整完成。`
    },
    {
      cls: "kr",
      nameEn: "South Korea", nameZh: "韩国(大韩民国)",
      since: "1948 founding · 1961 industrial push",
      bodyEn: `Strong-state, family-conglomerate (chaebol), examination-obsessive (suneung). One of the cleanest cases of compressed industrialization. Recently the source of one of the world&apos;s largest cultural-export economies (K-pop, K-drama, samsung electronics, hyundai). Demographic decline now the central long-run challenge.`,
      bodyZh: `强国家、家族财阀(财阀)、考试至上(高考 / 修能)。压缩式工业化最干净的案例之一。近年成为全球最大文化输出经济体之一(K-pop、K 剧、三星、现代)。人口下行已成为长程主轴挑战。`
    },
    {
      cls: "vn",
      nameEn: "Vietnam", nameZh: "越南",
      since: "1945 independence · Đổi mới 1986",
      bodyEn: `Heir to the most thoroughly Sinicized Southeast Asian polity. After ~1000 years under Chinese rule and ~900 years independent under Confucian forms, the modern state inherited bureaucratic depth that has powered post-1986 reform-era industrial growth.`,
      bodyZh: `承继东南亚汉化最深的政体。中国直辖约千年、儒家形式下独立约九百年,现代国家承继的官僚深度推动了 1986 年改革时期以降的工业增长。`
    },
    {
      cls: "tw",
      nameEn: "Taiwan", nameZh: "台湾",
      since: "1949 ROC relocation",
      bodyEn: `An island that absorbed the educated administrative class of mainland Republican China after 1949. Industrialized through SME networks rather than chaebol-style conglomerates. Now home to TSMC and a structurally distinct democratic polity. Confucian inheritance visible in education, family form, and political vocabulary; political form distinct from PRC.`,
      bodyZh: `1949 年后吸纳大陆民国受教育行政阶层的岛屿。经中小企业网络而非财阀式集团完成工业化。现为台积电之家,亦为结构上独立的民主政体。儒家承继见于教育、家族与政治词汇;政治形态与大陆有别。`
    },
    {
      cls: "hk",
      nameEn: "Hong Kong", nameZh: "香港",
      since: "1842 colony · 1997 SAR",
      bodyEn: `A common-law city-state inside a civil-law nation. Combined British colonial-administrative inheritance with Cantonese family-business networks. Distinctive role as the financial-and-legal interface between the Sinosphere and global capital. Post-2020 political settlement has reshaped this role; the long-run effect remains unclear.`,
      bodyZh: `大陆法系国家内的普通法城邦。融合英殖民行政传承与粤语家族商业网络。特殊角色为中华文化圈与全球资本之间的金融—法律界面。2020 年后政治安排重塑此角色,长程效应仍待观察。`
    },
    {
      cls: "sg",
      nameEn: "Singapore", nameZh: "新加坡",
      since: "1965 independence",
      bodyEn: `An ethnically-mixed city-state where the Chinese-majority population deliberately constructed a Confucian-administrative state with English as official language. The People&apos;s Action Party operates a meritocratic civil service that openly draws on Confucian self-cultivation framing. The model is admired and contested in roughly equal measure.`,
      bodyZh: `多族裔城邦,华人占多数,主动构建一个以英语为官方语言的儒家行政国家。人民行动党运作的精英文官制度公开汲取儒家修身框架。该模型受赞誉与争议各半。`
    }
  ];
  function renderRegions() {
    const host = document.getElementById("regionGrid");
    if (!host) return;
    host.innerHTML = regions.map(r => `
      <div class="region ${r.cls}">
        <div class="name"><span lang="en">${r.nameEn}</span><span lang="zh">${r.nameZh}</span></div>
        <div class="since">${r.since}</div>
        <p><span lang="en">${r.bodyEn}</span><span lang="zh">${r.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderRegions();

  // ─── Module 06 · Scripts ─────────────────────────────────────────
  const scripts = [
    { glyph: "漢", nameEn: "Chinese (Hàn)", nameZh: "汉字", when: "~1200 BCE",
      descEn: `Logographic script encoding meaning before sound. Allowed speakers of mutually-unintelligible spoken languages to share a single literary canon.`,
      descZh: `先义后音的语素文字。让口语互不通的人共享同一文学正典。` },
    { glyph: "漢", nameEn: "Kanji (Japan)", nameZh: "漢字(日)", when: "5th c. CE",
      descEn: `Chinese characters adopted into Japanese, then supplemented with the syllabic hiragana and katakana to encode Japanese grammar and foreign loanwords.`,
      descZh: `汉字传入日本,继以平假名/片假名补足日语语法与外来词。` },
    { glyph: "漢", nameEn: "Hanja (Korea)", nameZh: "한자 / 漢字(朝)", when: "1st c. CE",
      descEn: `Chinese characters used officially in Korea for ~1500 years. Hangul (1443) provides a phonetic alternative; both coexisted for centuries before hangul-only modernization.`,
      descZh: `朝鲜半岛官方使用汉字约 1500 年。1443 年制谚文(한글)提供表音替代,两者并存数百年,后逐步走向纯谚文。` },
    { glyph: "字喃", nameEn: "Chữ Nôm (Vietnam)", nameZh: "字喃(越)", when: "13th c. CE",
      descEn: `A logographic Vietnamese script built from Chinese characters. Coexisted with Hán-Việt characters for 700 years before being displaced by Latin-script Quốc Ngữ in the 20th century.`,
      descZh: `以汉字为基的越南本地语素文字。与汉文并行七百年,后于二十世纪被拉丁化"国语"取代。` },
    { glyph: "한", nameEn: "Hangul", nameZh: "한글 · 谚文", when: "1443 CE",
      descEn: `Featural alphabet commissioned by King Sejong. The shape of each consonant encodes the place of articulation in the mouth — one of the most linguistically sophisticated writing systems ever consciously designed.`,
      descZh: `世宗大王命制的特征字母。每辅音之形编码其在口中的发音位置——是有意识设计过的最具语言学精度的书写系统之一。` },
    { glyph: "あ", nameEn: "Hiragana", nameZh: "平假名", when: "~9th c. CE",
      descEn: `Japanese syllabary derived from cursive forms of Chinese characters. Used for grammatical particles and native Japanese vocabulary.`,
      descZh: `源自汉字草书的日语音节文字。用于语法助词与日语本字词。` }
  ];
  function renderScripts() {
    const host = document.getElementById("scriptGrid");
    if (!host) return;
    host.innerHTML = scripts.map(s => `
      <div class="script">
        <div class="glyph">${s.glyph}</div>
        <div class="name"><span lang="en">${s.nameEn}</span><span lang="zh">${s.nameZh}</span></div>
        <div class="when">${s.when}</div>
        <div class="desc"><span lang="en">${s.descEn}</span><span lang="zh">${s.descZh}</span></div>
      </div>
    `).join("");
  }
  renderScripts();

  // ─── Module 07 · Statecraft table ────────────────────────────────
  const stateRows = [
    ["Selection of officials", "选官",
      "Examination-based merit (keju from 605 CE)", "考试型功名(605 起)",
      "Cultural ossification of curriculum; over-investment in test prep", "考程文化僵化;备考过度投入"],
    ["Tax collection", "征税",
      "Standardized land-tax via local magistrate networks", "经县乡网络的土地标准税",
      "Periodic over-extraction triggering peasant revolts", "周期性过度榨取诱发民变"],
    ["Legal codification", "立法",
      "Continuous tradition from Tang Code (653) through Qing Code (1740)", "自唐律(653)至大清律例(1740)持续传统",
      "Heavy reliance on local magistrate discretion at the bottom", "底层高度依赖县令裁量"],
    ["Public works", "公共工程",
      "Canal, granary, irrigation systems coordinated centrally", "运河、仓储、水利由中央协调",
      "Cost-of-mobilization corvée labour borne by peasantry", "动员成本的徭役由民间承担"],
    ["Education", "教育",
      "Empire-wide curriculum + local schools subsidized via lineage and county", "全国教程 + 由宗族与县级补贴的地方学塾",
      "Curriculum narrowness limits institutional adaptation", "教程窄度限制制度适应能力"],
    ["Mobility", "流动",
      "Official posting cycle: ~3-year terms in non-native province (避籍)", "三年一任,异籍回避",
      "Disconnect between officials and local conditions", "官与地之间的脱节"],
    ["Frontier management", "边疆治理",
      "Tribute system + frontier garrisons + Confucian acculturation", "朝贡 + 边塞 + 儒化",
      "Periodic catastrophic failure against unified nomadic confederations", "对统一游牧联盟的周期性灾难失败"]
  ];
  function renderStateTable() {
    const tbody = document.querySelector("#state .comp-table tbody");
    if (!tbody) return;
    tbody.innerHTML = stateRows.map(r => `
      <tr>
        <td><span lang="en">${r[0]}</span><span lang="zh">${r[1]}</span></td>
        <td><span lang="en">${r[2]}</span><span lang="zh">${r[3]}</span></td>
        <td><span lang="en">${r[4]}</span><span lang="zh">${r[5]}</span></td>
      </tr>
    `).join("");
  }
  renderStateTable();

  // ─── Module 08 · Wen vs Wu cards ─────────────────────────────────
  const martialCards = [
    {
      kicker: ["Wen-supremacy", "重文轻武"],
      titleEn: "Why the Song chose civil over military",
      titleZh: "宋为何重文轻武",
      bodyEn: `After the Tang dynasty&apos;s catastrophic mid-period military rebellions (An Lushan, 755), Song founders deliberately suppressed military power in favour of civilian bureaucratic governance. The result: an unusually peaceful and culturally florescent dynasty — and military fragility against the Khitan, Jurchen, and ultimately Mongol pressures that ended it.`,
      bodyZh: `唐中期(安史之乱,755)的灾难性军变后,宋开国君主有意压抑武权,以文治为主。结果是一个异常和平、文化鼎盛的朝代——以及对契丹、女真、最终蒙古的军事脆弱,直至宋亡。`,
      cls: "seal"
    },
    {
      kicker: ["Frontier dynasty inversion", "边疆朝代的倒置"],
      titleEn: "When the conquerors became Confucians",
      titleZh: "征服者变为儒家"
,
      bodyEn: `The Mongol Yuan (1271) and Manchu Qing (1644) were martial-frontier conquest dynasties — yet both governed China through Confucian forms, recruited Han scholars into their bureaucracies, and over generations produced emperors fluent in the classical tradition. The system absorbed its conquerors more often than it was conquered by them.`,
      bodyZh: `蒙元 (1271) 与满清 (1644) 是武功边疆征服朝代——但二者皆以儒家形式治中国,把汉族士人纳入其官僚,且历世产出通晓经典传统的皇帝。该体系所吸纳征服者的频率,高于其被征服者。`,
      cls: "ash"
    },
    {
      kicker: ["Japan&apos;s alternative", "日本的替代方案"],
      titleEn: "Confucian samurai, not Confucian scholars",
      titleZh: "武士的儒家化,而非儒家文士的武化",
      bodyEn: `Japan inverted the Chinese settlement: the dominant elite was the warrior (samurai) class, but it adopted Confucian self-cultivation through Zhu Xi&apos;s commentaries during the Tokugawa peace (1603–1868). The result: a martial elite reading Confucian texts to govern, an unusual hybrid that Meiji modernization built on.`,
      bodyZh: `日本反转了中国式安排:主导精英为武士,但于德川和平期 (1603–1868) 通过朱熹注本接受儒家修身。结果是一个以儒家文本治国的武功精英——明治现代化在此基础上展开。`,
      cls: "jade"
    },
    {
      kicker: ["Modern transcription", "现代转写"],
      titleEn: "The military-civilian balance today",
      titleZh: "今日的军政平衡"
,
      bodyEn: `Modern East Asian states have inherited the wen-supremacy disposition: civilian-supremacy over the military is institutionally entrenched in PRC, ROC, ROK, Japan, and Vietnam. The historical Chinese pattern — civilian bureaucratic primacy with episodic crises — projects forward in modified form.`,
      bodyZh: `当代东亚国家承继文治至上之倾向:文官对军方的至上性在中、台、韩、日、越皆制度性根深蒂固。中国式的历史模式——文治主导、间歇危机——以修改形式延伸至今。`,
      cls: "gold"
    }
  ];
  renderCards("martialCards", martialCards);

  // ─── Module 09 · Modern global cards ─────────────────────────────
  const globalCards = [
    {
      kicker: ["Manufacturing", "制造业"],
      titleEn: "The world workshop, by region",
      titleZh: "世界工厂,按区域分布"
,
      bodyEn: `By value, Sinosphere economies produce over half of global manufacturing output. China alone produces ~30%; Japan, Korea, Taiwan add another ~20% combined. The clustering is not coincidental: dense supplier networks, high state capacity to direct industrial policy, deep technical-education pipelines, and family-firm flexibility at the SME tier all reinforce one another.`,
      bodyZh: `按产值计,中华文化圈经济体产出全球制造业一半以上。中国本身约 30%;日韩台合计另约 20%。集群并非偶然:密集供应商网络、引导产业政策的高国家能力、深厚的技术教育管道,以及中小企业层面的家族企业灵活性,皆相互强化。`,
      cls: "seal"
    },
    {
      kicker: ["Education", "教育"],
      titleEn: "Status competition through testing",
      titleZh: "以考试驱动的地位竞争",
      bodyEn: `PISA scores from East Asian polities cluster at the top globally; investment in education-as-status-pathway is correspondingly intense. The system selects very effectively for measurable academic performance; whether it selects optimally for creativity, mental health, or civic capacity is debated openly inside the polities themselves.`,
      bodyZh: `东亚政体的 PISA 分数在全球居前列;以教育为身份路径的投资强度相应剧烈。该体系在可测量学术成就上选拔极有效;是否最优地选拔创造力、心理健康或公民能力,在各政体内部即公开争辩。`,
      cls: "gold"
    },
    {
      kicker: ["Diaspora", "侨乡"],
      titleEn: "The cross-border family-firm civilization",
      titleZh: "跨境家族企业文明"
,
      bodyEn: `Overseas Chinese, Korean, and Vietnamese diaspora networks operate large fractions of Southeast Asian commerce, much of Pacific-Rim shipping, and significant nodes in global luxury and electronics manufacturing. Family-trust capital, examination-pedigree credentialing, and lineage networks port forward into the modern multinational.`,
      bodyZh: `海外华人、韩裔、越裔侨乡网络运作东南亚商业的大份额、太平洋沿岸航运的多数,以及全球奢侈品与电子制造的重要节点。家族信任资本、科举式资历背书、宗族网络皆延续至现代跨国公司。`,
      cls: "jade"
    },
    {
      kicker: ["Cultural export", "文化输出"],
      titleEn: "From Hong Kong cinema to K-pop to manga",
      titleZh: "由港片至 K-pop 至漫画"
,
      bodyEn: `Three successive cultural-export waves: Hong Kong cinema (1970s–90s), Japanese anime/manga (1980s–present), Korean pop and drama (2000s–present). Each ran through global distribution networks at scale that earlier non-Western culture industries had not reached. The flow is now bidirectional: the West imports as much as it exports.`,
      bodyZh: `三波相继的文化输出:香港电影(1970–90 年代)、日本动漫(1980 至今)、韩流流行与电视剧(2000 年代至今)。每一波皆经全球发行网络以从前非西方文化产业未及的规模运行。流向已为双向:西方进口与出口同等规模。`,
      cls: "ash"
    }
  ];
  renderCards("globalCards", globalCards);

  // ─── Module 10 · Simulator ───────────────────────────────────────
  const polities = {
    cn:  { en: "China (PRC)", zh: "中国",     base: { capacity: 80, education: 75, demography: 40, soft: 55, equity: 50, sovereignty: 80 } },
    jp:  { en: "Japan",        zh: "日本",     base: { capacity: 75, education: 80, demography: 30, soft: 75, equity: 65, sovereignty: 60 } },
    kr:  { en: "South Korea",  zh: "韩国",     base: { capacity: 75, education: 85, demography: 20, soft: 80, equity: 55, sovereignty: 60 } },
    vn:  { en: "Vietnam",      zh: "越南",     base: { capacity: 65, education: 70, demography: 65, soft: 50, equity: 55, sovereignty: 70 } },
    tw:  { en: "Taiwan",       zh: "台湾",     base: { capacity: 70, education: 80, demography: 30, soft: 65, equity: 60, sovereignty: 50 } },
    hk:  { en: "Hong Kong",    zh: "香港",     base: { capacity: 60, education: 80, demography: 35, soft: 65, equity: 50, sovereignty: 40 } },
    sg:  { en: "Singapore",    zh: "新加坡",   base: { capacity: 90, education: 85, demography: 35, soft: 70, equity: 60, sovereignty: 70 } }
  };
  const scenarios = {
    baseline: { en: "2050 baseline", zh: "2050 基准", mod: {} },
    aiBoom:   { en: "AI / automation boom", zh: "AI 自动化繁荣", mod: { capacity: 5, education: 5, equity: -10, soft: 5 } },
    demoCrunch: { en: "Demographic crunch", zh: "人口紧缩", mod: { capacity: -5, demography: -15, equity: -10 } },
    fragmented: { en: "Trade fragmentation", zh: "贸易碎片化", mod: { sovereignty: 5, soft: -10, equity: -5 } },
    integration: { en: "Regional integration", zh: "区域整合", mod: { capacity: 5, soft: 10, sovereignty: -5 } }
  };
  const simDims = [
    ["capacity",    "State capacity",    "国家能力"],
    ["education",   "Educational density","教育密度"],
    ["demography",  "Demographic resilience","人口韧性"],
    ["soft",        "Cultural soft power","文化软实力"],
    ["equity",      "Distributional equity","分配公平"],
    ["sovereignty", "Sovereignty / autonomy", "主权 / 自主"]
  ];
  function fillSimSelects() {
    const p = document.getElementById("simPolity");
    const s = document.getElementById("simScenario");
    p.innerHTML = Object.keys(polities).map(k =>
      `<option value="${k}">${polities[k].en} · ${polities[k].zh}</option>`
    ).join("");
    s.innerHTML = Object.keys(scenarios).map(k =>
      `<option value="${k}">${scenarios[k].en} · ${scenarios[k].zh}</option>`
    ).join("");
  }
  fillSimSelects();
  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }
  function runSim() {
    const p = polities[document.getElementById("simPolity").value];
    const sc = scenarios[document.getElementById("simScenario").value];
    const state = +document.getElementById("simState").value;
    const edu   = +document.getElementById("simEdu").value;
    const demo  = +document.getElementById("simDemo").value;

    const scores = {};
    simDims.forEach(d => {
      let v = p.base[d[0]];
      if (sc.mod[d[0]] !== undefined) v += sc.mod[d[0]];
      if (d[0] === "capacity")   v += (state - 50) * 0.3;
      if (d[0] === "education")  v += (edu - 50) * 0.3;
      if (d[0] === "demography") v += (demo - 50) * 0.4;
      if (d[0] === "soft")       v += (edu - 50) * 0.15 + (state - 50) * 0.1;
      if (d[0] === "equity")     v += (50 - edu) * 0.10 + (50 - state) * 0.05;
      if (d[0] === "sovereignty") v += (state - 50) * 0.20;
      scores[d[0]] = clamp(v);
    });

    document.getElementById("simBars").innerHTML = simDims.map(d => `
      <div class="sbar">
        <span><span lang="en">${d[1]}</span><span lang="zh">${d[2]}</span></span>
        <span class="meter"><i style="width:${scores[d[0]]}%"></i></span>
        <span class="v">${scores[d[0]]}</span>
      </div>
    `).join("");

    const en = `Polity <strong>${p.en}</strong> in scenario <strong>${sc.en}</strong>. State ${state}, education ${edu}, demographic momentum ${demo}. Capacity ${scores.capacity}, education ${scores.education}, demography ${scores.demography}, soft power ${scores.soft}, equity ${scores.equity}, sovereignty ${scores.sovereignty}. Notice: high educational competition typically lifts soft power and capacity but pushes equity downward — a structural trade-off, not a bug.`;
    const zh = `政体 <strong>${p.zh}</strong> 在 <strong>${sc.zh}</strong> 情景下。国家 ${state},教育 ${edu},人口动量 ${demo}。能力 ${scores.capacity},教育 ${scores.education},人口 ${scores.demography},软实力 ${scores.soft},公平 ${scores.equity},主权 ${scores.sovereignty}。注意:高教育竞争通常抬升软实力与能力,但下压公平——这是结构性权衡,而非缺陷。`;
    document.getElementById("simReadout").innerHTML = `<span lang="en">${en}</span><span lang="zh">${zh}</span>`;
  }
  ["simPolity", "simScenario", "simState", "simEdu", "simDemo"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", runSim);
    el.addEventListener("change", runSim);
  });
  runSim();

  // ─── AI Historian ────────────────────────────────────────────────
  const aiCanned = [
    {
      qEn: "Is the &quot;Sinosphere&quot; a real thing or a Western projection?",
      qZh: "中华文化圈是真实存在的吗,还是西方投射?",
      aEn: `<p><em>Historian · contested but real</em></p>
        <p>It is a real cultural-institutional sphere, but the term itself has multiple histories.</p>
        <p>Historically, classical Chinese (wenyan), the Confucian classics, the imperial examination, the lineage-temple form, and the Chinese script tied together a distinct Eurasian cultural region for ~2000 years. Pre-modern Korean, Japanese, and Vietnamese elites read the same texts in the same script and corresponded with one another in classical Chinese well into the 19th century. This is not a Western invention; it is a documentable cultural formation.</p>
        <p>The term &quot;Sinosphere&quot; in English (and its Japanese-origin equivalent 漢字文化圏 / Kanji bunkaken) was popularized by twentieth-century scholars to name what was already there. The label is contemporary; the underlying cultural sphere is ancient.</p>
        <p>Care: the Sinosphere is a cultural sphere, not a political bloc. Vietnam, Korea, and Japan each contested Chinese political dominance precisely while sharing in the cultural formation. Treating the two as equivalent is a category error.</p>`,
      aZh: `<p><em>史家 · 有争议但真实</em></p>
        <p>它是真实存在的文化-制度圈,但术语本身有多重历史。</p>
        <p>历史上,文言文、儒家经典、科举制、宗祠形式、汉字将一个独特的欧亚文化区域绑系约两千年。前现代朝鲜、日本、越南精英以同一文字读同一典籍,直至十九世纪仍以文言文相互通信。这不是西方发明,而是可考证的文化形成。</p>
        <p>英文 "Sinosphere"(以及日文起源对应词"漢字文化圏")由二十世纪学者推广,以命名已存在之物。标签是当代的,其底层文化圈是古老的。</p>
        <p>注意:文化圈与政治集团不同。越、朝、日各在分享文化形成的同时,皆抗拒中国政治主导。视二者等同,是范畴错误。</p>`
    },
    {
      qEn: "Why was the examination system so durable?",
      qZh: "科举制度为何如此持久?",
      aEn: `<p><em>Historian · institutional answer</em></p>
        <p>Three structural reasons compound.</p>
        <p><strong>1. It worked.</strong> A merit-by-test system selected genuinely talented administrators more often than aristocratic inheritance or military patronage did. Not perfectly, but reliably enough that competing systems lost out in administrative capacity over time.</p>
        <p><strong>2. It was self-reinforcing.</strong> Once the curriculum was canonized, every literate family understood that investment in classical study was the legitimate path to status. This produced enormous private demand for education, which in turn produced large numbers of literate candidates, which kept the system credible.</p>
        <p><strong>3. It was politically convenient.</strong> Emperors preferred officials who owed their position to imperial favour rather than to inherited estates. Examination graduates were dependent on the throne in a way hereditary nobles were not. The system survived because rulers found it useful to survive.</p>
        <p>It ended in 1905 not because it had become useless but because Western technical competition made its narrow curriculum obsolete in the face of foreign military pressure. The institutional habit of testing-as-pathway remains alive across the entire region.</p>`,
      aZh: `<p><em>史家 · 制度性答复</em></p>
        <p>三个结构性原因叠加。</p>
        <p><strong>1. 它有效。</strong>以试论功的体系比贵族继承或军功庇护更频繁地选出真正具行政才能者。并非完美,但足够可靠,以致相竞体系长期在行政能力上落败。</p>
        <p><strong>2. 它自我强化。</strong>一旦正典化,任何识字的家庭便明白对经典学习的投入是身份合法路径。这产生巨大的民间教育需求,反过来产生大量识字应试者,使体系持续可信。</p>
        <p><strong>3. 它政治上便利。</strong>皇帝偏好其地位归功于皇恩、而非继承产业的官员。科举进士在依赖皇权上,远超世袭贵族。体系得以存续,因为统治者发现其有助于其存续。</p>
        <p>它于 1905 年终结,并非因失去效用,而是西方技术竞争使其窄化教程在外部军事压力下显得过时。"以考为路径"的制度习惯,在整个区域至今仍在运作。</p>`
    },
    {
      qEn: "Why did Confucian East Asia not produce modern science first?",
      qZh: "为何儒家东亚没有率先产出现代科学?",
      aEn: `<p><em>Historian · the Needham question</em></p>
        <p>Joseph Needham&apos;s lifelong work documented that pre-modern Chinese science was, by most measures, ahead of European until ~1500. The question is why the Scientific Revolution happened in Europe rather than in China.</p>
        <p>There is no single answer. The leading candidate explanations:</p>
        <p><strong>(a)</strong> Examination curriculum locked in Confucian classics rather than mathematical-naturalistic study, so the most ambitious minds in China were doing literature and ethics where Europeans were doing astronomy and mechanics.</p>
        <p><strong>(b)</strong> European political fragmentation gave dissenters somewhere to flee; unified imperial China did not. Galileo had Venice; his Chinese counterpart did not.</p>
        <p><strong>(c)</strong> Capital markets, joint-stock corporations, and patent systems developed in Europe and not in China — making technical innovation more privately rewarding there.</p>
        <p><strong>(d)</strong> Stochastic factors: a few crucial invention clusters happened to crystallize in Europe just as Chinese imperial coffers were under stress.</p>
        <p>The honest summary: this is one of historiography&apos;s genuinely hard questions, and any single-cause answer is wrong.</p>`,
      aZh: `<p><em>史家 · 李约瑟问题</em></p>
        <p>李约瑟终身研究记录:按多数衡量标准,前现代中国科学在 1500 年前领先欧洲。问题是为何科学革命发生在欧洲而非中国。</p>
        <p>没有单一答案。主要候选解释:</p>
        <p><strong>(a)</strong> 科举教程锁定于儒家经典而非数学—自然研究,因此中国最具雄心的头脑在做文学与伦理,而欧洲人在做天文与力学。</p>
        <p><strong>(b)</strong> 欧洲政治碎片化为异见者提供逃亡空间;统一帝国中国则没有。伽利略有威尼斯,其中国对应者没有。</p>
        <p><strong>(c)</strong> 资本市场、股份公司、专利制度在欧洲发展,而非在中国——使技术创新在彼处更具私人回报。</p>
        <p><strong>(d)</strong> 随机因素:几个关键发明集群恰好在欧洲结晶,正值中国帝国财政承压时期。</p>
        <p>诚实概述:这是史学最真正困难的问题之一,任何单因解释都是错的。</p>`
    },
    {
      qEn: "How does Japan fit into the &quot;Confucian civilization&quot; story?",
      qZh: "日本如何融入儒家文明叙事?",
      aEn: `<p><em>Historian · Japan as selective adopter</em></p>
        <p>Japan&apos;s relationship to the Sinosphere is selective, not comprehensive.</p>
        <p>Japan adopted: Chinese characters (kanji), the Confucian classics as elite educational material (especially under Tokugawa, 1603–1868), Buddhist canon transmission via Chinese, and Tang-derived court ceremonies. Japan retained kanji even after creating its own phonetic syllabaries.</p>
        <p>Japan did not adopt: the imperial examination system (a tiny experimental version under the Heian court was abandoned), the Chinese kinship name-and-character system in its full form, or the principle of civilian-bureaucratic supremacy over warriors. Japan&apos;s ruling class was the samurai, not the literati.</p>
        <p>This selective inheritance produced a polity that was deeply Confucian-influenced — perhaps even more philosophically Confucian than Qing China by the Tokugawa era — but politically structured very differently. When Meiji modernizers needed a model of disciplined self-cultivation, Confucian samurai ethics was ready to hand. When they needed an examination state, they built one from scratch in Western form.</p>`,
      aZh: `<p><em>史家 · 日本作为选择性采纳者</em></p>
        <p>日本与中华文化圈的关系是选择性的,而非全面的。</p>
        <p>日本采纳:汉字、儒家经典作为精英教材(尤其德川 1603–1868)、经汉文中转的佛教正典、唐源宫廷礼仪。即使创制本土表音文字之后,日本仍保留汉字。</p>
        <p>日本未采纳:帝国科举(平安朝廷的微型试验后被放弃)、中国全形宗法字辈系统,以及文官至武将至上原则。日本统治阶级为武士,而非文士。</p>
        <p>这一选择性继承产出一个受儒家深度影响的政体——至德川时代,在哲学上甚至比清代中国更"儒家"——但政治结构极不同。明治改革者需"修身"模型时,武士儒家伦理唾手可得;需"考试国家"时,他们以西式形式从零搭建。</p>`
    },
    {
      qEn: "What is the Sinosphere&apos;s likely role in the future world order?",
      qZh: "中华文化圈在未来世界秩序中可能扮演什么角色?",
      aEn: `<p><em>Historian · careful answer</em></p>
        <p>Three structural facts likely shape the answer:</p>
        <p><strong>Population.</strong> The Sinosphere holds ~1.6 billion people but every major polity inside it is in demographic decline. By 2100, both China and Korea may have populations roughly half of their current levels. Vietnam will hold up better. The age structure shifts every other variable.</p>
        <p><strong>Economic centrality.</strong> Manufacturing, shipping, and supply-chain networks are deeply concentrated in this region — and unlikely to disperse rapidly even with intentional policy reshuffling. The region&apos;s economic role in 2050 is largely path-dependent on infrastructure already in place.</p>
        <p><strong>Political fragmentation.</strong> The Sinosphere is not a unified bloc. The PRC, Taiwan, Japan, Korea, and Vietnam have sharply divergent strategic interests, alliances, and political systems. &quot;Sinosphere foreign policy&quot; does not exist; only individual polities&apos; foreign policies do.</p>
        <p>Best estimate: a multipolar world in which the region is one of three or four major economic centres, internally diverse politically, with continuing cultural and educational influence beyond its borders. Neither dominant nor decline; structurally important.</p>`,
      aZh: `<p><em>史家 · 审慎答复</em></p>
        <p>三个结构事实很可能形塑答案:</p>
        <p><strong>人口。</strong>中华文化圈约有 16 亿人,但其内部每一主要政体都在人口下行。至 2100 年,中、韩或减半。越南更稳。年龄结构改变其他每一变量。</p>
        <p><strong>经济中心性。</strong>制造、航运、供应链网络深度集中此区——即便有意调整,也不易迅速分散。该区域在 2050 年的经济角色,在很大程度上路径依赖于既有基建。</p>
        <p><strong>政治碎片化。</strong>中华文化圈不是统一阵营。中、台、日、韩、越的战略利益、联盟与政治体系分歧明显。"中华文化圈外交政策"并不存在,只有各政体各自的外交政策。</p>
        <p>最佳估计:多极世界,区域为三四个主要经济中心之一,内部政治多元,文化与教育影响延伸至域外。既非主导亦非衰落,而是结构性重要。</p>`
    }
  ];

  function renderPrompts() {
    const host = document.getElementById("aiPrompts");
    if (!host) return;
    host.innerHTML = aiCanned.map((c, i) => `
      <button class="ai-prompt" data-idx="${i}">
        <span lang="en">${c.qEn}</span><span lang="zh">${c.qZh}</span>
      </button>
    `).join("");
    host.querySelectorAll(".ai-prompt").forEach(b => {
      b.addEventListener("click", () => {
        const idx = +b.dataset.idx;
        const c = aiCanned[idx];
        document.getElementById("aiOutput").innerHTML =
          `<span lang="en">${c.aEn}</span><span lang="zh">${c.aZh}</span>`;
      });
    });
  }
  renderPrompts();

  function freeTextAnswer(qRaw) {
    const q = qRaw.toLowerCase();
    const lang = root.getAttribute("data-lang") || "en";

    const matches = [];
    aiCanned.forEach(c => {
      const en = c.qEn.toLowerCase();
      const zh = c.qZh;
      let score = 0;
      en.split(/\s+/).forEach(w => { if (w.length > 3 && q.includes(w)) score++; });
      [...zh].forEach(ch => { if (q.includes(ch)) score++; });
      if (score) matches.push({ c, score });
    });
    matches.sort((a, b) => b.score - a.score);
    if (matches.length && matches[0].score >= 2) {
      return lang === "zh" ? matches[0].c.aZh : matches[0].c.aEn;
    }

    const topics = [
      { kw: ["confucius", "孔子"],
        en: `Confucius (孔子, 551–479 BCE) was an itinerant teacher who never held high office. His arguments — recorded by students in the Analects — center on the cultivation of moral character through ritual, study, and social relationships. He is the founder of the tradition, but the system named after him was elaborated by twenty-five centuries of subsequent thinkers.`,
        zh: `孔子(551–479 BCE)是一位从未担任高位的游学之师。其论辩——由弟子记录于《论语》——以礼、学与人伦关系养成道德品格为中心。他是该传统的奠基者,但以其名命名的体系是由其后二十五个世纪的思想家所详尽展开的。` },
      { kw: ["keju", "examination", "科举"],
        en: `The keju (科举) was the imperial Chinese civil-service examination system, running from 605 CE to 1905. Selection was by competitive written examination on the Confucian classics. Korea (gwageo, 958–1894) and Vietnam (khoa cử, 1075–1919) ran direct adaptations. The system both produced and constrained East Asian governance for over a millennium.`,
        zh: `科举为中国帝制时代的文官考试制度,605 至 1905 年间运行。以儒家经典之竞争性笔试选才。朝鲜科举 (958–1894) 与越南科举 (1075–1919) 是直接的本地化移植。该体系在一千余年间既造就也约束东亚治理。` },
      { kw: ["filial", "孝", "xiao"],
        en: `Filial piety (xiao, 孝) is the ethical orientation toward parents and ancestors that grounds Confucian ethics. Misread externally as servility, internally it is the test of moral seriousness — the simplest case of recognizing those who shaped you. Modern East Asian societies have substantially renegotiated its terms; the underlying expectation of intergenerational responsibility persists.`,
        zh: `孝是面向父母与祖先的伦理取向,为儒家伦理的根基。外人误读为屈从;内部则视为道德严肃性的最简检验——感念造就你之人。当代东亚社会已实质重新协商其内容;但代际责任的底层期待延续。` },
      { kw: ["modernization", "现代化"],
        en: `East Asian modernization is best read as multiple distinct paths: Japan&apos;s Meiji oligarchic reform (1868), Korea&apos;s state-led industrialization (post-1961), Taiwan&apos;s SME-network growth (post-1949), Singapore&apos;s technocratic city-state (post-1965), Vietnam&apos;s post-1986 reform, China&apos;s post-1978 opening. Each inherited similar Confucian institutions but modernized along different paths under different external pressures.`,
        zh: `东亚现代化最佳读法是多重分立路径:日本明治寡头改革 (1868),韩国国家主导工业化 (1961 后),台湾中小企业网络增长 (1949 后),新加坡技术官僚城邦 (1965 后),越南 1986 年后改革,中国 1978 年后开放。各自继承相似儒家制度,在不同外部压力下走出不同现代化路径。` }
    ];
    for (const t of topics) {
      if (t.kw.some(k => q.includes(k.toLowerCase()))) {
        return lang === "zh" ? `<p><em>史家 · 主题答复</em></p><p>${t.zh}</p>` : `<p><em>Historian · topic answer</em></p><p>${t.en}</p>`;
      }
    }

    return lang === "zh"
      ? `<p><em>史家 · 一般答复</em></p>
         <p>这一问题没有直接对应的预设回答。我会从制度史、比较政治与经济地理重新组合,但不会输出文明优越论或文化本质论。</p>
         <p>把问题落实到具体朝代、具体政体、或具体制度,我能给出更结构化的回答。</p>`
      : `<p><em>Historian · general answer</em></p>
         <p>I do not have a directly matching canned answer. I will reason from institutional history, comparative politics, and economic geography — but I will not produce civilizational triumphalism or cultural essentialism.</p>
         <p>Ground the question in a specific dynasty, polity, or institution and I can answer more structurally.</p>`;
  }

  document.getElementById("aiSend").addEventListener("click", () => {
    const v = document.getElementById("aiInput").value.trim();
    if (!v) return;
    document.getElementById("aiOutput").innerHTML = freeTextAnswer(v);
  });
  document.getElementById("aiInput").addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("aiSend").click();
  });

})();
