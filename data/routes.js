// 24 companions; exactly 72 distinct occupational roles. See docs/route-catalog.md.
const companionPlans = {
  "kindness": [
    "暖暖",
    "黃金獵犬",
    "golden",
    [
      [
        "training",
        "人資專員・教育訓練",
        "人資辦公室與訓練教室"
      ],
      [
        "nurse",
        "護理師",
        "醫院護理站"
      ],
      [
        "social-work",
        "社會工作師",
        "社區家庭服務中心"
      ]
    ]
  ],
  "curiosity": [
    "小邊",
    "邊境牧羊犬",
    "border",
    [
      [
        "ux",
        "使用者研究員",
        "產品研究室"
      ],
      [
        "research",
        "市場調查分析人員",
        "市場研究公司"
      ],
      [
        "journalist",
        "新聞記者",
        "新聞編輯部"
      ]
    ]
  ],
  "creativity": [
    "捲捲",
    "貴賓犬",
    "poodle",
    [
      [
        "graphic",
        "平面設計師",
        "視覺設計工作室"
      ],
      [
        "industrial-design",
        "工業設計師",
        "產品模型工作室"
      ],
      [
        "game-design",
        "遊戲企劃",
        "遊戲開發工作室"
      ]
    ]
  ],
  "bravery": [
    "柴柴",
    "柴犬",
    "shiba",
    [
      [
        "firefighter",
        "消防員",
        "消防分隊"
      ],
      [
        "occupational-safety",
        "職業安全衛生管理人員",
        "工廠職安辦公室"
      ],
      [
        "environment-inspector",
        "環保稽查員",
        "環保稽查辦公室"
      ]
    ]
  ],
  "prudence": [
    "短短",
    "柯基",
    "corgi",
    [
      [
        "buying",
        "採購人員",
        "企業採購辦公室"
      ],
      [
        "underwriter",
        "保險核保人員",
        "保險公司核保室"
      ],
      [
        "construction-inspector",
        "工程監造人員",
        "工地監造辦公室"
      ]
    ]
  ],
  "teamwork": [
    "阿牧",
    "澳洲牧羊犬",
    "shepherd",
    [
      [
        "events",
        "活動企劃人員",
        "文化活動執行中心"
      ],
      [
        "logistics",
        "倉儲物流人員",
        "物流倉庫"
      ],
      [
        "stage-audio",
        "舞台音響技術人員",
        "表演場館音控室"
      ]
    ]
  ],
  "judgment": [
    "明明",
    "拉布拉多犬",
    "new-0",
    [
      [
        "data-analysis",
        "資料分析師",
        "企業資料分析室"
      ],
      [
        "internal-audit",
        "內部稽核人員",
        "企業稽核室"
      ],
      [
        "food-test",
        "食品檢驗人員",
        "食品檢驗實驗室"
      ]
    ]
  ],
  "learning": [
    "小冊",
    "臘腸犬",
    "new-1",
    [
      [
        "librarian",
        "圖書館員",
        "公共圖書館"
      ],
      [
        "software",
        "軟體工程師",
        "軟體研發辦公室"
      ],
      [
        "curator",
        "博物館典藏研究員",
        "博物館典藏研究室"
      ]
    ]
  ],
  "perspective": [
    "山山",
    "台灣犬",
    "new-2",
    [
      [
        "management-consultant",
        "管理顧問",
        "營運顧問辦公室"
      ],
      [
        "urban-planner",
        "都市計畫規劃師",
        "都市規劃事務所"
      ],
      [
        "policy-researcher",
        "公共政策研究員",
        "政策研究辦公室"
      ]
    ]
  ],
  "perseverance": [
    "雪雪",
    "薩摩耶犬",
    "new-3",
    [
      [
        "qa",
        "軟體測試工程師",
        "軟體測試室"
      ],
      [
        "semiconductor-process",
        "半導體製程工程師",
        "晶圓廠製程辦公室"
      ],
      [
        "conservator",
        "文物修復師",
        "文物修護工作室"
      ]
    ]
  ],
  "honesty": [
    "小實",
    "米格魯",
    "new-4",
    [
      [
        "accounting",
        "會計助理",
        "企業會計室"
      ],
      [
        "real-estate",
        "不動產經紀營業員",
        "不動產仲介門市"
      ],
      [
        "medical-lab",
        "醫事檢驗師",
        "醫院檢驗科"
      ]
    ]
  ],
  "zest": [
    "蹦蹦",
    "波士頓梗",
    "new-5",
    [
      [
        "fitness",
        "健身教練",
        "健身工作室"
      ],
      [
        "tour-guide",
        "導遊",
        "旅遊服務中心與景點"
      ],
      [
        "outdoor-instructor",
        "戶外教育活動指導員",
        "戶外教育基地"
      ]
    ]
  ],
  "love": [
    "柔柔",
    "騎士查理王小獵犬",
    "new-6",
    [
      [
        "preschool",
        "幼兒園教師",
        "幼兒園教室"
      ],
      [
        "counselor",
        "諮商心理師",
        "心理諮商所"
      ],
      [
        "home-care",
        "居家照顧服務員",
        "居家服務據點與案家"
      ]
    ]
  ],
  "social": [
    "小耳",
    "可卡犬",
    "new-7",
    [
      [
        "recruiter",
        "招募專員",
        "人資招募辦公室"
      ],
      [
        "hotel-front-desk",
        "旅館櫃檯接待員",
        "旅館大廳"
      ],
      [
        "pr",
        "公關專員",
        "企業公關辦公室"
      ]
    ]
  ],
  "fairness": [
    "斑斑",
    "大麥町",
    "new-8",
    [
      [
        "compensation",
        "薪酬制度專員",
        "人資薪酬辦公室"
      ],
      [
        "judge",
        "法官",
        "法院研究室與法庭"
      ],
      [
        "labor-mediator",
        "勞資爭議調解人",
        "勞資爭議調解室"
      ]
    ]
  ],
  "leadership": [
    "洛洛",
    "德國牧羊犬",
    "new-9",
    [
      [
        "project-manager",
        "專案經理",
        "專案團隊辦公室"
      ],
      [
        "production",
        "生產線領班",
        "製造廠產線"
      ],
      [
        "restaurant-manager",
        "餐廳店長",
        "餐廳營運辦公區"
      ]
    ]
  ],
  "forgiveness": [
    "綿綿",
    "比熊犬",
    "new-10",
    [
      [
        "correction-educator",
        "矯正機關教誨師",
        "矯正機關教化室"
      ],
      [
        "special-education",
        "特殊教育教師",
        "學校資源教室"
      ],
      [
        "service",
        "客訴處理專員",
        "企業客服中心"
      ]
    ]
  ],
  "humility": [
    "默默",
    "迷你雪納瑞",
    "new-11",
    [
      [
        "research-assistant",
        "學術研究助理",
        "大學研究室"
      ],
      [
        "translator",
        "翻譯人員",
        "翻譯工作室"
      ],
      [
        "editor",
        "出版編輯",
        "出版社編輯部"
      ]
    ]
  ],
  "regulation": [
    "定定",
    "杜賓犬",
    "new-12",
    [
      [
        "air-traffic",
        "飛航管制員",
        "機場管制塔臺"
      ],
      [
        "pharmacist",
        "藥師",
        "社區藥局"
      ],
      [
        "truck-driver",
        "職業貨車駕駛",
        "貨運站與駕駛室"
      ]
    ]
  ],
  "appreciation": [
    "光光",
    "阿富汗獵犬",
    "new-13",
    [
      [
        "florist",
        "花藝設計師",
        "花藝工作室"
      ],
      [
        "photographer",
        "攝影師",
        "攝影棚"
      ],
      [
        "musician",
        "音樂演奏家",
        "排練室與表演廳"
      ]
    ]
  ],
  "gratitude": [
    "謝謝",
    "博美犬",
    "new-14",
    [
      [
        "fundraiser",
        "公益募款專員",
        "公益組織募款辦公室"
      ],
      [
        "volunteer-supervisor",
        "志工督導",
        "社福機構志工中心"
      ],
      [
        "alumni-services",
        "校友服務專員",
        "大學校友服務中心"
      ]
    ]
  ],
  "hope": [
    "芽芽",
    "哈士奇",
    "new-15",
    [
      [
        "vocational-rehab",
        "職業重建個案管理員",
        "身心障礙者職業重建窗口"
      ],
      [
        "physical-therapist",
        "物理治療師",
        "復健治療室"
      ],
      [
        "agriculture-extension",
        "農業推廣人員",
        "農業推廣服務站"
      ]
    ]
  ],
  "humor": [
    "豆豆",
    "巴哥犬",
    "new-16",
    [
      [
        "comedian",
        "喜劇演員",
        "喜劇排練室與劇場"
      ],
      [
        "radio-host",
        "廣播節目主持人",
        "廣播錄音室"
      ],
      [
        "children-writer",
        "兒童節目編劇",
        "兒童節目企劃室"
      ]
    ]
  ],
  "spirituality": [
    "星星",
    "喜樂蒂牧羊犬",
    "new-17",
    [
      [
        "chaplain",
        "臨床宗教師",
        "醫院靈性關懷空間"
      ],
      [
        "funeral",
        "禮儀師",
        "生命禮儀服務中心"
      ],
      [
        "philosophy-teacher",
        "大學哲學教師",
        "大學哲學教室"
      ]
    ]
  ]
};
const careerDetails = {
  "training": {
    "strengthId": "kindness",
    "id": "training",
    "title": "人資專員・教育訓練",
    "place": "人資辦公室與訓練教室",
    "sceneId": "training",
    "reflection": "留意學員實際卡住的地方，調整教材與支持方式，讓協助回應需要。",
    "sources": [
      {
        "label": "台灣就業通：人資職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=6&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 13-1151.00",
        "url": "https://www.onetonline.org/link/summary/13-1151.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "nurse": {
    "strengthId": "kindness",
    "id": "nurse",
    "title": "護理師",
    "place": "醫院護理站",
    "sceneId": "social-work",
    "reflection": "察覺病人的不適與擔心，耐心確認需求並提供專業照護。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 29-1141.00",
        "url": "https://www.onetonline.org/link/summary/29-1141.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "social-work": {
    "strengthId": "kindness",
    "id": "social-work",
    "title": "社會工作師",
    "place": "社區家庭服務中心",
    "sceneId": "social-work",
    "reflection": "從當事人的困難出發連結資源，尊重意願而不替對方決定人生。",
    "sources": [
      {
        "label": "台灣就業通：社會工作師",
        "url": "https://jobooks.taiwanjobs.gov.tw/News2_Content.aspx?n=21&s=1577",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 21-1021.00",
        "url": "https://www.onetonline.org/link/summary/21-1021.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "ux": {
    "strengthId": "curiosity",
    "id": "ux",
    "title": "使用者研究員",
    "place": "產品研究室",
    "sceneId": "ux",
    "reflection": "對使用者為何停頓保持好奇，用觀察與追問理解不同經驗。",
    "sources": [
      {
        "label": "O*NET 職務任務 15-1255.00",
        "url": "https://www.onetonline.org/link/summary/15-1255.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "research": {
    "strengthId": "curiosity",
    "id": "research",
    "title": "市場調查分析人員",
    "place": "市場研究公司",
    "sceneId": "research",
    "reflection": "探索不同客群的需求與差異，把疑問轉成可以調查的問題。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1161.00",
        "url": "https://www.onetonline.org/link/summary/13-1161.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "journalist": {
    "strengthId": "curiosity",
    "id": "journalist",
    "title": "新聞記者",
    "place": "新聞編輯部",
    "sceneId": "pr",
    "reflection": "追問事件的來龍去脈，透過多方採訪發現尚未被理解的事實。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3023.00",
        "url": "https://www.onetonline.org/link/summary/27-3023.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "graphic": {
    "strengthId": "creativity",
    "id": "graphic",
    "title": "平面設計師",
    "place": "視覺設計工作室",
    "sceneId": "graphic",
    "reflection": "在資訊、尺寸與閱讀需求之間，想出清楚又有特色的視覺表達。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-1024.00",
        "url": "https://www.onetonline.org/link/summary/27-1024.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "industrial-design": {
    "strengthId": "creativity",
    "id": "industrial-design",
    "title": "工業設計師",
    "place": "產品模型工作室",
    "sceneId": "graphic",
    "reflection": "用不同造形與模型解決使用問題，讓新點子兼顧製造與功能。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-1021.00",
        "url": "https://www.onetonline.org/link/summary/27-1021.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "game-design": {
    "strengthId": "creativity",
    "id": "game-design",
    "title": "遊戲企劃",
    "place": "遊戲開發工作室",
    "sceneId": "web",
    "reflection": "把遊玩目標變成規則與關卡，再從試玩結果發展新解法。",
    "sources": [
      {
        "label": "O*NET 職務任務 15-1255.01",
        "url": "https://www.onetonline.org/link/summary/15-1255.01",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "data-analysis": {
    "strengthId": "judgment",
    "id": "data-analysis",
    "title": "資料分析師",
    "place": "企業資料分析室",
    "sceneId": "research",
    "reflection": "比較資料品質與不同解釋，避免把看似漂亮的數字直接當成結論。",
    "sources": [
      {
        "label": "O*NET 職務任務 15-2051.00",
        "url": "https://www.onetonline.org/link/summary/15-2051.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "internal-audit": {
    "strengthId": "judgment",
    "id": "internal-audit",
    "title": "內部稽核人員",
    "place": "企業稽核室",
    "sceneId": "accounting",
    "reflection": "用證據檢視流程是否有效，區分已確認的缺失與待釐清的疑點。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-2011.00",
        "url": "https://www.onetonline.org/link/summary/13-2011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "food-test": {
    "strengthId": "judgment",
    "id": "food-test",
    "title": "食品檢驗人員",
    "place": "食品檢驗實驗室",
    "sceneId": "qa",
    "reflection": "依檢驗紀錄與品管結果判讀數據，不憑外觀或單次讀值決定品質。",
    "sources": [
      {
        "label": "O*NET 職務任務 19-4013.00",
        "url": "https://www.onetonline.org/link/summary/19-4013.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "librarian": {
    "strengthId": "learning",
    "id": "librarian",
    "title": "圖書館員",
    "place": "公共圖書館",
    "sceneId": "admin",
    "reflection": "持續學習資料工具與主題知識，幫讀者找到並理解可信資訊。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-4022.00",
        "url": "https://www.onetonline.org/link/summary/25-4022.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "software": {
    "strengthId": "learning",
    "id": "software",
    "title": "軟體工程師",
    "place": "軟體研發辦公室",
    "sceneId": "web",
    "reflection": "學習技術原理後實作與驗證，把新知用在能維護的程式上。",
    "sources": [
      {
        "label": "O*NET 職務任務 15-1252.00",
        "url": "https://www.onetonline.org/link/summary/15-1252.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "curator": {
    "strengthId": "learning",
    "id": "curator",
    "title": "博物館典藏研究員",
    "place": "博物館典藏研究室",
    "sceneId": "research",
    "reflection": "深入研究藏品的脈絡，累積知識並把新發現更新到典藏紀錄。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-4012.00",
        "url": "https://www.onetonline.org/link/summary/25-4012.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "management-consultant": {
    "strengthId": "perspective",
    "id": "management-consultant",
    "title": "管理顧問",
    "place": "營運顧問辦公室",
    "sceneId": "biz",
    "reflection": "同時理解人員、流程與資源，提出兼顧全局和實行條件的建議。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1111.00",
        "url": "https://www.onetonline.org/link/summary/13-1111.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "urban-planner": {
    "strengthId": "perspective",
    "id": "urban-planner",
    "title": "都市計畫規劃師",
    "place": "都市規劃事務所",
    "sceneId": "graphic",
    "reflection": "把交通、土地使用與居民需要放在一起看，理解方案的長期影響。",
    "sources": [
      {
        "label": "O*NET 職務任務 19-3051.00",
        "url": "https://www.onetonline.org/link/summary/19-3051.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "policy-researcher": {
    "strengthId": "perspective",
    "id": "policy-researcher",
    "title": "公共政策研究員",
    "place": "政策研究辦公室",
    "sceneId": "research",
    "reflection": "整理不同利害關係人的處境與證據，看見政策效益及可能代價。",
    "sources": [
      {
        "label": "O*NET 職務任務 19-3094.00",
        "url": "https://www.onetonline.org/link/summary/19-3094.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "firefighter": {
    "strengthId": "bravery",
    "id": "firefighter",
    "title": "消防員",
    "place": "消防分隊",
    "sceneId": "production",
    "reflection": "面對壓力仍依訓練與指揮執行救援，也勇於回報超出安全條件的風險。",
    "sources": [
      {
        "label": "O*NET 職務任務 33-2011.00",
        "url": "https://www.onetonline.org/link/summary/33-2011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "occupational-safety": {
    "strengthId": "bravery",
    "id": "occupational-safety",
    "title": "職業安全衛生管理人員",
    "place": "工廠職安辦公室",
    "sceneId": "production",
    "reflection": "即使趕工有壓力，也能提出危害並依程序要求改善。",
    "sources": [
      {
        "label": "O*NET 職務任務 19-5011.00",
        "url": "https://www.onetonline.org/link/summary/19-5011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "environment-inspector": {
    "strengthId": "bravery",
    "id": "environment-inspector",
    "title": "環保稽查員",
    "place": "環保稽查辦公室",
    "sceneId": "qa",
    "reflection": "面對質疑仍客觀蒐證與記錄，以安全和程序支持必要的查核。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1041.01",
        "url": "https://www.onetonline.org/link/summary/13-1041.01",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "qa": {
    "strengthId": "perseverance",
    "id": "qa",
    "title": "軟體測試工程師",
    "place": "軟體測試室",
    "sceneId": "qa",
    "reflection": "有系統地重現難找的錯誤，反覆驗證修正，必要時調整方法與求助。",
    "sources": [
      {
        "label": "O*NET 職務任務 15-1253.00",
        "url": "https://www.onetonline.org/link/summary/15-1253.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "semiconductor-process": {
    "strengthId": "perseverance",
    "id": "semiconductor-process",
    "title": "半導體製程工程師",
    "place": "晶圓廠製程辦公室",
    "sceneId": "production",
    "reflection": "追蹤製程波動並逐步驗證改善，持續累積證據而非盲目重試。",
    "sources": [
      {
        "label": "台積電：工程職涯介紹",
        "url": "https://www.tsmc.com/static/chinese/careers/index.htm",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 17-2112.00",
        "url": "https://www.onetonline.org/link/summary/17-2112.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "conservator": {
    "strengthId": "perseverance",
    "id": "conservator",
    "title": "文物修復師",
    "place": "文物修護工作室",
    "sceneId": "graphic",
    "reflection": "耐心檢查細節與小範圍試驗，按計畫修護並完整留下處理紀錄。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-4013.00",
        "url": "https://www.onetonline.org/link/summary/25-4013.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "accounting": {
    "strengthId": "honesty",
    "id": "accounting",
    "title": "會計助理",
    "place": "企業會計室",
    "sceneId": "accounting",
    "reflection": "如實登錄與揭露差異，保留憑證和更正軌跡，不讓漂亮帳面掩蓋問題。",
    "sources": [
      {
        "label": "O*NET 職務任務 43-3031.00",
        "url": "https://www.onetonline.org/link/summary/43-3031.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "real-estate": {
    "strengthId": "honesty",
    "id": "real-estate",
    "title": "不動產經紀營業員",
    "place": "不動產仲介門市",
    "sceneId": "sales",
    "reflection": "清楚說明已知屋況與交易資訊，不隱瞞會影響客戶判斷的限制。",
    "sources": [
      {
        "label": "O*NET 職務任務 41-9022.00",
        "url": "https://www.onetonline.org/link/summary/41-9022.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "medical-lab": {
    "strengthId": "honesty",
    "id": "medical-lab",
    "title": "醫事檢驗師",
    "place": "醫院檢驗科",
    "sceneId": "qa",
    "reflection": "忠實記錄檢體與品管狀況，遇到疑點先查核，不把未確認結果當成事實。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 29-2011.00",
        "url": "https://www.onetonline.org/link/summary/29-2011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "fitness": {
    "strengthId": "zest",
    "id": "fitness",
    "title": "健身教練",
    "place": "健身工作室",
    "sceneId": "events",
    "reflection": "投入示範與陪伴練習，同時依學員狀況調整強度，讓活力支持安全參與。",
    "sources": [
      {
        "label": "O*NET 職務任務 39-9031.00",
        "url": "https://www.onetonline.org/link/summary/39-9031.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "tour-guide": {
    "strengthId": "zest",
    "id": "tour-guide",
    "title": "導遊",
    "place": "旅遊服務中心與景點",
    "sceneId": "events",
    "reflection": "有精神地介紹景點並照顧行程節奏，帶動參與但尊重旅客的休息需要。",
    "sources": [
      {
        "label": "O*NET 職務任務 39-7011.00",
        "url": "https://www.onetonline.org/link/summary/39-7011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "outdoor-instructor": {
    "strengthId": "zest",
    "id": "outdoor-instructor",
    "title": "戶外教育活動指導員",
    "place": "戶外教育基地",
    "sceneId": "events",
    "reflection": "以投入的態度帶領體驗與討論，讓參加者在安全範圍內願意嘗試。",
    "sources": [
      {
        "label": "O*NET 職務任務 39-9032.00",
        "url": "https://www.onetonline.org/link/summary/39-9032.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "preschool": {
    "strengthId": "love",
    "id": "preschool",
    "title": "幼兒園教師",
    "place": "幼兒園教室",
    "sceneId": "training",
    "reflection": "透過持續回應與穩定陪伴建立信任，理解每個孩子不同的需要。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-2011.00",
        "url": "https://www.onetonline.org/link/summary/25-2011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "counselor": {
    "strengthId": "love",
    "id": "counselor",
    "title": "諮商心理師",
    "place": "心理諮商所",
    "sceneId": "social-work",
    "reflection": "在專業界線內建立可信任的諮商關係，重視來談者的感受與自主。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 19-3033.00",
        "url": "https://www.onetonline.org/link/summary/19-3033.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "home-care": {
    "strengthId": "love",
    "id": "home-care",
    "title": "居家照顧服務員",
    "place": "居家服務據點與案家",
    "sceneId": "social-work",
    "reflection": "在日常照顧中持續理解服務對象，尊重習慣與自主並維持專業界線。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 31-1122.00",
        "url": "https://www.onetonline.org/link/summary/31-1122.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "recruiter": {
    "strengthId": "social",
    "id": "recruiter",
    "title": "招募專員",
    "place": "人資招募辦公室",
    "sceneId": "training",
    "reflection": "留意應徵者與用人主管的需求，調整說明方式，避免把印象當能力。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1071.00",
        "url": "https://www.onetonline.org/link/summary/13-1071.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "hotel-front-desk": {
    "strengthId": "social",
    "id": "hotel-front-desk",
    "title": "旅館櫃檯接待員",
    "place": "旅館大廳",
    "sceneId": "service",
    "reflection": "辨識旅客當下的情緒與資訊需要，與房務協調清楚可行的安排。",
    "sources": [
      {
        "label": "O*NET 職務任務 43-4081.00",
        "url": "https://www.onetonline.org/link/summary/43-4081.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "pr": {
    "strengthId": "social",
    "id": "pr",
    "title": "公關專員",
    "place": "企業公關辦公室",
    "sceneId": "pr",
    "reflection": "理解不同受眾在意的事，以合宜語氣傳遞一致且已確認的資訊。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3031.00",
        "url": "https://www.onetonline.org/link/summary/27-3031.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "compensation": {
    "strengthId": "fairness",
    "id": "compensation",
    "title": "薪酬制度專員",
    "place": "人資薪酬辦公室",
    "sceneId": "accounting",
    "reflection": "用一致且可說明的職務評估原則比較薪酬，檢查不合理差異。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1141.00",
        "url": "https://www.onetonline.org/link/summary/13-1141.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "judge": {
    "strengthId": "fairness",
    "id": "judge",
    "title": "法官",
    "place": "法院研究室與法庭",
    "sceneId": "admin",
    "reflection": "保障各方陳述與程序權利，依證據和法律判斷，不因身分預設立場。",
    "sources": [
      {
        "label": "O*NET 職務任務 23-1023.00",
        "url": "https://www.onetonline.org/link/summary/23-1023.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "labor-mediator": {
    "strengthId": "fairness",
    "id": "labor-mediator",
    "title": "勞資爭議調解人",
    "place": "勞資爭議調解室",
    "sceneId": "social-work",
    "reflection": "讓雙方都有表達與理解條件的機會，協助自願協商而不強迫接受方案。",
    "sources": [
      {
        "label": "勞動部：勞資爭議調解",
        "url": "https://www.mol.gov.tw/1607/28162/28296/81778/81802/81951/post",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 23-1022.00",
        "url": "https://www.onetonline.org/link/summary/23-1022.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "project-manager": {
    "strengthId": "leadership",
    "id": "project-manager",
    "title": "專案經理",
    "place": "專案團隊辦公室",
    "sceneId": "biz",
    "reflection": "釐清共同目標與責任，協調資源並在變動時帶領團隊重新排定優先順序。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1082.00",
        "url": "https://www.onetonline.org/link/summary/13-1082.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "production": {
    "strengthId": "leadership",
    "id": "production",
    "title": "生產線領班",
    "place": "製造廠產線",
    "sceneId": "production",
    "reflection": "安排分工、掌握現場資訊，讓班員知道何時回報與如何共同完成工作。",
    "sources": [
      {
        "label": "O*NET 職務任務 51-1011.00",
        "url": "https://www.onetonline.org/link/summary/51-1011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "restaurant-manager": {
    "strengthId": "leadership",
    "id": "restaurant-manager",
    "title": "餐廳店長",
    "place": "餐廳營運辦公區",
    "sceneId": "service",
    "reflection": "安排人力與服務節奏，支持同仁處理尖峰需求並維持工作品質。",
    "sources": [
      {
        "label": "O*NET 職務任務 11-9051.00",
        "url": "https://www.onetonline.org/link/summary/11-9051.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "correction-educator": {
    "strengthId": "forgiveness",
    "id": "correction-educator",
    "title": "矯正機關教誨師",
    "place": "矯正機關教化室",
    "sceneId": "social-work",
    "reflection": "在責任與規範仍存在的前提下，支持收容人學習改變，不把人永遠定格在過去。",
    "sources": [
      {
        "label": "法務部矯正署基隆監獄：教化業務",
        "url": "https://www.klp.moj.gov.tw/258817/258818/258827/1265285/",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 21-1092.00",
        "url": "https://www.onetonline.org/link/summary/21-1092.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "special-education": {
    "strengthId": "forgiveness",
    "id": "special-education",
    "title": "特殊教育教師",
    "place": "學校資源教室",
    "sceneId": "training",
    "reflection": "教學互動受挫後仍重新理解需求，不記恨或貼標籤，提供再次練習的機會。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-2056.00",
        "url": "https://www.onetonline.org/link/summary/25-2056.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "service": {
    "strengthId": "forgiveness",
    "id": "service",
    "title": "客訴處理專員",
    "place": "企業客服中心",
    "sceneId": "service",
    "reflection": "面對不愉快對話不以報復回應，依事實處理問題，同時維持服務與安全界線。",
    "sources": [
      {
        "label": "O*NET 職務任務 43-4051.00",
        "url": "https://www.onetonline.org/link/summary/43-4051.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "research-assistant": {
    "strengthId": "humility",
    "id": "research-assistant",
    "title": "學術研究助理",
    "place": "大學研究室",
    "sceneId": "research",
    "reflection": "承認資料與自身理解的限制，接受指正並把不確定處交由研究團隊確認。",
    "sources": [
      {
        "label": "O*NET 職務任務 19-4061.00",
        "url": "https://www.onetonline.org/link/summary/19-4061.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "translator": {
    "strengthId": "humility",
    "id": "translator",
    "title": "翻譯人員",
    "place": "翻譯工作室",
    "sceneId": "admin",
    "reflection": "遇到不熟悉的領域主動查證與請教，讓譯文忠於原意而非堅持自己的猜測。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3091.00",
        "url": "https://www.onetonline.org/link/summary/27-3091.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "editor": {
    "strengthId": "humility",
    "id": "editor",
    "title": "出版編輯",
    "place": "出版社編輯部",
    "sceneId": "pr",
    "reflection": "尊重作者與讀者的觀點，接受校訂意見，以作品品質而非個人面子為重。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3041.00",
        "url": "https://www.onetonline.org/link/summary/27-3041.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "buying": {
    "strengthId": "prudence",
    "id": "buying",
    "title": "採購人員",
    "place": "企業採購辦公室",
    "sceneId": "buying",
    "reflection": "在下單前比較規格、交期與供應風險，預先準備可行替代安排。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1023.00",
        "url": "https://www.onetonline.org/link/summary/13-1023.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "underwriter": {
    "strengthId": "prudence",
    "id": "underwriter",
    "title": "保險核保人員",
    "place": "保險公司核保室",
    "sceneId": "accounting",
    "reflection": "在承保前確認資料與風險條件，遇到缺漏先查明，不急著作結論。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-2053.00",
        "url": "https://www.onetonline.org/link/summary/13-2053.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "construction-inspector": {
    "strengthId": "prudence",
    "id": "construction-inspector",
    "title": "工程監造人員",
    "place": "工地監造辦公室",
    "sceneId": "production",
    "reflection": "按圖說與查驗程序確認施工品質，讓隱蔽前的問題能及時被處理。",
    "sources": [
      {
        "label": "O*NET 職務任務 47-4011.00",
        "url": "https://www.onetonline.org/link/summary/47-4011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "air-traffic": {
    "strengthId": "regulation",
    "id": "air-traffic",
    "title": "飛航管制員",
    "place": "機場管制塔臺",
    "sceneId": "qa",
    "reflection": "在忙碌中依程序分配注意力與核對訊息，管理自己的節奏而不省略交接。",
    "sources": [
      {
        "label": "O*NET 職務任務 53-2021.00",
        "url": "https://www.onetonline.org/link/summary/53-2021.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "pharmacist": {
    "strengthId": "regulation",
    "id": "pharmacist",
    "title": "藥師",
    "place": "社區藥局",
    "sceneId": "service",
    "reflection": "面對排隊壓力仍維持處方核對與用藥說明步驟，守住專業操作習慣。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 29-1051.00",
        "url": "https://www.onetonline.org/link/summary/29-1051.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "truck-driver": {
    "strengthId": "regulation",
    "id": "truck-driver",
    "title": "職業貨車駕駛",
    "place": "貨運站與駕駛室",
    "sceneId": "logistics",
    "reflection": "管理休息、檢查與行車節奏，不因趕時間而省略安全步驟。",
    "sources": [
      {
        "label": "O*NET 職務任務 53-3032.00",
        "url": "https://www.onetonline.org/link/summary/53-3032.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "florist": {
    "strengthId": "appreciation",
    "id": "florist",
    "title": "花藝設計師",
    "place": "花藝工作室",
    "sceneId": "graphic",
    "reflection": "留意花材的色彩、線條與質地，把觀察到的美轉成符合需求的作品。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-1023.00",
        "url": "https://www.onetonline.org/link/summary/27-1023.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "photographer": {
    "strengthId": "appreciation",
    "id": "photographer",
    "title": "攝影師",
    "place": "攝影棚",
    "sceneId": "video",
    "reflection": "欣賞光線與畫面細節，調整構圖與拍攝方式讓主題被清楚看見。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-4021.00",
        "url": "https://www.onetonline.org/link/summary/27-4021.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "musician": {
    "strengthId": "appreciation",
    "id": "musician",
    "title": "音樂演奏家",
    "place": "排練室與表演廳",
    "sceneId": "events",
    "reflection": "細聽音色、層次與夥伴的表現，追求作品整體的表達品質。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-2042.00",
        "url": "https://www.onetonline.org/link/summary/27-2042.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "fundraiser": {
    "strengthId": "gratitude",
    "id": "fundraiser",
    "title": "公益募款專員",
    "place": "公益組織募款辦公室",
    "sceneId": "biz",
    "reflection": "具體說明支持者的貢獻如何被使用，以透明回報表達感謝，不製造虧欠感。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1131.00",
        "url": "https://www.onetonline.org/link/summary/13-1131.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "volunteer-supervisor": {
    "strengthId": "gratitude",
    "id": "volunteer-supervisor",
    "title": "志工督導",
    "place": "社福機構志工中心",
    "sceneId": "admin",
    "reflection": "看見志工的付出與限制，提供支持和回饋，讓感謝落在實際安排上。",
    "sources": [
      {
        "label": "O*NET 職務任務 11-9151.00",
        "url": "https://www.onetonline.org/link/summary/11-9151.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "alumni-services": {
    "strengthId": "gratitude",
    "id": "alumni-services",
    "title": "校友服務專員",
    "place": "大學校友服務中心",
    "sceneId": "pr",
    "reflection": "整理校友分享的資源與經驗，以尊重意願的方式回應和維繫連結。",
    "sources": [
      {
        "label": "龍華科技大學：校友中心職掌",
        "url": "https://alumni.lhu.edu.tw/p/412-1055-2198.php?Lang=zh-tw",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "vocational-rehab": {
    "strengthId": "hope",
    "id": "vocational-rehab",
    "title": "職業重建個案管理員",
    "place": "身心障礙者職業重建窗口",
    "sceneId": "social-work",
    "reflection": "與服務對象一起設定可達成的就業步驟，遇到阻礙仍尋找新的支持方法。",
    "sources": [
      {
        "label": "台灣就業通：職業重建個案管理員",
        "url": "https://www.taiwanjobs.gov.tw/upload/108/29b9c3c1-3c47-455a-a975-6a4e6873d78e.pdf",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 21-1015.00",
        "url": "https://www.onetonline.org/link/summary/21-1015.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "physical-therapist": {
    "strengthId": "hope",
    "id": "physical-therapist",
    "title": "物理治療師",
    "place": "復健治療室",
    "sceneId": "social-work",
    "reflection": "依評估設定可追蹤的功能目標，在進展緩慢時調整計畫，維持務實的期待。",
    "sources": [
      {
        "label": "台灣就業通：醫療與照護職類",
        "url": "https://jobooks.taiwanjobs.gov.tw/News4.aspx?n=21&sms=8450",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      },
      {
        "label": "O*NET 職務任務 29-1123.00",
        "url": "https://www.onetonline.org/link/summary/29-1123.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "agriculture-extension": {
    "strengthId": "hope",
    "id": "agriculture-extension",
    "title": "農業推廣人員",
    "place": "農業推廣服務站",
    "sceneId": "research",
    "reflection": "協助農友把改善目標拆成能試行的步驟，面對不確定收成仍尋找可驗證的方法。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-9021.00",
        "url": "https://www.onetonline.org/link/summary/25-9021.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "comedian": {
    "strengthId": "humor",
    "id": "comedian",
    "title": "喜劇演員",
    "place": "喜劇排練室與劇場",
    "sceneId": "events",
    "reflection": "把生活觀察轉成讓人會心一笑的表演，留意笑點是否貶低或傷害他人。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-2011.00",
        "url": "https://www.onetonline.org/link/summary/27-2011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "radio-host": {
    "strengthId": "humor",
    "id": "radio-host",
    "title": "廣播節目主持人",
    "place": "廣播錄音室",
    "sceneId": "video",
    "reflection": "用合宜的趣味與節奏拉近聽眾距離，同時讓資訊與受訪者被尊重。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3011.00",
        "url": "https://www.onetonline.org/link/summary/27-3011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "children-writer": {
    "strengthId": "humor",
    "id": "children-writer",
    "title": "兒童節目編劇",
    "place": "兒童節目企劃室",
    "sceneId": "pr",
    "reflection": "以孩子能理解的趣味情節傳達內容，讓笑點服務故事而不鼓勵危險模仿。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-3043.00",
        "url": "https://www.onetonline.org/link/summary/27-3043.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "chaplain": {
    "strengthId": "spirituality",
    "id": "chaplain",
    "title": "臨床宗教師",
    "place": "醫院靈性關懷空間",
    "sceneId": "social-work",
    "reflection": "陪伴病人探索在意的人事物與生命意義，尊重不同信仰與沒有宗教信仰的選擇。",
    "sources": [
      {
        "label": "蓮花基金會：臨床宗教師",
        "url": "https://www.lotus.org.tw/faq/term/47",
        "use": "台灣職務脈絡；不等於完整資格或法規查核"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "有台灣補充來源",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "funeral": {
    "strengthId": "spirituality",
    "id": "funeral",
    "title": "禮儀師",
    "place": "生命禮儀服務中心",
    "sceneId": "service",
    "reflection": "理解家屬珍惜的生命故事與儀式意義，協助用符合其信念的方式告別。",
    "sources": [
      {
        "label": "O*NET 職務任務 39-4031.00",
        "url": "https://www.onetonline.org/link/summary/39-4031.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "此角色需相應專業訓練，部分職務另有資格、甄選或執業要求；遊戲不代表取得任職資格。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "philosophy-teacher": {
    "strengthId": "spirituality",
    "id": "philosophy-teacher",
    "title": "大學哲學教師",
    "place": "大學哲學教室",
    "sceneId": "training",
    "reflection": "帶領學生思考生命意義與價值，以論證與對話理解不同立場，不要求共同信仰。",
    "sources": [
      {
        "label": "O*NET 職務任務 25-1126.00",
        "url": "https://www.onetonline.org/link/summary/25-1126.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "events": {
    "strengthId": "teamwork",
    "id": "events",
    "title": "活動企劃人員",
    "place": "文化活動執行中心",
    "sceneId": "events",
    "reflection": "與場務、合作窗口共享資訊並接好交接，讓個人工作連成整場活動。",
    "sources": [
      {
        "label": "O*NET 職務任務 13-1121.00",
        "url": "https://www.onetonline.org/link/summary/13-1121.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "logistics": {
    "strengthId": "teamwork",
    "id": "logistics",
    "title": "倉儲物流人員",
    "place": "物流倉庫",
    "sceneId": "logistics",
    "reflection": "確實核對收貨與出貨資訊，讓前後站夥伴能依同一份紀錄接續工作。",
    "sources": [
      {
        "label": "O*NET 職務任務 43-5071.00",
        "url": "https://www.onetonline.org/link/summary/43-5071.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  },
  "stage-audio": {
    "strengthId": "teamwork",
    "id": "stage-audio",
    "title": "舞台音響技術人員",
    "place": "表演場館音控室",
    "sceneId": "video",
    "reflection": "與表演者、舞台及燈光人員對齊訊號和時序，讓每個環節順利銜接。",
    "sources": [
      {
        "label": "O*NET 職務任務 27-4011.00",
        "url": "https://www.onetonline.org/link/summary/27-4011.00",
        "use": "美國職務任務參考；不套用美國資格、法規或執業權限"
      }
    ],
    "evidenceNote": "強項連結是依工作任務提出的設計推論，並非 VIA 官方職業配對。兩項日常工作不是工時頻率排名；挑戰為虛構案例。",
    "taiwanEvidence": "任務以國際職業資料核對；台灣具體雇主分工仍待領域審閱",
    "entryNote": "實際職責與入職要求依單位而異；這裡呈現其中一種工作情境。",
    "reviewedAt": "2026-12-09",
    "visualStatus": "暫用既有概念場景，尚非此職務專屬插畫"
  }
};
function careersFor(strengthId) {
  const [name,breed,sprite,rows]=companionPlans[strengthId];
  return {name,breed,sprite,careers:rows.map(([id])=>({...careerDetails[id],routeKey:strengthId+":"+id,stops:workActivities[id].map(([name,icon,title,first,second,result],i)=>({name,icon,title,lines:[first,second],result,type:i===2?"常見挑戰":"日常工作",x:[20,50,84][i],y:[42,48,48][i]}))}))};
}
