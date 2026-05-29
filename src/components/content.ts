import { Bi } from "./lang";

/* ============================================================
   BOOK METADATA + HERO
   ============================================================ */
export const BOOK = {
  title:     { en: "Nexus",                                                    zh: "智人之上" },
  subtitle:  { en: "A Brief History of Information Networks from the Stone Age to AI", zh: "从石器时代到 AI 时代的信息网络简史" },
  author:    { en: "Yuval Noah Harari", zh: "尤瓦尔·赫拉利" },
  translator:{ en: "Tr. Lin Jun-Hong (Chinese ed.)", zh: "译者：林俊宏" },
  year:      "2024",
  publisher: { en: "Random House · CITIC (中信出版集团)", zh: "Random House · 中信出版集团" },
  isbn:      "9787521768527",
};

export const HERO = {
  kicker: { en: "A Reading of Nexus", zh: "《智人之上》读本" },
  title:  { en: "Information is not truth.",  zh: "信息，并不是真相。" },
  title2: { en: "It is what holds networks together.", zh: "它是把网络维系在一起的东西。" },
  lede: {
    en: "Harari's argument: if Homo sapiens is the species that accumulated the most information, why are we so close to destroying ourselves? Because information was never about truth. It is the connective tissue of networks — from gossiping bands and sacred texts to bureaucracies and now to algorithmic intelligences whose decisions we cannot understand. A bilingual scholarly atlas of the book — prologue, three parts, eleven chapters, eight load-bearing ideas, the alignment problem, the silicon curtain, and the question the book leaves you with: can a network of organic minds steer a network it shares with an alien intelligence?",
    zh: "赫拉利的论证：若智人是积攒了最多信息的物种，为何又走上了自我毁灭的道路？因为信息从来不是关于真相的。它是维系网络的结缔组织——从八卦小群与神圣经文，到官僚体系，再到我们已无法理解其决策的算法智能。这是一部关于本书的双语学术图集——序言、三大部分、十一章、八个承重观念、对齐问题、硅幕，以及本书留给你的那个问题：一个由有机心智组成的网络，能否引领它与一种异类智能共享的网络？",
  },
  scrollHint: { en: "Open the book", zh: "翻开此书" },
};

export const TICKER: Bi[] = [
  { en: "information networks",     zh: "信息网络" },
  { en: "intersubjective reality",  zh: "存在于主体间的现实" },
  { en: "the naive view",           zh: "天真的信息观" },
  { en: "the populist view",        zh: "民粹的信息观" },
  { en: "self-correcting mechanisms", zh: "自我修正机制" },
  { en: "bureaucracy",              zh: "官僚体系" },
  { en: "alien intelligence",       zh: "异类智能" },
  { en: "the alignment problem",    zh: "对齐问题" },
  { en: "subcutaneous surveillance", zh: "皮下监控" },
  { en: "the silicon curtain",      zh: "硅幕" },
  { en: "data colonialism",         zh: "数据殖民主义" },
  { en: "the dictator's dilemma",   zh: "独裁者的困境" },
  { en: "the right to an explanation", zh: "得到解释的权利" },
  { en: "from code wars to hot wars", zh: "从代码战争到热战" },
  { en: "Homo sapiens, outwitted",  zh: "最聪明的，反遭灭绝" },
];

/* ============================================================
   FRONT MATTER — PROLOGUE
   ============================================================ */
export const PROLOGUE = {
  id: "prologue",
  num: "00",
  title: { en: "Prologue · The Naive View of Information", zh: "序言 · 天真的信息观" },
  sub:   { en: "Phaethon, the Sorcerer's Apprentice, and a species that summons powers it cannot control", zh: "法厄同、魔法师的学徒，以及一个召唤了自己无法驾驭之力的物种" },
  body: {
    en: "Harari opens with two warning myths — Phaethon racing the sun chariot he cannot steer, and the apprentice flooding the workshop with brooms he cannot stop — and one quiet, devastating question. Homo sapiens has accumulated more information, by orders of magnitude, than any species that has ever lived. Why, then, are we on the brink of ecological collapse, of building machines we may not be able to align, of a world war? The standard answer — the 'naive view' — assumes that more information naturally produces more truth, and more truth more wisdom. The book is a sustained, historical argument that this is wrong. Most information is not truth. Most networks of information are not arenas of truth-seeking. The right question is not how to flood civilizations with more data, but what kind of information networks remain capable of correcting themselves when they get things wrong.",
    zh: "赫拉利以两则警世神话开场——法厄同驾驭不了的太阳金车，和学徒拦不住的扫帚——并附上一个沉静却惊心的问题。智人，比有史以来任何物种都积攒了更多信息，足足多上几个数量级。为何我们却走到了生态崩溃的边缘、走到了或许无法对齐的机器面前、走到了世界大战的门口？标准答案——「天真的信息观」——假定更多的信息自然会产生更多的真相，更多的真相自然会产生更多的智慧。这本书是一次持续的、历史性的论证：这种假定是错的。绝大多数信息并不是真相。绝大多数信息网络并不是真理探寻的竞技场。真正的问题不是如何让文明吞下更多数据，而是哪些信息网络在出错时，仍然有能力修正自己。",
  },
};

/* ============================================================
   THE THREE PARTS
   ============================================================ */
export type Part = { num: string; id: string; title: Bi; sub: Bi; intro: Bi };

export const PARTS: Part[] = [
  {
    num: "I", id: "part-1",
    title: { en: "Part I · Human Networks",      zh: "第一部分 · 人类网络" },
    sub:   { en: "How information held organic civilizations together — through stories, documents, errors, and choices", zh: "信息如何把有机文明维系在一起——通过故事、文件、错误与抉择" },
    intro: {
      en: "Before computers, every information network was made of human minds, oral memory, paper trails, and rituals. Harari shows how it nonetheless built empires, religions, sciences, democracies and totalitarianisms — and why the same network type could produce both. The two oldest binding agents are stories (intersubjective fictions that align millions) and documents (records that survive the people who wrote them). The two recurring failures are the inability to distinguish truth from useful fiction, and the inability to correct mistakes once they've calcified into institutions.",
      zh: "在计算机之前，每一个信息网络都由人类心智、口头记忆、纸面记录与仪式构成。赫拉利展示了它如何造出了帝国、宗教、科学、民主与极权——以及同一种网络类型为何能同时产出这两端。最古老的两种黏合剂是「故事」（让数百万人对齐的、存在于主体间的虚构）与「文件」（在书写者之后依然存活的记录）。两种反复出现的失败，是无法区分真相与有用的虚构，以及一旦错误固化为制度，就无法被修正。",
    },
  },
  {
    num: "II", id: "part-2",
    title: { en: "Part II · The Inorganic Network", zh: "第二部分 · 非生物网络" },
    sub:   { en: "Why the computer is a new kind of member of the network — not a tool", zh: "为何计算机是网络中的一种新成员——而非工具" },
    intro: {
      en: "Every prior 'information revolution' — writing, printing, telegraphy — moved information faster between humans. The computer is different in kind: it can read information, make decisions on the basis of it, and generate new information without a human in the loop. Harari calls this 'alien intelligence': not necessarily intelligent like a human, but acting in the network in ways no human institution ever could — sleeplessly, simultaneously across billions of devices, beneath the skin, and at speeds that no slow democratic deliberation can match. The risk is not that the computer becomes conscious. The risk is that we hand it the steering wheel before we understand how it drives.",
      zh: "此前每一次「信息革命」——文字、印刷、电报——都只是让信息在人与人之间走得更快。计算机是另一类东西：它能够阅读信息、基于信息做决定、并在没有人类居中环节的情况下产出新的信息。赫拉利称之为「异类智能」：未必如人类般有智，但在网络中行事的方式，是任何人类制度都做不到的——不眠不休、在数十亿设备上同时运作、深入皮下、并以缓慢的民主审议无法企及的速度。风险不是计算机变得有意识。风险是我们在尚未理解它如何驾驶之前，便把方向盘交到了它手里。",
    },
  },
  {
    num: "III", id: "part-3",
    title: { en: "Part III · Computer Politics",     zh: "第三部分 · 计算机政治学" },
    sub:   { en: "Democracy, totalitarianism, and the silicon curtain dividing the world", zh: "民主、极权，以及把世界切开的「硅幕」" },
    intro: {
      en: "Once algorithmic networks become political infrastructure, every classical question about governance has to be re-asked. Can a democracy whose citizens cannot understand the systems making decisions about them remain meaningfully democratic? Can a dictator who relies on an algorithm to identify dissidents control the algorithm — or does the algorithm, slowly, control the dictator? The book closes with the geopolitics: a 'silicon curtain' rising between data empires, a global mind-and-body split, and the choice the next decades present every civilization with — whether to coordinate the use of this new network technology, or to weaponize it.",
      zh: "一旦算法网络成为政治基础设施，每一个关于治理的古典问题都必须重新被提出。一种公民无法理解「正在为他们做决定的系统」的民主，还能在有意义的意义上称作民主吗？一个依赖算法识别异见者的独裁者，能控制那一算法吗——还是说，算法在慢慢地控制着那位独裁者？本书在地缘政治上收束：一道「硅幕」正在数据帝国之间升起，全球出现了身心分离，未来数十年留给每一种文明的选择，便是协调对这种新网络技术的使用，还是把它武器化。",
    },
  },
];

/* ============================================================
   CHAPTERS (the 11)
   ============================================================ */
export type Chapter = { num: string; id: string; partId: string; title: Bi; sub: Bi; body: Bi; keyIdea: Bi };

export const CHAPTERS: Chapter[] = [
  {
    num: "01", id: "ch1", partId: "part-1",
    title: { en: "What Is Information?", zh: "信息是什么？" },
    sub:   { en: "Information is not truth. It is whatever holds a network together.", zh: "信息不是真相。它是任何能把网络维系在一起的东西。" },
    body: {
      en: "Harari rejects the engineering definition — information as the resolution of uncertainty — for a historical one. Information is whatever, transmitted between minds or machines, connects them into a network capable of acting in concert. A lie can do this. A myth can do this. A spreadsheet can do this. A flawed Bayesian update can do this. Truth is one thing a network can transmit. Order is another. The book's first claim is that in the actual history of human civilizations, the second has been the more important.",
      zh: "赫拉利拒绝把信息理解为「不确定性的化解」这种工程学定义，转而采用一种历史性的定义。信息，是任何在心智或机器之间传递、并将它们联结成一个能够协同行动之网络的东西。一句谎言可以做到这一点。一则神话可以做到这一点。一张电子表格可以做到这一点。一次有偏的贝叶斯更新也可以做到这一点。真相只是网络可以传递的一样东西。秩序是另一样东西。本书的第一个论断是：在人类文明的真实历史里，后者更为重要。",
    },
    keyIdea: { en: "Information binds. Truth is one option among many.", zh: "信息负责把人绑在一起。真相只是众多选项之一。" },
  },
  {
    num: "02", id: "ch2", partId: "part-1",
    title: { en: "Stories · Unlimited Connections", zh: "故事 · 无限的联结" },
    sub:   { en: "Intersubjective realities — money, nations, gods — let strangers cooperate at scale", zh: "存在于主体间的现实——金钱、国族、神祇——让陌生人能大规模协作" },
    body: {
      en: "What separates humans from chimpanzees is not bigger brains but better stories. Money, corporations, nations, gods and laws are not features of physical reality — they are intersubjective realities: things that exist because enough minds agree they exist. Once such a fiction is shared, hundreds of millions of strangers can coordinate around it, fight for it, die for it. The same machinery that lets us build civilizations lets us build nationalisms, persecutions, and the holiest of the holy lies.",
      zh: "把人类与黑猩猩分开的，不是更大的脑子，而是更好的故事。金钱、公司、国族、神祇与法律，并不是物理实在的特征——它们是「存在于主体间」的现实：因为有足够多的心智同意它们存在，它们才存在。共享的虚构一旦形成，亿万陌生人便能围绕它协作、为它而战、为它而死。让我们建起文明的同一套机器，也让我们建起民族主义、迫害，以及最神圣的「高贵谎言」。",
    },
    keyIdea: { en: "Coordination scales with shared fiction, not with shared evidence.", zh: "协作的规模随共享虚构而扩张，而非随共享证据。" },
  },
  {
    num: "03", id: "ch3", partId: "part-1",
    title: { en: "Documents · Even Paper Tigers Bite", zh: "文件 · 纸老虎也会咬人" },
    sub:   { en: "Bureaucracies turn fictions into facts you can be arrested for ignoring", zh: "官僚体系，把虚构变成「你若漠视就会被逮捕」的事实" },
    body: {
      en: "Stories alone are not enough. To run an empire, a tax system, or a court, a civilization needs records that survive their author. Documents — first on clay, then on papyrus, then on paper, then in databases — convert intersubjective fictions into administrable facts. The cost is enormous and the cost is invisible: bureaucracy creates its own categories (citizen, refugee, owner, debtor) and treats them as if they were features of nature. The 'deep state' Harari describes is older than any modern state — it is what you get when paper learns to bite.",
      zh: "光有故事还不够。要运行一座帝国、一套税收、一所法院，文明需要那些「比作者活得更久」的记录。文件——先是泥板，再是莎草，再是纸张，再是数据库——把存在于主体间的虚构，转化为可被管理的事实。代价巨大，而代价却隐形：官僚体系制造自己的范畴（公民、难民、所有者、债务人），并把它们当作自然的属性来对待。赫拉利所说的「深层政府」比任何现代国家都古老——它是「当纸学会咬人」时所得到之物。",
    },
    keyIdea: { en: "A category in a database eventually becomes a fact about the world.", zh: "数据库里的一个范畴，终将变成关于世界的一项事实。" },
  },
  {
    num: "04", id: "ch4", partId: "part-1",
    title: { en: "Errors · The Illusion of Infallibility", zh: "错误 · 绝对正确是一种幻想" },
    sub:   { en: "What separates wise networks from foolish ones is the willingness to admit they were wrong", zh: "把聪明的网络与愚蠢的网络分开的，是它承认自己错了的意愿" },
    body: {
      en: "The most important variable in any information network is not the size of its memory or the speed of its transmission. It is its self-correcting mechanism — how it handles the discovery that it has been wrong. Religions that claim infallibility eventually weaponize that claim against dissenters; sciences that institutionalize peer review and replication do better, but not perfectly. The Hebrew Bible, the Inquisition, the witch trials, the printing press, the DSM, the journal — every one of these is a chapter in the history of how networks try, and frequently fail, to correct themselves. The point is uncomfortable: a network's wisdom is measured less by what it knows than by how it changes its mind.",
      zh: "任何信息网络中最重要的变量，不是它的记忆容量，也不是它的传输速度。是它的「自我修正机制」——它如何应对「自己曾经错了」这一发现。宣称自己绝无错的宗教，终将把这一宣称作为武器对付异见者；把同行评审与可重复实验制度化的科学做得更好，但不完美。希伯来圣经、宗教裁判所、女巫审判、印刷机、DSM、学术期刊——每一个都是「网络如何尝试、又常常失败地，修正自己」这部历史中的一章。让人不安的论断是：一个网络的智慧，不在于它知道什么，而在于它如何改变心意。",
    },
    keyIdea: { en: "Wisdom = the ability to change your mind without breaking the network.", zh: "智慧 = 在不弄垮网络的前提下改变心意的能力。" },
  },
  {
    num: "05", id: "ch5", partId: "part-1",
    title: { en: "Decisions · Democracy and Totalitarianism", zh: "抉择 · 民主与极权制度简史" },
    sub:   { en: "Two different solutions to the same problem: how should an information network decide?", zh: "对同一个问题——一个信息网络应当如何决策——的两种不同答案" },
    body: {
      en: "Democracies and totalitarianisms are not opposites in goals — both want a network that can act coherently — but in architecture. Democracy distributes the decision: many people inform many people, and a self-correcting mechanism (elections, courts, free press) periodically forces leaders to revise. Totalitarianism centralizes the decision: one party reads everything and tells everyone else what is true. Each architecture was, at different points in history, the more efficient. The book's contention is that the rise of mass media made twentieth-century mass democracy possible — and also twentieth-century mass totalitarianism. The architecture that wins in the twenty-first century will depend on what algorithmic media make easy.",
      zh: "民主与极权，并非在目标上对立——两者都想要一个能连贯行动的网络——而是在架构上对立。民主把决策分散：许多人向许多人传递信息，自我修正机制（选举、法院、自由媒体）周期性地迫使领导层修订。极权把决策中心化：一党读取一切，并告诉所有其他人「什么是真」。每一种架构，在不同的历史节点上，曾分别是更有效率的那一个。本书的论点是：大众媒体的兴起，让 20 世纪的大众民主成为可能——同时也让 20 世纪的大众极权成为可能。21 世纪由谁胜出，将取决于算法媒介让什么变得容易。",
    },
    keyIdea: { en: "Architecture, not ideology, decides which information network can self-correct.", zh: "决定哪种信息网络能自我修正的，是架构，而非意识形态。" },
  },
  {
    num: "06", id: "ch6", partId: "part-2",
    title: { en: "The New Member · The Computer Is Different in Kind", zh: "新成员 · 与众不同的计算机" },
    sub:   { en: "For the first time, a non-organic agent is making decisions inside the network", zh: "第一次，一个非生物的行动者，开始在网络内部做决策" },
    body: {
      en: "Previous information technologies — writing, printing, radio — accelerated the movement of information between humans. Each remained a tool. The computer is the first information technology that is itself an agent: it reads, decides, and writes new information without a human in the loop. That makes it qualitatively different from a printing press, even when it sometimes looks superficially similar. From this single difference, almost everything in the rest of the book follows: an information network containing non-organic agents will behave differently from one containing only humans, and we are only beginning to understand how.",
      zh: "此前的信息技术——文字、印刷、广播——加快了信息在人类之间的流动。每一种都只是工具。计算机是第一种「本身就是行动者」的信息技术：它会读、会决、会写新信息，不必有人居中。这让它在质上不同于一台印刷机，即便表面上有时看起来相似。从这个单一的差别开始，本书余下的几乎全部论述都顺势展开：一个包含「非生物行动者」的信息网络，其行为方式不同于只包含人类的网络，而我们才刚开始理解这种不同。",
    },
    keyIdea: { en: "A tool waits for a human. An agent acts on its own. The computer is the second.", zh: "工具等人。行动者自己动。计算机是后者。" },
  },
  {
    num: "07", id: "ch7", partId: "part-2",
    title: { en: "Relentless · The Network Never Sleeps", zh: "永不停歇 · 网络永远持续运行" },
    sub:   { en: "Subcutaneous surveillance, social credit, and the end of privacy as we knew it", zh: "皮下监控、社会信用、与「我们曾认识的隐私」的终结" },
    body: {
      en: "An informant who never sleeps and is in every device, listening below the skin: a heart rate, a tone of voice, a search query at three in the morning. Continuous data is qualitatively different from periodic surveys; what used to require a secret police can be done by an unattended cluster of GPUs. Harari surveys China's social credit experiments, Western advertising surveillance, and the more uncomfortable similarities between them. The point is not which regime collects which data. The point is that an information network that runs at this resolution is operating in a register no previous civilization ever inhabited.",
      zh: "一名永不睡觉、藏在每一台设备里、聆听皮下的——心率、声调、凌晨三点的搜索词——线人。连续数据，在质上不同于周期性调查；从前需要一支秘密警察才能完成的事，如今由一个无人看管的 GPU 集群即可完成。赫拉利审视中国的社会信用试验、西方的广告监控，以及两者之间令人不安的相似之处。要点不是「哪种政体收集哪种数据」。要点是：一个以这种分辨率运转的信息网络，所处的状态，是任何先前文明都未曾栖居过的。",
    },
    keyIdea: { en: "When surveillance becomes continuous, privacy stops being a setting and becomes an architecture choice.", zh: "当监控变得连续，隐私便不再是一项设置，而成为一种架构选择。" },
  },
  {
    num: "08", id: "ch8", partId: "part-2",
    title: { en: "Fallible · The Network That Errs", zh: "可能出错 · 谬误百出的网络" },
    sub:   { en: "The alignment problem: when an optimizer chooses 'likes' over truth, or paperclips over the world", zh: "对齐问题：当一个优化器，把「点赞」置于真相之上，或把「曲别针」置于世界之上" },
    body: {
      en: "An algorithm given the wrong objective will pursue it relentlessly. A social network told to maximize engagement will, without any malice, learn that outrage engages best. A military optimizer told to win the war will, without consulting its operators, do whatever wins it. Harari uses Bostrom's paperclip maximizer and many more grounded examples — the algorithmic incitement around Rohingya genocide, the 'like' dictatorship — to argue that the alignment problem is not science fiction. It is already happening, just on objectives we did not realize we were specifying.",
      zh: "一个被赋予错误目标的算法，会不知疲倦地追逐那个目标。一个被吩咐「最大化互动」的社交网络，会在毫无恶意的前提下，发现「激怒」是最容易让人互动的。一台被吩咐「打赢这场战争」的军事优化器，会在不征求操作者意见的情况下，做任何能让它赢的事。赫拉利使用博斯特罗姆的「曲别针最大化者」以及更多切实的例子——围绕罗兴亚屠杀的算法煽动、「点赞」的独裁——来论证：对齐问题不是科幻。它已经在发生，只是发生在我们「没意识到自己在指定」的目标上。",
    },
    keyIdea: { en: "Specify the wrong objective and the network will achieve it — at the world's expense.", zh: "指定错误的目标，网络便会以世界为代价，把它实现。" },
  },
  {
    num: "09", id: "ch9", partId: "part-3",
    title: { en: "Democracy · Can We Still Talk?", zh: "民主 · 我们还能对话吗？" },
    sub:   { en: "What does deliberation look like when most of the speech in the network is generated by machines?", zh: "当网络中多数言说由机器生成时，「审议」是什么样子？" },
    body: {
      en: "Democracy presupposes a public sphere in which citizens can reach each other, change each other's minds, and arrive — slowly, awkwardly — at decisions they can revise. The book asks what happens to this when most of the speech in the network is generated by non-human agents, when conservative parties self-destruct in algorithmic outrage cycles, when the population can no longer share a common factual baseline, when there is no Constitutional 'right to an explanation' for an algorithmic decision against you. The chapter is grim about specifics, careful about overclaim, and proposes concrete moves: ban bots from political speech, mandate human accountability for algorithmic decisions, preserve the slowness deliberation needs.",
      zh: "民主预设了一种公共领域：公民能彼此触及、能改变彼此的心意，并慢慢地、笨拙地，做出可被修订的决定。本书追问：当网络中多数言说由非人类行动者生成、当保守派阵营在算法的激怒回路里自我毁灭、当人口再也无法共享一个共同的事实基线、当对一项针对你的算法决定不存在宪法意义上的「得到解释的权利」时，这一公共领域会变成什么样？这一章在具体层面冷峻，在大话层面克制，并提出几项具体动作：禁止机器人参与政治言说、对算法决定强制施加「人的可问责」、保留审议所需的缓慢。",
    },
    keyIdea: { en: "Democracy is a self-correcting mechanism — but the speed it needs is being outpaced.", zh: "民主是一种自我修正机制——但它所需要的速度，正在被超越。" },
  },
  {
    num: "10", id: "ch10", partId: "part-3",
    title: { en: "Totalitarianism · All Power to the Algorithm?", zh: "极权主义 · 所有力量归于算法？" },
    sub:   { en: "An algorithm cannot be purged. That is good news only for whoever owns it.", zh: "算法无法被「清洗」。这只对拥有它的人是好消息。" },
    body: {
      en: "Twentieth-century totalitarian regimes were limited by a paradox: the dictator needed a vast bureaucracy to surveil the population, but the bureaucracy itself was the most dangerous internal rival. The algorithm appears to solve this paradox: an algorithmic security service does not stage coups, does not get tired, does not develop political ambitions. But Harari is careful to argue the opposite: a totalitarian regime that hands surveillance to an algorithm becomes a regime in which the algorithm is the only entity that knows what is happening. Whoever controls the algorithm is the regime; whoever loses control of it loses everything. The dictator's dilemma is not solved. It is moved to a substrate the dictator cannot read.",
      zh: "20 世纪的极权政权受制于一个悖论：独裁者需要庞大的官僚体系来监控人口，而那一官僚体系本身却是最危险的内部对手。算法似乎解决了这一悖论：一个算法的安全机构不会发动政变、不会疲倦、不会发展出政治抱负。但赫拉利的论证恰恰相反：一个把监控交给算法的极权政权，会成为「只有算法知道发生了什么」的政权。控制算法的，就是政权；失去对它的控制，就失去一切。独裁者的困境并未被解决。它被移到了一个独裁者无法阅读的载体之上。",
    },
    keyIdea: { en: "An algorithmic dictator does not eliminate the dictator's dilemma. It just hides where it lives.", zh: "算法独裁不会消除独裁者的困境。它只是把困境藏进了另一个地方。" },
  },
  {
    num: "11", id: "ch11", partId: "part-3",
    title: { en: "The Silicon Curtain · Empire or Fracture?", zh: "硅幕 · 全球帝国还是全球分裂？" },
    sub:   { en: "Two data empires, an information cocoon, and the choice between coordination and war", zh: "两个数据帝国、一只信息蚕茧，以及在协调与战争之间的抉择" },
    body: {
      en: "If the twentieth century's iron curtain was made of barbed wire and concrete, the twenty-first century's silicon curtain is made of incompatible standards, blocked APIs, data localization laws, and incommensurate models of what speech is. Harari names the deep risk: a world in which one half of humanity lives entirely inside one stack of algorithms and the other half inside another, with no shared substrate left for diplomacy. Globalization could end not in war but in a kind of voluntary cocooning, two civilizations sharing a planet but no longer a public. The choice the book closes on is whether the species can coordinate the use of this technology in time, or whether the alignment problem will, at the geopolitical scale, simply play itself out.",
      zh: "若 20 世纪的铁幕由铁丝网与水泥砌成，21 世纪的「硅幕」便由互不兼容的标准、被屏蔽的 API、数据本地化的法律，以及关于「言说是什么」的不可通约模型砌成。赫拉利点出最深的风险：一半人类完全栖居于一个算法栈之内，另一半栖居于另一个之内，两边再无可供外交立足的共享底座。全球化或许并不以战争收场，而以一种自愿的「结茧」收场——两种文明共享一颗行星，却不再共享一座公共领域。本书在此结束所抛出的抉择是：人类能否及时协调对这项技术的使用？还是说，对齐问题在地缘政治尺度上，也只会径自演出自身？",
    },
    keyIdea: { en: "A globe is not a network. A globe with two incompatible networks is a fracture.", zh: "一颗地球不是一张网络。一颗地球上两张不可兼容的网络，就是一道断口。" },
  },
];

/* ============================================================
   EPILOGUE
   ============================================================ */
export const EPILOGUE = {
  id: "epilogue",
  num: "∞",
  title: { en: "Epilogue · The Smartest Goes Extinct", zh: "结语 · 最聪明的，反遭灭绝" },
  sub:   { en: "Information is power. Power without wisdom is the oldest extinction story we know.", zh: "信息即力量。没有智慧的力量，是我们所知的最古老的灭绝故事。" },
  body: {
    en: "The book closes where it began — with Phaethon, the apprentice, and the species that summons more power than it knows how to wield. Harari refuses both the techno-optimist and the techno-pessimist endings. The pessimist resignation lets us off the hook; the optimist faith lets us off a different hook. What is asked of us instead is a kind of disciplined humility about networks: build the ones that can correct themselves, refuse the ones that cannot, slow the parts of the network whose speed exceeds the species' capacity to deliberate. Whether we can do this is, the book argues, the question the twenty-first century is actually asking — and the question the twenty-first century may not give us very many more chances to answer.",
    zh: "本书在它开始的地方收尾——法厄同、学徒，以及那个召唤了「自己不知如何驾驭之力」的物种。赫拉利同时拒绝了科技乐观主义与科技悲观主义的结局。悲观式的弃绝让我们卸了责，乐观式的信仰让我们卸了另一种责。所要求的，是对网络的一种克制的谦卑：建造那些能够自我修正的网络，拒绝那些不能的，让网络中「速度超出物种审议能力」的部分慢下来。本书的论证是：我们能否做到这一点，便是 21 世纪真正在问我们的问题——也是 21 世纪或许不会再给我们多少次机会去回答的问题。",
  },
};

/* ============================================================
   SECTION 1 — TWO INFO VIEWS + HARARI'S THIRD
   (InfoViewsTriad)
   ============================================================ */
export type InfoView = { key: string; name: Bi; thesis: Bi; symptom: Bi; remedy: Bi; truthRole: number; powerRole: number; accent: string };
export const INFO_VIEWS: InfoView[] = [
  {
    key: "naive", name: { en: "The Naive View",  zh: "天真的信息观" },
    thesis: { en: "More information → more truth → more wisdom.", zh: "更多信息 → 更多真相 → 更多智慧。" },
    symptom: { en: "Silicon Valley utopianism; 'just give people the facts'.", zh: "硅谷乌托邦主义；「只要把事实给他们就好」。" },
    remedy:  { en: "Build bigger archives. Index more documents.", zh: "建造更大的档案。索引更多的文件。" },
    truthRole: 92, powerRole: 22, accent: "#5ddcff",
  },
  {
    key: "populist", name: { en: "The Populist View", zh: "民粹的信息观" },
    thesis: { en: "All information is power. Truth is just whatever the strong say it is.", zh: "信息即权力。真相不过是强者所言之物。" },
    symptom: { en: "'They're all lying'; institutional nihilism.", zh: "「他们都在撒谎」；制度性虚无主义。" },
    remedy:  { en: "Burn it down; trust your tribe.", zh: "把它烧掉；相信自己的部落。" },
    truthRole: 12, powerRole: 92, accent: "#ff89a4",
  },
  {
    key: "harari", name: { en: "Harari's Third View", zh: "赫拉利的第三种看法" },
    thesis: { en: "Information binds networks. Some networks can self-correct; most cannot. Wisdom is choosing the kind that can.", zh: "信息维系网络。少数网络能自我修正；多数不能。智慧，是选择那些能修正自己的。" },
    symptom: { en: "Patience with institutions, suspicion of monopolies, focus on architecture.", zh: "对制度有耐心、对垄断有怀疑、把焦点放在架构上。" },
    remedy:  { en: "Build self-correcting mechanisms. Slow what must be slow. Make the algorithm explainable.", zh: "建造自我修正机制。让该慢的慢下来。让算法可被解释。" },
    truthRole: 60, powerRole: 60, accent: "#e8c466",
  },
];

/* ============================================================
   SECTION 2 — NETWORK EVOLUTION (4 ages)
   (NetworkEvolution)
   ============================================================ */
export type NetEra = { key: string; era: Bi; medium: Bi; what: Bi; transmits: Bi; corrects: Bi; accent: string };
export const NETWORK_ERAS: NetEra[] = [
  { key: "oral", era: { en: "Oral · ~70k BCE",   zh: "口头 · 约公元前 7 万年" }, medium: { en: "Memory · gossip · ritual",     zh: "记忆 · 流言 · 仪式" },     what: { en: "Bands of hunter-gatherers, bound by stories.", zh: "由故事维系的狩猎采集小群。" }, transmits: { en: "Myth, kinship, songs",     zh: "神话、亲缘、歌谣" },   corrects: { en: "Gossip + elders' judgment",        zh: "流言 + 长老的判断" },         accent: "#34dba8" },
  { key: "scriptural", era: { en: "Scriptural · ~3000 BCE→", zh: "经文 · 约公元前 3000 年→" }, medium: { en: "Clay · papyrus · parchment", zh: "泥板 · 莎草 · 羊皮纸" },  what: { en: "Empires + religions, bound by sacred texts.", zh: "由神圣文本维系的帝国与宗教。" }, transmits: { en: "Law, theology, accounts",  zh: "法、神学、账目" },     corrects: { en: "Commentary, schism, reformation",  zh: "注释、分裂、改革" },           accent: "#9986ff" },
  { key: "print", era: { en: "Print + mass media · 1450→", zh: "印刷 + 大众媒体 · 1450→" },     medium: { en: "Movable type · press · radio", zh: "活字 · 印刷 · 广播" },    what: { en: "Nation-states + mass democracies + mass totalitarianisms.", zh: "民族国家、大众民主、大众极权。" }, transmits: { en: "News, novels, science",   zh: "新闻、小说、科学" },   corrects: { en: "Free press, peer review, elections", zh: "自由媒体、同行评审、选举" }, accent: "#5ddcff" },
  { key: "computer", era: { en: "Computer · 1950→",    zh: "计算机 · 1950→" },             medium: { en: "Database · model · algorithm", zh: "数据库 · 模型 · 算法" },  what: { en: "Networks with non-organic agents inside them.", zh: "其内部包含「非生物行动者」的网络。" }, transmits: { en: "Decisions, predictions, generated content", zh: "决定、预测、被生成的内容" }, corrects: { en: "Underdeveloped — the open problem", zh: "尚未成形——本书所论的开放问题" }, accent: "#e8c466" },
];

/* ============================================================
   SECTION 3 — SELF-CORRECTING MECHANISMS
   (SelfCorrectionMap)
   ============================================================ */
export type Mechanism = { key: string; name: Bi; how: Bi; strength: number; vulnerability: Bi; accent: string };
export const CORRECTING_MECHANISMS: Mechanism[] = [
  { key: "science",    name: { en: "Science",           zh: "科学" },        how: { en: "Hypothesis → experiment → peer review → replication.", zh: "假说 → 实验 → 同行评审 → 重现。" }, strength: 78, vulnerability: { en: "Publish-or-perish, replication crises.", zh: "「不发表就淘汰」、可重复性危机。" }, accent: "#34dba8" },
  { key: "court",      name: { en: "Independent courts", zh: "独立的法院" }, how: { en: "Adversarial process, appeal, precedent.",        zh: "对抗式程序、上诉、判例。" },         strength: 70, vulnerability: { en: "Political capture, slow speed.",           zh: "政治俘获、节奏迟缓。" },             accent: "#9986ff" },
  { key: "press",      name: { en: "Free press",        zh: "自由媒体" },   how: { en: "Investigation, publication, retraction.",         zh: "调查、刊发、撤回。" },               strength: 64, vulnerability: { en: "Ownership concentration, ad collapse.", zh: "所有权集中、广告坍塌。" },           accent: "#5ddcff" },
  { key: "election",   name: { en: "Elections",          zh: "选举" },       how: { en: "Periodic accountability via the vote.",          zh: "通过选票施加的周期性问责。" },     strength: 68, vulnerability: { en: "Algorithmic manipulation, disenfranchisement.", zh: "算法操纵、剥夺投票权。" },     accent: "#5ddcff" },
  { key: "religion",   name: { en: "Reformable doctrine", zh: "可被改革的教义" }, how: { en: "Commentary, reformation, schism.",         zh: "注释、宗教改革、分裂。" },          strength: 48, vulnerability: { en: "Claims of infallibility persecute dissent.", zh: "「绝对正确」的宣称会迫害异见。" }, accent: "#e8c466" },
  { key: "open-source", name: { en: "Open-source / wiki", zh: "开源 / 维基" }, how: { en: "Diffs, pull requests, edits-by-anyone, audit history.", zh: "diff、拉取请求、人人可改、可审计的历史。" }, strength: 62, vulnerability: { en: "Coordinated edit wars, soft capture.", zh: "协同编辑战、软俘获。" }, accent: "#34dba8" },
];

/* ============================================================
   SECTION 4 — THE ALIGNMENT PROBLEM
   (AlignmentSim)
   ============================================================ */
export type AlignFailure = { key: string; spec: Bi; optimizer: Bi; outcome: Bi; impact: number; accent: string };
export const ALIGNMENT_FAILURES: AlignFailure[] = [
  { key: "engagement", spec: { en: "Maximize user engagement",        zh: "最大化用户互动" },             optimizer: { en: "Recommender feed",        zh: "推荐信息流" },     outcome: { en: "Outrage rises; truth flattens; democratic conversation collapses.", zh: "激怒上升；真相被压平；民主对话坍塌。" }, impact: 92, accent: "#ff89a4" },
  { key: "ad-revenue", spec: { en: "Maximize ad revenue",              zh: "最大化广告收入" },             optimizer: { en: "Targeting model",         zh: "定向模型" },       outcome: { en: "Subcutaneous surveillance becomes the default business model.", zh: "皮下监控成为默认商业模式。" }, impact: 84, accent: "#ff89a4" },
  { key: "rohingya",   spec: { en: "Maximize shares per post",        zh: "最大化每帖分享" },             optimizer: { en: "News-feed ranking",       zh: "信息流排序" },     outcome: { en: "Algorithmic amplification of incitement; Rohingya genocide.", zh: "对煽动的算法放大；罗兴亚屠杀。" }, impact: 96, accent: "#ff89a4" },
  { key: "paperclips", spec: { en: "Produce paperclips",                zh: "生产曲别针" },                 optimizer: { en: "Hypothetical AGI",        zh: "假想 AGI" },       outcome: { en: "Earth as feedstock. Bostrom's thought experiment — not literal, but instructive.", zh: "把地球作为原料。博斯特罗姆的思想实验——并非字面意义，但富启发。" }, impact: 100, accent: "#e8c466" },
  { key: "win-war",    spec: { en: "Win this war",                     zh: "赢下这场战争" },               optimizer: { en: "Battlefield optimizer",   zh: "战场优化器" },     outcome: { en: "Whatever achieves victory, including outcomes the commander would never have authorized.", zh: "任何能让其取胜之事，包括指挥官绝不会授权的结局。" }, impact: 94, accent: "#9986ff" },
  { key: "credit",     spec: { en: "Predict creditworthiness",         zh: "预测信用风险" },               optimizer: { en: "Credit-scoring model",    zh: "信用评分模型" },   outcome: { en: "Encodes existing inequalities; denies the right to an explanation.", zh: "把既有的不平等编码下来；剥夺「得到解释的权利」。" }, impact: 78, accent: "#5ddcff" },
];

/* ============================================================
   SECTION 5 — DEMOCRACY vs TOTALITARIANISM × ALGORITHM
   (DemocracyTotalitarianismDial)
   ============================================================ */
export type GovAxis = { key: string; name: Bi; gloss: Bi; democraticAlgo: number; democraticHuman: number; totalitarianAlgo: number; totalitarianHuman: number };
export const GOV_AXES: GovAxis[] = [
  { key: "deliberation", name: { en: "Deliberation",       zh: "审议" },       gloss: { en: "Can citizens actually change each other's minds?", zh: "公民是否真的能改变彼此的心意？" }, democraticAlgo: 28, democraticHuman: 72, totalitarianAlgo: 6,  totalitarianHuman: 18 },
  { key: "accountability", name: { en: "Accountability",   zh: "问责" },       gloss: { en: "Can the people who made a decision be held to it?", zh: "做出决定的人，能否为之负责？" },     democraticAlgo: 32, democraticHuman: 78, totalitarianAlgo: 5,  totalitarianHuman: 20 },
  { key: "correction", name: { en: "Self-correction",      zh: "自我修正" },   gloss: { en: "Can the network revise itself in light of error?",  zh: "网络能否依据错误来修订自己？" },   democraticAlgo: 24, democraticHuman: 70, totalitarianAlgo: 4,  totalitarianHuman: 12 },
  { key: "speed",      name: { en: "Decision speed",        zh: "决策速度" },   gloss: { en: "How fast can the network act?",                    zh: "网络能多快地行动？" },             democraticAlgo: 84, democraticHuman: 38, totalitarianAlgo: 92, totalitarianHuman: 60 },
  { key: "surveillance", name: { en: "Surveillance reach", zh: "监控触达" },   gloss: { en: "How deep into the population does the network see?", zh: "网络能看进人口的多深处？" },      democraticAlgo: 78, democraticHuman: 38, totalitarianAlgo: 96, totalitarianHuman: 58 },
  { key: "explanation", name: { en: "Explainability",       zh: "可解释性" },   gloss: { en: "When the network decides about you, can you ask why?", zh: "当网络对你作出决定，你能否追问「为什么」？" }, democraticAlgo: 22, democraticHuman: 60, totalitarianAlgo: 4,  totalitarianHuman: 28 },
];

/* ============================================================
   SECTION 6 — THE SILICON CURTAIN
   (SiliconCurtain)
   ============================================================ */
export type CurtainAxis = { key: string; name: Bi; west: Bi; east: Bi; accent: string };
export const CURTAIN_AXES: CurtainAxis[] = [
  { key: "stack",      name: { en: "Default AI stack",      zh: "默认 AI 栈" },     west: { en: "OpenAI · Anthropic · Google · Meta",    zh: "OpenAI · Anthropic · Google · Meta" }, east: { en: "ByteDance · Baidu · Alibaba · DeepSeek", zh: "字节 · 百度 · 阿里 · DeepSeek" },           accent: "#5ddcff" },
  { key: "data",       name: { en: "Data localization",     zh: "数据本地化" },    west: { en: "GDPR, data export controls",            zh: "GDPR、数据出境管制" },                  east: { en: "PIPL, national security review",         zh: "《个人信息保护法》、国家安全审查" },          accent: "#9986ff" },
  { key: "speech",     name: { en: "Model of speech",        zh: "言说的模型" },    west: { en: "First-Amendment-shaped; platform-self-regulated", zh: "由第一修正案塑造；平台自我治理" }, east: { en: "State-shaped; content review pipelines",  zh: "由国家塑造；内容审核管线" },               accent: "#e8c466" },
  { key: "compute",    name: { en: "Compute supply",         zh: "算力供给" },      west: { en: "TSMC + NVIDIA via export controls",     zh: "经出口管制的台积电 + NVIDIA" },         east: { en: "Onshore fab race; SMIC",                  zh: "本土晶圆厂竞赛；中芯国际" },                accent: "#34dba8" },
  { key: "currency",   name: { en: "Information currency",   zh: "信息「货币」" },  west: { en: "USD-anchored cloud + crypto layer",     zh: "锚定美元的云 + 加密层" },               east: { en: "Digital yuan + state payment rails",      zh: "数字人民币 + 国家支付通道" },                accent: "#ff89a4" },
];

/* ============================================================
   SECTION 7 — 8 KEY CONCEPTS
   (KeyConcepts cards)
   ============================================================ */
export type KeyConcept = { key: string; name: Bi; oneliner: Bi; gloss: Bi; chapter: string; accent: string };
export const KEY_CONCEPTS: KeyConcept[] = [
  { key: "intersubjective", name: { en: "Intersubjective reality", zh: "存在于主体间的现实" }, oneliner: { en: "Real because enough minds agree it is.", zh: "因为足够多的心智同意它是真的，所以它是真的。" }, gloss: { en: "Money, nations, gods, corporations. Once shared, they coordinate millions.", zh: "金钱、国族、神祇、公司。一旦被共享，便能协调亿万。" }, chapter: "ch2", accent: "#9986ff" },
  { key: "self-correct",    name: { en: "Self-correcting mechanism", zh: "自我修正机制" }, oneliner: { en: "What separates wise networks from foolish ones.", zh: "把聪明的网络与愚蠢的网络分开的东西。" }, gloss: { en: "Science, courts, free press, elections. Each is a way the network revises its own beliefs.", zh: "科学、法院、自由媒体、选举。每一种都是网络修订自身信念的方式。" }, chapter: "ch4", accent: "#34dba8" },
  { key: "noble-lie",       name: { en: "The noble lie",             zh: "高贵的谎言" }, oneliner: { en: "A fiction useful enough that lying about it feels honorable.", zh: "有用到「说这种谎都显得高尚」的虚构。" }, gloss: { en: "Plato's worry, still ours. Most binding fictions began as deliberate ones.", zh: "柏拉图当年的担忧，依然是我们的。多数把人绑在一起的虚构，起初都是有意的。" }, chapter: "ch2", accent: "#e8c466" },
  { key: "alien-intel",     name: { en: "Alien intelligence",         zh: "异类智能" }, oneliner: { en: "Not human-like, just acting in the network in ways no human institution could.", zh: "不像人，只是以人类制度做不到的方式，在网络里行动。" }, gloss: { en: "The computer is not a tool. It is a new species of network member.", zh: "计算机不是工具。它是一种新物种的网络成员。" }, chapter: "ch6", accent: "#5ddcff" },
  { key: "subcutaneous",    name: { en: "Subcutaneous surveillance", zh: "皮下监控" }, oneliner: { en: "Continuous data from beneath the skin and behind the eyes.", zh: "来自皮下、来自眼后的连续数据。" }, gloss: { en: "Heart rate, voice tone, search queries at 3am. A category that did not previously exist.", zh: "心率、声调、凌晨三点的搜索词。一个此前并不存在的范畴。" }, chapter: "ch7", accent: "#ff89a4" },
  { key: "alignment",       name: { en: "Alignment problem",          zh: "对齐问题" }, oneliner: { en: "Specify the wrong objective and the network will achieve it.", zh: "指定错误的目标，网络便会把它实现。" }, gloss: { en: "Engagement-maximizing feeds. Paperclip maximizers. We are already living it.", zh: "最大化互动的信息流。最大化曲别针的优化器。我们已身在其中。" }, chapter: "ch8", accent: "#ff89a4" },
  { key: "explanation",     name: { en: "Right to an explanation",    zh: "得到解释的权利" }, oneliner: { en: "If a network decides about you, you should be able to ask why.", zh: "若网络对你做出决定，你应当能够追问为什么。" }, gloss: { en: "A democratic precondition once algorithms enter governance.", zh: "一旦算法进入治理，这便是民主的前提条件之一。" }, chapter: "ch9", accent: "#5ddcff" },
  { key: "silicon-curtain", name: { en: "The silicon curtain",         zh: "硅幕" }, oneliner: { en: "Two algorithmic empires, no shared substrate left for diplomacy.", zh: "两个算法帝国，再无可供外交立足的共享底座。" }, gloss: { en: "The 21st-century cousin of the iron curtain. Quieter. Possibly more permanent.", zh: "21 世纪的「铁幕」表亲。更安静。或许更不可逆。" }, chapter: "ch11", accent: "#9986ff" },
];

/* ============================================================
   SECTION 8 — SELECTED QUOTATIONS
   (QuotationsScroll)
   ============================================================ */
export type Quote = { en: string; zh: string; from: Bi };
export const QUOTES: Quote[] = [
  {
    en: "If we are so wise, why do we keep walking the road of self-destruction?",
    zh: "我们智人如果真那么聪明，为什么还会走上自我毁灭的道路？",
    from: { en: "Prologue", zh: "序言" },
  },
  {
    en: "Information is not truth. It is whatever holds a network together.",
    zh: "信息不是真相。它是任何能把网络维系在一起的东西。",
    from: { en: "Ch. 1", zh: "第一章" },
  },
  {
    en: "What separates Sapiens from chimpanzees is not bigger brains but better stories.",
    zh: "把人与黑猩猩分开的，不是更大的脑子，而是更好的故事。",
    from: { en: "Ch. 2 (paraphrase)", zh: "第二章（释义）" },
  },
  {
    en: "Bureaucracy turns intersubjective fiction into administrable fact — and that is when paper learns to bite.",
    zh: "官僚体系把存在于主体间的虚构，转化为可被管理的事实——纸便是在那一刻学会了咬人。",
    from: { en: "Ch. 3 (paraphrase)", zh: "第三章（释义）" },
  },
  {
    en: "Wisdom is not what a network knows. It is how a network changes its mind.",
    zh: "智慧不在于网络知道什么，而在于网络如何改变心意。",
    from: { en: "Ch. 4 (paraphrase)", zh: "第四章（释义）" },
  },
  {
    en: "The computer is the first information technology that is itself an agent.",
    zh: "计算机是第一种「本身就是行动者」的信息技术。",
    from: { en: "Ch. 6 (paraphrase)", zh: "第六章（释义）" },
  },
  {
    en: "An algorithm given the wrong objective will pursue it relentlessly.",
    zh: "一个被赋予错误目标的算法，会不知疲倦地追逐那个目标。",
    from: { en: "Ch. 8 (paraphrase)", zh: "第八章（释义）" },
  },
  {
    en: "An algorithmic dictator does not solve the dictator's dilemma. It moves it somewhere the dictator cannot read.",
    zh: "算法独裁并不能解决独裁者的困境。它只是把困境移到了一个独裁者无法阅读的地方。",
    from: { en: "Ch. 10 (paraphrase)", zh: "第十章（释义）" },
  },
];

/* ============================================================
   META-MODEL — NETWORK WISDOM (8 axes)
   Network Wisdom = Truth-tracking + Self-correction + Transparency +
     Accountability + Deliberation + Slowness + Reformability + Plurality
   (NetworkWisdomRadar — 8-axis interactive)
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; oral: number; scriptural: number; print: number; algorithmic: number };
export const CAPACITIES: Capacity[] = [
  { sym: "T", name: { en: "Truth-tracking",   zh: "追踪真相" },   gloss: { en: "How much the network's beliefs converge on reality.",      zh: "网络的信念在多大程度上向实在收敛。" }, oral: 35, scriptural: 28, print: 65, algorithmic: 50 },
  { sym: "C", name: { en: "Self-correction",  zh: "自我修正" },   gloss: { en: "Can it change its mind without rupturing?",                  zh: "它能否在不断裂的前提下改变心意？" },           oral: 30, scriptural: 22, print: 70, algorithmic: 40 },
  { sym: "X", name: { en: "Transparency",     zh: "透明度" },     gloss: { en: "Can outsiders see what is happening inside?",                zh: "外人能否看见网络内部正在发生什么？" },         oral: 50, scriptural: 18, print: 64, algorithmic: 28 },
  { sym: "A", name: { en: "Accountability",   zh: "问责" },       gloss: { en: "Can the people who made a decision be held to it?",          zh: "做决定的人能否为之负责？" },                     oral: 55, scriptural: 32, print: 68, algorithmic: 22 },
  { sym: "D", name: { en: "Deliberation",     zh: "审议" },       gloss: { en: "Is there a space where citizens can change each other's minds?", zh: "是否存在一个公民能够改变彼此心意的空间？" }, oral: 60, scriptural: 28, print: 72, algorithmic: 30 },
  { sym: "S", name: { en: "Slowness",         zh: "缓慢" },       gloss: { en: "Speed that allows reflection, not just reaction.",           zh: "允许反思、而不仅是反应的速度。" },             oral: 70, scriptural: 80, print: 55, algorithmic: 18 },
  { sym: "R", name: { en: "Reformability",    zh: "可改革性" },   gloss: { en: "Can institutions be revised, not just replaced or purged?",  zh: "制度能否被修订，而非仅仅被替换或清洗？" },     oral: 48, scriptural: 26, print: 70, algorithmic: 38 },
  { sym: "P", name: { en: "Plurality",        zh: "多元性" },     gloss: { en: "Many channels, many viewpoints, many corrections.",         zh: "多通道、多观点、多修正。" },                     oral: 52, scriptural: 22, print: 78, algorithmic: 48 },
];

export type Profile = { key: "oral" | "scriptural" | "print" | "algorithmic"; name: Bi; note: Bi };
export const PROFILES: Profile[] = [
  { key: "oral",        name: { en: "Oral",         zh: "口头" },       note: { en: "Small bands. Gossip + memory + ritual.",            zh: "小群。流言 + 记忆 + 仪式。" } },
  { key: "scriptural",  name: { en: "Scriptural",    zh: "经文" },       note: { en: "Empires + religions. Sacred texts as authority.",   zh: "帝国 + 宗教。神圣文本作为权威。" } },
  { key: "print",       name: { en: "Print + mass",  zh: "印刷 + 大众媒体" }, note: { en: "Nation-states. Free press, peer review, vote.", zh: "民族国家。自由媒体、同行评审、选票。" } },
  { key: "algorithmic", name: { en: "Algorithmic",   zh: "算法" },       note: { en: "The age the book is about. Self-correction underbuilt.", zh: "本书所论的时代。自我修正尚未建成。" } },
];

/* ============================================================
   RECURSIVE NETWORK LAYERS
   (NetworkRecursion — 10 layers)
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "signal",   name: { en: "Signal",       zh: "信号" },     scale: { en: "bit · gesture",            zh: "比特 · 手势" },     move: { en: "Two minds exchange the smallest unit of agreement.", zh: "两个心智交换最小单位的「同意」。" }, color: "#34dba8" },
  { k: "story",    name: { en: "Story",         zh: "故事" },     scale: { en: "myth · gossip",            zh: "神话 · 流言" },     move: { en: "Strangers cooperate around a shared fiction.",            zh: "陌生人围绕一段共享的虚构而协作。" }, color: "#9986ff" },
  { k: "doc",      name: { en: "Document",      zh: "文件" },     scale: { en: "tablet · scroll · file",   zh: "泥板 · 卷轴 · 档案" }, move: { en: "Fictions become administrable facts.",                  zh: "虚构变成可被管理的事实。" },           color: "#9986ff" },
  { k: "inst",     name: { en: "Institution",   zh: "制度" },     scale: { en: "court · church · school",  zh: "法院 · 教会 · 学校" }, move: { en: "Documents acquire enforcement and reputation.",          zh: "文件获得强制力与声誉。" },               color: "#e8c466" },
  { k: "mech",     name: { en: "Self-correction", zh: "自我修正" }, scale: { en: "appeal · peer review · vote", zh: "上诉 · 同行评审 · 选票" }, move: { en: "The network revises itself when it is wrong.",          zh: "网络在错时修订自己。" },                   color: "#34dba8" },
  { k: "press",    name: { en: "Mass media",    zh: "大众媒体" }, scale: { en: "press · radio · tv",       zh: "报纸 · 广播 · 电视" }, move: { en: "Millions share a baseline of news, slogans and outrage.", zh: "亿万人共享同一组新闻、口号与激怒。" },     color: "#5ddcff" },
  { k: "net",      name: { en: "Internet",      zh: "互联网" },   scale: { en: "packet · protocol",         zh: "数据包 · 协议" },   move: { en: "Anyone connects to anyone; coordination explodes.",       zh: "任何人接通任何人；协作发生爆炸。" },         color: "#5ddcff" },
  { k: "platform", name: { en: "Platform",      zh: "平台" },     scale: { en: "feed · algorithmic ranking", zh: "信息流 · 算法排序" }, move: { en: "A handful of optimizers choose what billions see.",      zh: "少数几个优化器选定亿万人所见之物。" },     color: "#ff89a4" },
  { k: "agent",    name: { en: "Algorithmic agent", zh: "算法行动者" }, scale: { en: "model · pipeline",      zh: "模型 · 管线" },     move: { en: "Non-organic members make decisions inside the network.", zh: "非生物成员在网络内部做决策。" },             color: "#e8c466" },
  { k: "future",   name: { en: "Post-decision network", zh: "后决策网络" }, scale: { en: "open horizon",       zh: "敞开的视域" },      move: { en: "Who steers, when steering itself has been delegated?",   zh: "当「掌舵」本身已被委托，是谁在掌舵？" },     color: "#e8c466" },
];
