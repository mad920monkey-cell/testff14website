// ============================================================
//  阿希兩百萬酒館 — 全站資料中心
//  想新增 / 修改內容，基本上只要改這個檔案即可，不用動畫面元件。
// ============================================================

export const SITE = {
  name: "阿希兩百萬酒館",
  tagline: "海都麻醉師·阿希",
  heroTitle: "阿希兩百萬酒館：",
  heroSubtitle: "總能讓感覺快樂",
  avatar: "/images/axi-avatar.png",
  coin: "/images/gill.jpg",
  discord: "https://discord.gg/3UFVAHSXp9",
  businessHours: "隨機開店",
  address: "迦樓羅 - 海霧村 - 16 區 - 31 號",
}

// ---------- 關於酒館的名字 ----------
export const ABOUT = {
  title: ["關於", "兩百萬酒館的名字"],
  image: "/images/tavern-exterior.png",
  paragraphs: [
    "這個店為什麼叫這個名字是有一段有趣的故事.",
    "在我們酒館還沒開張的時候,老闆阿希就找人來給本店的裝修提點意見.",
    "那麼當時就有一個來參觀的老闆給了許多建設性的意見,",
    "後來這位老闆就提議來玩對賭,",
    "於是阿希老闆不好意思拒絕就輸掉了 200 萬",
    "本店開張的初衷是要把這兩百萬賺回來。",
  ],
}

// ---------- 頂尖服務團隊（三位阿希） ----------
export const TEAM = [
  {
    name: "阿希 axi",
    role: "店長",
    description: "在新大陸成為蒼藍星的傳奇獵人,目前負責給大家帶來食物和酒水。",
    image: "/images/axi-001.png",
  },
  {
    name: "阿希 axi",
    role: "酒類管理",
    description: "從星穹列車到艾歐澤亞的傳奇開拓者,目前負責尋找不同的美酒。",
    image: "/images/axi-002.png",
  },
  {
    name: "阿希 axi",
    role: "財務主管",
    description: "這個就是一個宅男,就是這貨輸了 200 萬,目前負責想辦法賺 200 萬。",
    image: "/images/axi-003.png",
  },
]

// ---------- 編外員工（可伸縮，未來持續擴充） ----------
// 想加入新員工，直接在陣列加一筆即可。圖片留空字串 "" 會顯示佔位框。
export const EXTRA_STAFF = [
  {
    name: "有生命的火腿",
    role: "地縛靈 / 已收編",
    description: "一個莫名其妙開店的時候就出現在店裡面的地縛靈.但是很可愛,目前被收編。",
    image: "/images/ham.png",
  },
  {
    name: "咖樂",
    role: "編外員工",
    description: "這個就是一個變態,現在以及好很多,最起碼會有底褲穿。",
    image: "/images/karu.png",
  },
  // 👇 敬請期待更多店員（之後新增直接往下加）
  {
    name: "敬請期待更多店員",
    role: "招募中",
    description: "更多夥伴正在路上……",
    image: "",
  },
]

// ---------- 菜單 ----------
export const MENU = [
  {
    code: "A",
    title: "懦夫套餐",
    details: ["炸魚薯條", "配", "少量酒精"],
    price: "8000",
    image: "/images/set-a.png",
  },
  {
    code: "B",
    title: "正常套餐",
    details: ["薯條炸魚", "配", "一定分量的酒精"],
    price: "16000",
    image: "/images/set-b.png",
  },
  {
    code: "C",
    title: "勇者套餐",
    details: ["有機馬鈴薯", "優質鱈魚", "和 足夠過癮的酒精"],
    price: "24000",
    image: "/images/set-c.png",
  },
  {
    code: "D",
    title: "海都麻醉師套餐",
    details: ["海都油炸馬鈴薯", "沙都深海大鱈魚", "以及 麻醉量酒精"],
    price: "32000",
    image: "/images/set-d.png",
  },
]

// ---------- 超級無敵套餐（含兩個分支） ----------
export const SPECIAL_MENU = {
  title: "超級無敵海都麻醉師套餐",
  intro:
    "去你媽的配菜,老子就是要酒精,海量酒精,拿酒洗澡,那就在這個套餐了！（點選套餐附帶表演,可以底下二選一）",
  image: "/images/set-special.png",
  branches: [
    {
      title: "超・天元突破",
      description: "你以為我是誰!我是麻醉師的阿希!",
      price: "100000",
    },
    {
      title: "領域展開 - 三三十重醉夢天",
      description: "沒關係,我可是海都最強的麻醉師啊!",
      price: "100000",
    },
  ],
}

// ---------- 服務項目 ----------
export const SERVICES = [
  { title: "阿希講故事", description: "聽一下老闆講的構史" },
  { title: "老闆表演", description: "買不同套餐酒會送不同的" },
  { title: "小遊戲陪玩", description: "跟別的老闆學了一點" },
  {
    title: "場地借用",
    description:
      "那個請你跟老闆講一下,雖然我家基本一直開著門,但如果我開著店的時候突然有人衝進來我會很困擾。",
  },
]

// ---------- 隱藏服務（可伸縮，未來持續擴充） ----------
export const HIDDEN_SERVICES_NOTE =
  "客戶須知:以下服務可能會讓客戶感到不適或者過度興奮,還請客人留意.※本服務不接受事後投訴。"

export const HIDDEN_SERVICES = [
  { title: "臭罵倒", description: "曾經被要求過的服務,老闆其實沒有很喜歡,但客人喜歡就好。" },
  { title: "阿希秘製八寶粥", description: "來自地獄的味道。" },
  {
    title: "客人隨意提出要求",
    description: "老闆盡可能滿足所有顧客的所有要求,或許以後會加入隱藏菜單呢?",
  },
]

// ---------- 酒館的使命 ----------
export const MISSION = {
  innkeeperTitle: "海都的麻醉師",
  innkeeperSubtitle: "本店掌櫃 —— 阿希 axi",
  innkeeperStory:
    "傳奇勇者・海都麻醉師・阿希 嘗試一己之力,對上橫行海都的裸體 Taco 大魔王・咖樂。不動刀劍、不施魔法,只以海量烈酒積極投餵,讓魔王徹底醉倒,無力作亂,一戰封神,自此獲封「海都麻醉師」。",
  missionTitle: "酒館的使命",
  missionImage: "/images/hero-victory.png",
  missionLines: [
    "為守護海都、杜絕魔王再臨，",
    "阿希老板開設此館，專訓眾人酒力、磨練酒量根基 ——",
    "培養新一代麻醉師，鑄就能擊敗未來所有魔王的最強酒膽！",
    "這酒館不僅賣酒，更是海都麻醉師養成所",
    "來乾一杯！繼承傳奇勇者的意志吧！",
  ],
  slogan: ["我們致力於", "讓全海都的人都成為", "喝酒的高手!"],
}

// ---------- 本店環境（16:9 照片，可伸縮擴充） ----------
export const ENVIRONMENT = [
  {
    name: "酒館外觀",
    description: "就外面看起來的樣子,你想看出來什麼花來。",
    images: ["/images/tavern-exterior.png"],
  },
  {
    name: "吧檯區",
    description: "這裡是阿希老闆最常呆的位置,也是老闆表演、調酒、耍寶的主要地點。",
    images: ["/images/bar-area.png"],
  },
  {
    name: "集會區域",
    description:
      "這裡是老闆裝修給大家可以集會的區域.如果有機會,老闆的朋友會過來帶大家玩桌遊。p.s. 此區域可以借用。",
    images: ["/images/gathering-area.png"],
  },
  {
    name: "員工休息區",
    description:
      "這裡是員工休息區,這裡我專門設置了位置給地縛靈火腿休息.如果想找火腿玩,或者喝多了走不掉,也可以來這裡休息一晚上。",
    images: ["/images/staff-rest-ham.png", "/images/staff-rest-dining.png"],
  },
]

// ---------- 導覽列 ----------
export const NAV_LINKS = [
  { label: "關於", href: "/#about" },
  { label: "團隊", href: "/#team" },
  { label: "菜單", href: "/#menu" },
  { label: "服務項目", href: "/#services" },
  { label: "本店環境", href: "/environment" },
  { label: "使命", href: "/#mission" },
]

// ============================================================
// 👇 以下是全新加入的活動板塊，完全獨立，不影響上方任何既有設定。
// ============================================================

// ---------- 活動信息板塊 ----------
export const EVENTS = {
  title: "酒館限時活動",
  intro: "海都麻醉師養成所的不定期試煉！想知道最新活動與特別企劃看這裡就對了。",
  list: [
    {
      id: "event-001",
      title: "【主題活動】週末麻醉大賽",
      date: "隨機週末（請留意 Discord 廣播）",
      status: "籌備中", // 可以是：進行中 / 籌備中 / 已結束
      description: "挑戰在裸體 Taco 大魔王咖樂的干擾下喝完「海都麻醉師套餐」依然能保持清醒！勝者可獲得神祕稱號。",
      image: "/images/events/contest.png" 
    },
    // 👇 未來如果有新活動，直接複製下方這一整段，貼在括號內即可：
    // {
    //   id: "event-002",
    //   title: "新活動名稱",
    //   date: "活動時間",
    //   status: "籌備中",
    //   description: "活動詳細介紹",
    //   image: ""
    // },
  ]
}
