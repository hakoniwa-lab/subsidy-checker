const SUBSIDIES = [
  {
    "id": "general-education-training-benefit",
    "name": "一般教育訓練給付金",
    "category": "教育訓練給付",
    "organization": "厚生労働省",
    "summary": "雇用保険加入者などが厚生労働大臣指定の教育訓練を受講・修了した場合に受講費用の一部を支給する制度。対象講座は資格・語学など幅広い。",
    "benefit_text": "受講費用の20%(上限10万円)",
    "benefit_max_yen": 100000,
    "conditions_text": "雇用保険の被保険者期間が通算3年以上(初回は1年以上)。離職後1年以内の者も対象。受講開始前3年以内に本給付金を受給していないこと。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html",
    "apply_method": "ハローワークで受給資格を確認し、講座修了日の翌日から1ヶ月以内に必要書類を添えてハローワークへ申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "specified-general-education-training-benefit",
      "specialized-practical-education-training-benefit"
    ]
  },
  {
    "id": "specified-general-education-training-benefit",
    "name": "特定一般教育訓練給付金",
    "category": "教育訓練給付",
    "organization": "厚生労働省",
    "summary": "速やかな再就職・早期のキャリア形成に資する特定の教育訓練を対象に、一般教育訓練より高い給付率で受講費用を支援する制度。",
    "benefit_text": "受講費用の40%(上限20万円)、資格取得+就職で追加10%(上限5万円上乗せ、最大25万円)",
    "benefit_max_yen": 250000,
    "conditions_text": "雇用保険の被保険者期間が通算3年以上(初回は1年以上)。介護職員初任者研修や税理士・社労士講座等の指定講座が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html",
    "apply_method": "ハローワークで受給資格を確認し、講座修了日の翌日から1ヶ月以内に必要書類を添えてハローワークへ申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "general-education-training-benefit",
      "specialized-practical-education-training-benefit"
    ]
  },
  {
    "id": "specialized-practical-education-training-benefit",
    "name": "専門実践教育訓練給付金",
    "category": "教育訓練給付",
    "organization": "厚生労働省",
    "summary": "中長期的なキャリア形成を支援するため、看護師・介護福祉士等の専門性の高い資格取得を目指す教育訓練を対象に手厚く費用を支給する制度。",
    "benefit_text": "受講費用の50%(年間上限40万円)、資格取得等で追加給付し最大80%(年間上限64万円、最大3年で192万円)",
    "benefit_max_yen": 1920000,
    "conditions_text": "雇用保険の被保険者期間が通算3年以上(初回は2年以上)。看護師・介護福祉士・美容師等の専門職養成課程等が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html",
    "apply_method": "受講開始前にハローワークで受給資格確認とジョブ・カード作成等のキャリアコンサルティングを受けたうえで申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "general-education-training-benefit",
      "specified-general-education-training-benefit"
    ]
  },
  {
    "id": "job-seeker-support-training-benefit",
    "name": "求職者支援制度(職業訓練受講給付金)",
    "category": "求職者支援",
    "organization": "厚生労働省",
    "summary": "雇用保険を受給できないフリーランス・離職者等が無料の職業訓練を受けながら、月10万円の生活支援給付金を受け取れる制度。",
    "benefit_text": "職業訓練受講手当月10万円+通所手当(上限月42,500円)+寄宿手当(月10,700円)",
    "benefit_max_yen": 100000,
    "conditions_text": "本人月収8万円以下・世帯月収30万円以下・世帯金融資産300万円以下等の収入要件を満たし、訓練に8割以上出席すること。",
    "tags": {
      "employment_status": [
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html",
    "apply_method": "ハローワークで求職申込・職業相談を行い、求職者支援訓練を受講しながら訓練開始後にハローワークで給付金を申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "basic-allowance"
    ]
  },
  {
    "id": "small-business-sustainability-subsidy-startup",
    "name": "小規模事業者持続化補助金<創業型>",
    "category": "創業・開業支援",
    "organization": "中小企業庁",
    "summary": "創業後1年以内の小規模事業者等が、経営計画に基づく販路開拓等の取り組みを行う際の経費の一部を補助する制度。副業の個人事業主も対象になり得る。",
    "benefit_text": "補助率2/3、補助上限200万円(インボイス特例対象は250万円)",
    "benefit_max_yen": 2500000,
    "conditions_text": "創業後1年以内(または創業予定)の小規模事業者で、特定創業支援等事業の支援を過去1年以内に受けていること等が条件。副業の場合は開業届を提出し事業所得として営んでいることが必要(雑所得扱いの副業収入は対象外)。",
    "tags": {
      "employment_status": [
        "self_employed"
      ],
      "purpose": [
        "startup",
        "side_job"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.chusho.meti.go.jp/keiei/chiiki/jizokuka_sougyou/index.html",
    "apply_method": "商工会・商工会議所で事業支援計画書の発行を受けたうえで、電子申請システムJグランツ(要GビズIDプライム)から応募する。",
    "source_checked_at": "2026-07-28",
    "priority": 1,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "tokyo-startup-subsidy",
      "local-startup-support-subsidy"
    ]
  },
  {
    "id": "tokyo-dx-reskilling-subsidy",
    "name": "中小企業人材スキルアップ支援事業(DXリスキリング助成金)",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人東京しごと財団(東京都)",
    "summary": "都内中小企業等が従業員にDX関連研修を受講させる際の費用を助成する東京都の制度。プログラミングやデータ分析、AI活用等の研修が対象。",
    "benefit_text": "対象経費の3/4(75%)、1人1研修上限7万5千円、1事業者あたり年間上限100万円",
    "benefit_max_yen": 1000000,
    "conditions_text": "都内に事業所を持つ中小企業等(個人事業主が営む事業所含む)が対象。ただし受講できるのは雇用する従業員のみで、個人事業主本人・法人代表者は受講対象外(事業主体としての申請は可能)。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "skill_up",
        "side_job"
      ],
      "region": [
        "tokyo"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.koyokankyo.shigotozaidan.or.jp/jigyo/skillup/skill-R8dx-risk.html",
    "apply_method": "東京しごと財団の公式サイトから交付申請書等をダウンロードし、研修受講前に電子申請システムで交付申請を行う。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "osaka-skillup-support-fund",
    "name": "大阪府スキルアップ支援金",
    "category": "自治体リスキリング支援",
    "organization": "大阪府",
    "summary": "国の教育訓練給付金の対象とならない大阪府民(雇用保険未加入・加入期間1年未満等)向けに、講座の種類に応じて受講費用の50〜75%を補助する大阪府独自の制度。",
    "benefit_text": "デジタル・運輸建設関係講座は受講費用の75%(上限なし)、その他講座は50%(上限20万円)",
    "benefit_max_yen": 200000,
    "conditions_text": "大阪府内在住者で、雇用保険に加入したことがない・加入期間1年未満・離職後1年超等、国の教育訓練給付金の対象とならない方が対象(対象講座を1人1回・1講座まで利用可)。2026年4月1日以降開講、2027年2月28日までに修了する講座が対象。",
    "tags": {
      "employment_status": [
        "part_time",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "osaka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.osaka.lg.jp/o110100/koyotaisaku/skillup2/index.html",
    "apply_method": "対象講座を受講・修了後、必要書類をそろえて大阪府スキルアップ支援金事務局へ申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "osaka-reskilling-support-power-up"
    ]
  },
  {
    "id": "fukuoka-digital-women-project",
    "name": "福岡県でじたる女性プロジェクト(福岡県女性デジタル人材育成・就業支援事業)",
    "category": "女性支援",
    "organization": "福岡県",
    "summary": "子育て中の女性等を対象に、オンラインでITスキル研修を無料提供し、修了後は柔軟な働き方で就労機会につなげる伴走型支援事業。",
    "benefit_text": "研修受講・利用登録ともに無料",
    "benefit_max_yen": null,
    "conditions_text": "福岡県内在住のひとり親家庭等の子育て中の女性が主な対象。ママと女性の就業支援センターへの利用登録が必要。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time",
        "self_employed"
      ],
      "purpose": [
        "skill_up",
        "side_job",
        "career_change"
      ],
      "region": [
        "fukuoka"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://digital-women.maia.co.jp/fukuoka/",
    "apply_method": "特設サイトから参加募集期間中にエントリーし、ママと女性の就業支援センターの利用登録(無料)を行う。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "uij-turn-relocation-support",
    "name": "移住支援金(地方創生移住支援事業)",
    "category": "移住支援",
    "organization": "内閣府地方創生推進事務局・各都道府県/市町村",
    "summary": "東京圏から地方へ移住し、地域の中小企業等へ就業または起業する人に支給される支援金。副業・フリーランスとしての移住起業も対象になり得る。",
    "benefit_text": "世帯最大100万円、単身最大60万円(起業支援金と併用で最大300万円)",
    "benefit_max_yen": 1000000,
    "conditions_text": "東京23区在住または通勤していた人が対象地域へ移住し、マッチングサイト掲載の中小企業等への就業や起業をすること等が条件。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "career_change",
        "startup"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.chisou.go.jp/sousei/ijyu_shienkin.html",
    "apply_method": "移住先の都道府県・市区町村の相談窓口へ問い合わせ、移住後に必要書類を添えて自治体へ申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "local-startup-support-subsidy"
    ]
  },
  {
    "id": "local-startup-support-subsidy",
    "name": "起業支援金(地方創生起業支援事業)",
    "category": "創業・開業支援",
    "organization": "内閣府地方創生推進事務局・各都道府県",
    "summary": "地域の課題解決に資する社会的事業での起業を支援する制度。移住を伴わなくても利用可能な場合があり、移住支援金と併用で増額される。",
    "benefit_text": "起業経費の1/2以内、上限200万円(移住支援金と併用で最大300万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "都道府県が策定する地域課題解決型の社会的事業分野で法人設立・個人事業開業をすること。実施都道府県により対象要件が異なる。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee",
        "unemployed_recent"
      ],
      "purpose": [
        "startup",
        "side_job"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.chisou.go.jp/sousei/shienkin_index.html",
    "apply_method": "事業を実施する都道府県の窓口で事業計画の審査を受け、採択後に法人設立・開業して交付申請を行う。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "uij-turn-relocation-support",
      "small-business-sustainability-subsidy-startup"
    ]
  },
  {
    "id": "single-parent-education-training-benefit",
    "name": "ひとり親家庭自立支援教育訓練給付金",
    "category": "ひとり親支援",
    "organization": "こども家庭庁・各都道府県/市区町村",
    "summary": "ひとり親家庭の父母が就業に資する教育訓練を受講・修了した場合に受講費用の一部を支給し、経済的自立を後押しする制度。",
    "benefit_text": "受講費用の60%(下限1万2,001円、上限20万円、専門実践教育訓練は最大160万円)",
    "benefit_max_yen": 1600000,
    "conditions_text": "児童扶養手当受給者またはこれと同等の所得水準にあるひとり親家庭の父母で、対象教育訓練の必要性が認められること。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time",
        "self_employed"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.cfa.go.jp/policies/hitori-oya/syokugyou-kunren",
    "apply_method": "居住する市区町村(福祉事務所等)へ事前相談し、講座受講前に対象講座の指定確認を受けたうえで修了後に申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "single-parent-vocational-training-promotion-benefit"
    ]
  },
  {
    "id": "single-parent-vocational-training-promotion-benefit",
    "name": "ひとり親家庭高等職業訓練促進給付金",
    "category": "ひとり親支援",
    "organization": "こども家庭庁・各都道府県/市区町村",
    "summary": "看護師・介護福祉士等の資格取得を目指し養成機関で修業するひとり親に対し、修業期間中の生活費を給付する制度。",
    "benefit_text": "月額10万円(住民税課税世帯は月額7万500円)、修了後さらに5万円を追加支給",
    "benefit_max_yen": 100000,
    "conditions_text": "児童扶養手当受給水準の所得のひとり親家庭の父母で、6ヶ月以上の養成機関修業により対象資格取得が見込まれること。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.cfa.go.jp/policies/hitori-oya/syokugyou-kunren",
    "apply_method": "居住する市区町村の窓口へ事前相談し、養成機関入学前に対象資格・機関の確認を受けたうえで申請する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "single-parent-education-training-benefit"
    ]
  },
  {
    "id": "tokyo-women-reemployment-support-program",
    "name": "わたしの再就職応援プログラム(女性しごと応援テラス)",
    "category": "女性支援",
    "organization": "公益財団法人東京しごと財団(東京しごとセンター)",
    "summary": "結婚・出産・育児・介護等で離職した女性向けに、キャリアカウンセリングやパソコン実習・職種別実習、職場体験を無料で提供する再就職支援プログラム。",
    "benefit_text": "全プログラム無料(個別相談は何度でも無料)",
    "benefit_max_yen": null,
    "conditions_text": "東京都内在住・在勤で再就職を目指す女性(ブランクのある方等)が対象。年齢や雇用形態を問わず利用可能。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "tokyo"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.tokyoshigoto.jp/facility/1f/women/",
    "apply_method": "東京しごとセンター(女性しごと応援テラス)の窓口またはウェブサイトから利用登録・予約をして相談やセミナーに参加する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tokyo-startup-subsidy",
    "name": "創業助成事業(東京都創業助成金)",
    "category": "創業・開業支援",
    "organization": "公益財団法人東京都中小企業振興公社(東京都)",
    "summary": "都内での創業を計画する個人や創業5年未満の中小企業者等に対し、賃借料・広告費・人件費等の経費の一部を助成する制度。",
    "benefit_text": "助成対象経費の2/3以内、上限400万円(下限100万円)",
    "benefit_max_yen": 4000000,
    "conditions_text": "都内で創業予定または創業後5年未満で、TOKYO創業ステーションのプランコンサルティング等の指定創業支援事業を利用済みであること。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee"
      ],
      "purpose": [
        "startup",
        "side_job"
      ],
      "region": [
        "tokyo"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.tokyo-sogyo-net.metro.tokyo.lg.jp/finance/sogyo_josei.html",
    "apply_method": "TOKYO創業ステーション等の指定支援事業を利用後、募集期間中に東京都中小企業振興公社へ交付申請書を提出する。",
    "source_checked_at": "2026-07-28",
    "priority": 2,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "small-business-sustainability-subsidy-startup"
    ]
  },
  {
    "id": "tokyo-women-startup-vc-support",
    "name": "東京都スタートアップ・エコシステムにおける女性活躍推進事業",
    "category": "女性支援",
    "organization": "東京都",
    "summary": "女性起業家を対象に、資金調達支援や事業計画策定支援など、起業初期段階に必要なサポートを一体的に提供する東京都の事業。",
    "benefit_text": "個別相談・支援は原則無料、資金調達(VC等)とのマッチング支援を含む",
    "benefit_max_yen": null,
    "conditions_text": "都内で起業を目指す・起業して間もない女性起業家が対象。事業計画の内容により支援メニューが異なる。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee",
        "unemployed_recent"
      ],
      "purpose": [
        "startup",
        "side_job"
      ],
      "region": [
        "tokyo"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://women-startup-vc.metro.tokyo.lg.jp/",
    "apply_method": "公式サイトで事業内容を確認し、申込フォームまたは相談窓口経由でエントリーする。",
    "source_checked_at": "2026-07-28",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "tokyo-startup-subsidy"
    ]
  },
  {
    "id": "osaka-reskilling-support-power-up",
    "name": "リスキリングサポートパワーアップ事業",
    "category": "自治体リスキリング支援",
    "organization": "大阪府(受託:株式会社ワークアカデミー)",
    "summary": "求職者・在職者向けにキャリアコンサルタントによるマンツーマン相談やオンラインセミナーを無料提供し、リスキリングによるキャリアアップを後押しする大阪府の事業。",
    "benefit_text": "相談・セミナー全て無料(オンライン・対面・AIチャットボット対応)",
    "benefit_max_yen": null,
    "conditions_text": "インターネット環境とZoomが利用できる求職者・在職中の労働者が対象。OSAKAしごとフィールドへの登録が必要な場合がある。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time",
        "unemployed_recent",
        "self_employed"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "osaka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://reskilling.shigotofield.jp/",
    "apply_method": "公式サイトの予約フォームからオンライン相談・セミナーを予約するか、対面相談デスクへ予約なしで来場する。",
    "source_checked_at": "2026-07-28",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "osaka-skillup-support-fund"
    ]
  },
  {
    "id": "fukuoka-professional-jinzai-matching",
    "name": "福岡県プロフェッショナル人材センター(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "福岡県プロフェッショナル人材センター(内閣府事業)",
    "summary": "福岡県内中小企業の経営課題解決のため、都市部人材等の副業・兼業を含むプロフェッショナル人材の活用をコーディネートする相談窓口。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で福岡県内企業を支援したい人材、および人材活用を検討する福岡県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "fukuoka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.projinzai-fukuoka.jp/",
    "apply_method": "公式サイトまたは電話・メールでセンターに相談を申し込み、副業・兼業案件のマッチングを受ける。",
    "source_checked_at": "2026-07-28",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "manabi-dx-women-recommended-courses",
    "name": "マナビDX「特に女性におすすめ」講座(受講料支援講座含む)",
    "category": "女性支援",
    "organization": "経済産業省・独立行政法人情報処理推進機構(IPA)",
    "summary": "経済産業省とIPAが運営するデジタル人材育成ポータルで、多様な働き方に活かせる女性向け講座を紹介し、一部講座は受講料支援や無償受講も可能。",
    "benefit_text": "サイト利用・会員登録不要で無料、一部講座は無料または受講料の補助あり(詳細は要確認)",
    "benefit_max_yen": null,
    "conditions_text": "特定の年齢・雇用形態要件はなく、デジタルスキルを学びたい女性であれば誰でも講座を検索・受講可能。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "side_job",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://manabi-dx.ipa.go.jp/",
    "apply_method": "マナビDXサイトで「特に女性におすすめ」カテゴリから講座を検索し、各講座提供事業者のページから直接申し込む。",
    "source_checked_at": "2026-07-28",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kanagawa-dx-reskilling-jinzai-ikusei",
    "name": "神奈川県リスキリング人材育成事業",
    "category": "自治体リスキリング支援",
    "organization": "神奈川県産業労働局",
    "summary": "県内中小企業がDX戦略・IT環境整備・業務効率化等5コースから選び、診断・オンライン学習・伴走支援を通じ従業員のリスキリングを無料で行える神奈川県の事業。",
    "benefit_text": "受講費用無料(1社最大3名まで)",
    "benefit_max_yen": null,
    "conditions_text": "神奈川県内に本社・事業所を持つ中小企業等(みなし大企業除く)が対象。書類選考制で例年5〜6月頃募集、採用は約150社程度。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "skill_up"
      ],
      "region": [
        "kanagawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kanagawa.jp/osirase/0606/dx-reskilling/index.html",
    "apply_method": "公式サイトから募集要項を確認し、企業単位で応募書類を提出。書類選考を経て採択企業が受講を開始する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kanagawa-women-career-counseling",
    "name": "かながわ女性キャリアカウンセリング相談室",
    "category": "女性支援",
    "organization": "神奈川県(マザーズハローワーク横浜内)",
    "summary": "再就職・転職を目指す女性向けに女性カウンセラーによる個別キャリアカウンセリングを無料で提供する神奈川県の相談窓口。厚木市・平塚市への出張相談もある。",
    "benefit_text": "相談・カウンセリングは無料",
    "benefit_max_yen": null,
    "conditions_text": "これから働きたい・再就職や転職を考えている女性が対象。月〜木曜はキャリア相談、第1・3金曜は女性職員、第4金曜は女性弁護士による労働相談も実施。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "kanagawa"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kanagawa.jp/docs/z4r/josei/career.html",
    "apply_method": "電話等で事前予約のうえ、マザーズハローワーク横浜内の相談室を利用する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "aichi-startup-subsidy",
    "name": "あいちスタートアップ創業支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "愛知県(事務局:株式会社ツクリエ)",
    "summary": "愛知県内で新技術活用や地域課題解決を目指す起業者・第二創業者・事業承継者に対し、補助金と伴走支援(メンタリング等)を一体で提供する制度。",
    "benefit_text": "補助対象経費の1/2以内(上限200万円、下限25万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "県内で開業登記する個人事業主・法人代表者で、デジタル技術活用による新市場開拓や地域課題解決を目指す事業計画を持つこと。",
    "tags": {
      "employment_status": [
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "aichi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://aichihojokin.com/",
    "apply_method": "電子申請システムで交付申請書・事業計画書等の必要書類を提出し、審査を経て採択される。",
    "source_checked_at": "2026-09-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "tokyo-startup-subsidy",
      "small-business-sustainability-subsidy-startup"
    ]
  },
  {
    "id": "aichi-women-reemployment-support",
    "name": "あいち子育て女性再就職サポートセンター(ママ・ジョブ・あいち)",
    "category": "女性支援",
    "organization": "愛知県労働局労働福祉課(運営:公益財団法人愛知県労働協会)",
    "summary": "出産・育児等で離職し再就職を目指す女性向けに、相談・カウンセリング、職場復帰セミナー、就職説明会、職場実習・見学会を無料で提供する愛知県の支援拠点。",
    "benefit_text": "相談・セミナー・実習はすべて無料",
    "benefit_max_yen": null,
    "conditions_text": "出産・育児等で離職し再び働きたい女性、継続就労に不安を感じる女性が対象。窓口・電話・オンラインで相談可能、託児利用も可(要事前予約)。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "aichi"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://famifure.pref.aichi.jp/womens-support/",
    "apply_method": "電話・メール・FAX・窓口で相談を予約し、カウンセリングやセミナーを利用する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "saitama-women-digital-jinzai-training",
    "name": "女性のデジタル人材育成講座(埼玉県女性キャリアセンター)",
    "category": "女性支援",
    "organization": "埼玉県女性キャリアセンター",
    "summary": "出産・子育て等で離職した女性等を対象に、WEBクリエイターコース等のデジタルスキルをオンラインで無料習得できる埼玉県の講座。在職中の受講も可能。",
    "benefit_text": "受講無料(通信費は自己負担)",
    "benefit_max_yen": null,
    "conditions_text": "埼玉県内在住または県内就業希望の女性が対象。毎月開講され各月1,000名程度募集している。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time",
        "employee"
      ],
      "purpose": [
        "skill_up",
        "side_job",
        "career_change"
      ],
      "region": [
        "saitama"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.saitama.lg.jp/swcc/joseidigital.html",
    "apply_method": "埼玉県女性キャリアセンター(電話048-601-5810)へ問い合わせ、開講月ごとの募集に申し込む。",
    "source_checked_at": "2026-09-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "saitama-startup-social-challenge-program",
    "name": "社会課題解決型創業支援プログラム(創業・ベンチャー支援センター埼玉)",
    "category": "創業・開業支援",
    "organization": "公益財団法人埼玉県産業振興公社(創業・ベンチャー支援センター埼玉)",
    "summary": "社会課題の解決につながる創業を目指す起業希望者に対し、中小企業診断士等のアドバイザーと先輩起業家が伴走支援するとともに創業経費の一部を補助するプログラム。",
    "benefit_text": "創業経費の1/2以内、最大100万円",
    "benefit_max_yen": 1000000,
    "conditions_text": "社会課題解決型の事業での創業を目指す個人・団体が対象(支援対象は例年10者程度)。詳細な居住地・業種要件は要問合せ。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "saitama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.saitama.lg.jp/a0803/sspj/syakaikadai_kanendo.html",
    "apply_method": "創業・ベンチャー支援センター埼玉へ相談のうえ、募集要項に従い応募書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "chiba-startup-support-subsidy",
    "name": "ちば創業応援助成金",
    "category": "創業・開業支援",
    "organization": "公益財団法人千葉県産業振興センター",
    "summary": "先進的アイデアの事業化や地域課題解決型の創業を目指す個人・事業者を対象に、創業経費の一部を助成する千葉県の制度。",
    "benefit_text": "対象経費の1/2以内、上限100万円",
    "benefit_max_yen": 1000000,
    "conditions_text": "千葉県内で創業予定または創業5年未満で、市町村の特定創業支援事業修了証明書取得者または県内公的インキュベーション施設入居者のいずれかに該当すること。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "chiba"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.ccjc-net.or.jp/contents_detail.php?frmId=3636",
    "apply_method": "受付審査後、外部委員によるプレゼンテーション審査を経て採択が決定する(例年4月頃募集)。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "chiba-job-support-center",
    "name": "千葉県ジョブサポートセンター(ジョブサポちば)",
    "category": "求職者支援",
    "organization": "千葉県商工労働部雇用労働課(ハローワークと連携運営)",
    "summary": "生活相談から職業相談・職業紹介までをワンストップで提供する千葉県の就労支援窓口。子育て中の女性や中高年齢者向けサービスを重点的に実施している。",
    "benefit_text": "相談・職業紹介は無料",
    "benefit_max_yen": null,
    "conditions_text": "求職者、在職中で転職を考えている人が対象。平日9-17時に加え第1・3・5土曜、火・木の夜間(17-20時)も利用可(要予約)。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time",
        "employee"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "chiba"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.chiba.lg.jp/koyou/chuukonen/jobsupport.html",
    "apply_method": "電話等で事前予約のうえジョブサポちばの窓口を利用する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "hokkaido-startup-promotion-subsidy",
    "name": "創業促進支援事業",
    "category": "創業・開業支援",
    "organization": "公益財団法人北海道中小企業総合支援センター",
    "summary": "道内に主たる事務所を設けて新規に事業を開始する個人・中小企業者の事業展開経費の一部を助成する北海道の制度。",
    "benefit_text": "対象経費の1/2以内、上限100万円",
    "benefit_max_yen": 1000000,
    "conditions_text": "道内で事務所を設置して創業する個人・中小企業者が対象。対象経費は原材料費・広告宣伝費・出展料等(公募ごとに募集要項が変わるため要確認)。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "hokkaido"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.hsc.or.jp/consul/foundation/",
    "apply_method": "直近の公募要項を確認のうえ北海道中小企業総合支援センターへ申請書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "hokkaido-professional-jinzai-matching",
    "name": "北海道プロフェッショナル人材センター(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人北海道中小企業総合支援センター(北海道委託事業)",
    "summary": "道内中小企業の経営課題解決のため、道外プロ人材の副業・兼業(業務委託契約)を含むマッチングを無料でコーディネートする北海道の相談窓口。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で道内企業を支援したい人材、および人材活用を検討する道内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "hokkaido"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://pro-jinzai-hokkaido.jp/",
    "apply_method": "電話等でセンターに相談を申し込み、副業・兼業案件のマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "fukuoka-professional-jinzai-matching"
    ]
  },
  {
    "id": "hyogo-startup-support-subsidy",
    "name": "起業家支援事業(一般事業枠)",
    "category": "創業・開業支援",
    "organization": "公益財団法人ひょうご産業活性化センター",
    "summary": "兵庫県内での起業・第二創業にかかる経費の一部を助成する制度。空き家を活用した起業の場合は助成上限が引き上げられる。",
    "benefit_text": "助成対象経費の1/2以内、上限100万円(空き家活用時は上限200万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "兵庫県内在住または居住予定で、県内で起業・第二創業を行う(予定を含む)こと。同センターの過去受給者は対象外。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "hyogo"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://web.hyogo-iic.ne.jp/shinjigyo/kigyoka",
    "apply_method": "商工会・商工会議所またはよろず支援拠点で事前相談後、オンラインフォームで応募し書面を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "hyogo-women-challenge-counseling",
    "name": "女性のためのチャレンジ相談(女性就業相談室・イーブン)",
    "category": "女性支援",
    "organization": "兵庫県立男女共同参画センター・イーブン",
    "summary": "再就職・起業・在宅ワーク等を考える女性向けに、社会保険労務士やキャリアコンサルタントによる個別相談やパソコン講座・セミナーを無料で提供する兵庫県の支援拠点。",
    "benefit_text": "相談・講座・一時保育は原則無料",
    "benefit_max_yen": null,
    "conditions_text": "再就職・起業・在宅ワーク等を考えたい女性が対象。原則毎月第1〜第4木曜日に対面・オンライン・電話で相談できる。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time",
        "self_employed"
      ],
      "purpose": [
        "career_change",
        "startup",
        "skill_up"
      ],
      "region": [
        "hyogo"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://hyogo-even.jp/joseishugyou",
    "apply_method": "予約専用電話(078-360-8554)で申し込み、対面・オンライン・電話のいずれかで相談を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "miyagi-startup-acceleration-subsidy",
    "name": "宮城県スタートアップ加速化支援事業",
    "category": "創業・開業支援",
    "organization": "公益財団法人みやぎ産業振興機構",
    "summary": "地域課題解決に資する事業での創業・第二創業・事業承継型創業を目指す中小企業者等を支援する宮城県の補助金。デジタル活用・DX推進枠は補助率・上限額が優遇される。",
    "benefit_text": "一般枠は対象経費の1/2以内(上限100万円)、デジタル活用・DX推進枠は対象経費の2/3以内(上限250万円)",
    "benefit_max_yen": 2500000,
    "conditions_text": "宮城県内に本社・本店を置き、募集開始から6ヶ月以内に創業予定、または開始前1年以内に創業した事業者等が対象。女性起業家・事業承継型創業は加点措置がある。",
    "tags": {
      "employment_status": [
        "self_employed",
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "miyagi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.joho-miyagi.or.jp/business-menu/startup",
    "apply_method": "事前に電話・メールで相談のうえ申請書類を作成し、募集期間中にみやぎ産業振興機構へ持参提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "miyagi-women-career-restart-support",
    "name": "みやぎ女性のキャリア・リスタート支援センター",
    "category": "女性支援",
    "organization": "宮城県(みやぎジョブカフェ内)",
    "summary": "子育て・介護・不妊治療等で離職した女性の再就職を支援する宮城県の拠点。専属キャリアコンサルタントによる個別カウンセリングやセミナーを無料で提供する。",
    "benefit_text": "カウンセリング・セミナーはすべて無料",
    "benefit_max_yen": null,
    "conditions_text": "家庭と仕事の両立に悩む、就労していない女性が対象(子育て中の方・ブランクがある方など)。平日(月〜金)に対面・オンラインで利用でき、利用中の一時保育の費用補助制度もある。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "miyagi"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://my-musubi.pref.miyagi.jp/mrestart/",
    "apply_method": "予約フォーム(サイト登録後)または電話(022-774-6977)で予約し、平日(月〜金)10:00〜18:00に対面またはオンラインで1回90分程度のカウンセリングを受ける。",
    "source_checked_at": "2026-09-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "aomori-startup-subsidy",
    "name": "あおもり起業支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人21あおもり産業総合支援センター(青森県委託事業)",
    "summary": "青森県内で移住者・若者・女性がデジタル技術で地域課題を解決する起業や、事業承継・第二創業を行う際の経費を補助する制度。創業予定者も対象。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "青森県へ移住(予定含む)した方、県内在住の若者・女性、デジタル技術活用で地域課題解決を目指す起業者、事業承継・第二創業実施者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup",
        "career_change"
      ],
      "region": [
        "aomori"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.21aomori.or.jp/topics/35989",
    "apply_method": "所定の申請書類・事業計画書等を21あおもり産業総合支援センターへ郵送または持参で提出し、審査を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "aomori-professional-jinzai-matching",
    "name": "青森県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "青森県プロフェッショナル人材戦略拠点(一般社団法人青森県工業会/青森県委託事業)",
    "summary": "県内中堅・中小企業の経営革新のため、管理職・専門スキルを持つプロフェッショナル人材の採用や副業・兼業人材としての活用をコーディネートする相談拠点。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "県内企業で副業・兼業として働きたい専門スキルを持つ人材、および人材を求める県内中堅・中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "aomori"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://aopro.jp/",
    "apply_method": "電話またはメールで拠点に相談を申し込み、民間人材ビジネス事業者と連携したマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "iwate-startup-subsidy",
    "name": "岩手県地方創生起業支援金",
    "category": "創業・開業支援",
    "organization": "岩手県商工労働観光部経営支援課(執行団体:岩手県中小企業団体中央会)",
    "summary": "地域課題解決に資するサービスをデジタル技術を活用して提供する起業や、Society5.0関連分野での事業承継・第二創業を行う個人・法人に支援金を交付し、伴走支援も行う。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "支給対象事業期間完了日までに個人事業の開業届出または法人設立を行う、岩手県内に居住する創業予定者・創業者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup",
        "career_change"
      ],
      "region": [
        "iwate"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.startup-iwate.pref.iwate.jp/support_list/1670/",
    "apply_method": "執行団体(岩手県中小企業団体中央会)のサイトから公募要領・申請様式をダウンロードし、必要書類を添えて提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "iwate-professional-jinzai-matching",
    "name": "岩手県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "岩手県プロフェッショナル人材戦略拠点(公益財団法人いわて産業振興センター)",
    "summary": "県内中小企業の経営改善・新事業展開を支援するため、実務経験豊富なプロフェッショナル人材や、リモートワーク中心の副業・兼業人材とのマッチングを行う相談拠点。",
    "benefit_text": "相談・マッチング支援は無料(成約時に人材紹介会社への手数料が発生する場合あり)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業として岩手県内企業の業務に携わりたい実務経験のある人材、および人材を求める県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "iwate"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.joho-iwate.or.jp/prof",
    "apply_method": "電話・メール、またはWebの「副業・兼業人材調査票」から拠点に問い合わせ、マッチング支援を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "akita-digital-academy",
    "name": "あきたデジタルアカデミー",
    "category": "自治体リスキリング支援",
    "organization": "秋田県(秋田県デジタル人材育成プログラム推進事業)",
    "summary": "デジタル人材として秋田県内での就職を目指す人向けの無料研修プログラム。ITスキル・AIスキルの基礎習得から就職・転職活動のトレーニング、就業支援まで一貫サポートする。",
    "benefit_text": "受講・研修・就業支援はすべて無料",
    "benefit_max_yen": null,
    "conditions_text": "秋田県内での就職を希望する大学生・専門学校生・求職者・在職者・移住希望者等。居住地不問でU・I・Jターン希望の県外在住者も対象。",
    "tags": {
      "employment_status": [
        "employee",
        "unemployed_recent",
        "student"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "akita"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.akita.lg.jp/pages/archive/98633",
    "apply_method": "秋田県の募集ページにある申込フォームから受講を申し込む。令和8年度(研修は令和8年11月〜令和9年2月)の募集は令和8年9月30日で締め切られた。次回の募集は秋田県の募集ページで確認する。",
    "source_checked_at": "2026-10-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "akita-startup-subsidy-youth",
    "name": "秋田県起業支援事業費補助金(若者起業家応援枠)",
    "category": "創業・開業支援",
    "organization": "秋田県産業労働部新産業創造課",
    "summary": "秋田県内で新たに起業する40歳未満の若者を対象に、起業に必要な経費の一部を補助する制度。Aターン(県外からのU・Iターン)・移住者は上限額が優遇される。",
    "benefit_text": "補助対象経費の1/2以内、上限100万円(県外から転居する人・転居後36か月以内の人・県内の地域おこし協力隊経験者は上限150万円)",
    "benefit_max_yen": 1500000,
    "conditions_text": "応募日時点で40歳未満(学生含む)、秋田県内で新たに起業する者または起業後12か月以内の者で、主たる事業所を県内に置くこと。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "akita"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        39
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.akita.lg.jp/pages/archive/88411",
    "apply_method": "最寄りの商工会または商工会議所に相談のうえ、申請書類一式を提出する。令和8年度の募集(令和8年4月1日〜6月12日)は終了した。",
    "source_checked_at": "2026-10-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "akita-professional-jinzai-matching",
    "name": "秋田県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "秋田県プロフェッショナル人材戦略拠点(公益財団法人あきた企業活性化センター)",
    "summary": "経営課題解決や成長戦略に取り組む県内企業に対し、プロフェッショナル人材の獲得や副業・兼業による外部人材の活用を支援する拠点。人材紹介手数料の一部助成もあり。",
    "benefit_text": "相談・マッチング支援は無料(人材紹介手数料の一部助成制度あり)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で秋田県内企業の業務委託を受けたい専門人材、および人材を求める県内企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "akita"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.akita-projin.com/second-job",
    "apply_method": "電話・メールで拠点に相談し、マネージャーによるマッチング支援を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamagata-startup-subsidy",
    "name": "やまがたチャレンジ創業応援事業費補助金",
    "category": "創業・開業支援",
    "organization": "山形県(執行:山形県内商工会議所・商工会等ネットワーク)",
    "summary": "県内7地域の商工支援ネットワークが連携し、創業予定者・創業者の経費を助成する制度。女性・若者創業型やUIターン型など要件に応じて加算があり最大140万円。",
    "benefit_text": "一般型は補助対象経費の1/2以内・上限50万円。女性・若者創業型等の要件加算で最大140万円",
    "benefit_max_yen": 1400000,
    "conditions_text": "山形県内で新たに創業する者、または創業して間もない者。女性・35歳以下・55歳以上・UIターン等の要件により補助上限が加算される。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup",
        "career_change"
      ],
      "region": [
        "yamagata"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.yamagata-cci.or.jp/sogyo-ouen/",
    "apply_method": "募集要領を確認のうえ、事業計画書等の必要書類を最寄りの商工会議所・商工会経由で提出する。令和8年度の申請受付は6月19日で終了した。",
    "source_checked_at": "2026-11-01",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamagata-professional-jinzai-matching",
    "name": "山形県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "山形県プロフェッショナル人材戦略拠点(公益財団法人山形県企業振興公社等)",
    "summary": "山形県内中小企業のプロフェッショナル人材受け入れをコーディネートする拠点。移住型・通常枠・新規利用枠に分かれ、副業・兼業人材の活用支援にも力を入れている。",
    "benefit_text": "相談・マッチング支援は無料(企業向け受入経費補助あり)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で山形県内企業の業務に携わりたい人材、および人材を求める県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "yamagata"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://pro-yamagata.com/",
    "apply_method": "電話または問い合わせフォームで拠点に相談し、マッチング支援を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamagata-women-career-restart",
    "name": "やまがたで働きたい 女性のキャリア・リスタート応援サイト",
    "category": "女性支援",
    "organization": "山形県産業労働部(委託:キャリアバンク株式会社)",
    "summary": "山形県内で再就職・転職を目指す20代~50代女性向けに、キャリアカウンセリング、セミナー、インターンシップ、企業交流会等を無料で提供する県委託事業。",
    "benefit_text": "相談・カウンセリング・セミナー・インターンシップはすべて無料",
    "benefit_max_yen": null,
    "conditions_text": "山形県内で就職・再就職を希望するおおむね20歳~50歳未満の女性が対象。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "yamagata"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        20,
        49
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://yamagata-woman.biz/",
    "apply_method": "公式サイトまたは電話(023-673-0515)から相談・セミナー参加を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "fukushima-startup-subsidy",
    "name": "福島県地域課題解決型起業支援事業補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人福島県産業振興センター(福島県委託事業)",
    "summary": "福島県内で地域課題解決に取り組む社会的起業家・第二創業者を対象に、創業経費の一部を補助する制度。県内居住者に加え、期限までの移住予定者も対象。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "福島県内に居住または期限までに移住予定で、原則として事業経営の経験がなく、指定期間内に個人開業または法人設立を行う予定の者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup",
        "career_change"
      ],
      "region": [
        "fukushima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.fukushima-iju.jp/support/detail_379.html",
    "apply_method": "事業計画書・住民票・県税納税証明書等を添えて福島県産業振興センターへ郵送または持参で提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "fukushima-professional-jinzai-matching",
    "name": "福島県副業人材等マッチングサイト",
    "category": "副業・兼業人材マッチング支援",
    "organization": "福島県商工労働部経営金融課/福島県プロフェッショナル人材戦略拠点",
    "summary": "県内事業者が抱える経営課題を、都市部の専門スキルを持つ副業・兼業人材が解決するためのマッチングサイト。事業者と人材が直接応募し合える仕組みを提供。",
    "benefit_text": "サイト登録・マッチングは無料",
    "benefit_max_yen": null,
    "conditions_text": "福島県内企業の課題解決に副業で貢献したい専門スキルを持つ人材、および人材を求める県内事業者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "fukushima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://pro-fukushima.com/",
    "apply_method": "マッチングサイトに登録し、事業者からの募集案件に直接応募する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ibaraki-chiiki-kadai-kigyo-shien",
    "name": "茨城県地域課題解決型起業支援事業",
    "category": "創業・開業支援",
    "organization": "茨城県産業戦略部(実施:株式会社ひたちなかテクノセンター)",
    "summary": "地域課題を解決する社会的事業分野での新規起業や、高付加価値産業分野での事業承継・第二創業を行う個人・法人に経費の一部を補助する制度。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "令和8年4月1日以降に県内で地域課題解決型の社会的事業を新たに起業(法人登記・個人事業開業届)する方、または高付加価値産業分野で事業承継・第二創業する方が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "ibaraki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.ibaraki.jp/shokorodo/sangi/chiikikadai.html",
    "apply_method": "公募期間中に株式会社ひたちなかテクノセンターのサイトから募集要領・応募様式をダウンロードし申請書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ibaraki-josei-wakamono-shogaisha-sogyo-yushi",
    "name": "女性・若者・障害者創業支援融資",
    "category": "創業・開業支援",
    "organization": "茨城県産業戦略部産業政策課",
    "summary": "県内で創業する女性・35歳未満の若者・障害者を対象に、設備資金や運転資金を低利で融資する制度(既存の創業支援融資と合算で上限3,500万円)。",
    "benefit_text": "融資上限3,500万円(既存創業支援融資との合算)",
    "benefit_max_yen": 35000000,
    "conditions_text": "県内に住所を有する女性、35歳未満の若者、または障害者手帳所持者で、事業開始から5年以内、または開始予定が1〜2か月以内の方が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "ibaraki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.ibaraki.jp/shokorodo/sansei/kinyu/shosei/yushi/jyosei.html",
    "apply_method": "商工会・商工会議所または茨城県中小企業団体中央会へ認定申請し、保証協会・金融機関の審査を経て融資実行となる。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ibaraki-reskilling-digital-literacy-course",
    "name": "茨城県認定リスキリング教育プログラム デジタルリテラシー実践講座",
    "category": "自治体リスキリング支援",
    "organization": "茨城県産業戦略部産業人材育成課",
    "summary": "在職者や個人事業主向けに、経営幹部・業務改善担当・事務担当など役割別にデジタルスキルを学べる県認定講座。宣言企業社員は受講料半額。",
    "benefit_text": "受講料11,000円〜16,500円(いばらきリスキリング推進宣言企業社員は半額)",
    "benefit_max_yen": null,
    "conditions_text": "県内在職者・個人事業主が対象。コースにより経営幹部向け・業務改善担当向け・事務担当向けなどに分かれる。求職者限定ではない。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "skill_up"
      ],
      "region": [
        "ibaraki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.ibaraki.jp/soshiki/shokorodo/sanjin/jissen.html",
    "apply_method": "いばらきリスキリングポータルサイトの参加申込フォーム(Googleフォーム)から申し込む。各コース開始日の1週間前が締切。",
    "source_checked_at": "2026-07-29",
    "priority": 4,
    "related_offers": [
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tochigi-chiiki-kadai-sogyo-hojokin",
    "name": "地域課題解決型創業支援補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人栃木県産業振興センター",
    "summary": "地域課題の解決に資する事業で新たに創業する方を対象に、創業に必要な経費の一部を補助する制度。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "栃木県内で地域課題解決に資する事業を新たに創業する方が対象。募集期間内に開業予定の会社員等も申請可能。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "tochigi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.tochigi-iin.or.jp/home/2/5/1.html",
    "apply_method": "公募期間中に募集要項・様式をダウンロードし、栃木県産業振興センターへ申請書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tochigi-josei-katsuyaku-project2026",
    "name": "とちぎ女性活躍推進プロジェクト2026(おしごと相談ルーム等)",
    "category": "女性支援",
    "organization": "栃木県人権男女共同参画課(運営:パルティとちぎ男女共同参画センター)",
    "summary": "しばらく働いていない女性の再就職や資格取得の悩みに、女性キャリアカウンセラーが無料で個別相談・研修を行う支援プロジェクト。",
    "benefit_text": "相談・研修は無料",
    "benefit_max_yen": null,
    "conditions_text": "再就職やキャリアに不安を持つ栃木県内の女性が対象。毎月第2・第4水曜にパルティで個別相談を実施している。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "tochigi"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.parti.jp/soudan/03.html",
    "apply_method": "パルティとちぎ男女共同参画センターへ電話または来所で直接相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 4,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tochigi-digital-women-workshare",
    "name": "栃木県女性デジタルワークシェアリングモデル事業(とちぎでじたるわ〜く女子プロジェクト)",
    "category": "IT・デジタル人材育成",
    "organization": "栃木県(受託:株式会社MAIA)",
    "summary": "多様な働き方を希望する女性向けに、デジタルスキルを学び在宅ワーク等につなげる有料のオンライン講座を提供する事業。",
    "benefit_text": "受講料33,000円(税込)",
    "benefit_max_yen": null,
    "conditions_text": "栃木県内在住18歳以上の女性で、就労意欲がありWindowsパソコン・Wi-Fi環境・Gmailアドレスを持つ方が対象。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "side_job"
      ],
      "region": [
        "tochigi"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        18,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://digital-women.maia.co.jp/tochigi/",
    "apply_method": "公式サイトの説明会に参加またはアーカイブ動画視聴後、申込フォームから登録・受講料決済を行う。",
    "source_checked_at": "2026-07-29",
    "priority": 4,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "gunma-maitsuru-project",
    "name": "MAITSURUプロジェクト(IT人材育成×女性就労支援)",
    "category": "女性支援",
    "organization": "群馬県産業経済部労働政策課人材活躍支援室",
    "summary": "育児・介護等で離職した女性や非正規から正規雇用を目指す女性向けに、デジタルツール研修とキャリア支援を無料で提供し就労・キャリアアップにつなげる事業。",
    "benefit_text": "受講無料",
    "benefit_max_yen": null,
    "conditions_text": "群馬県内在住で、育児・介護等により離職し再就職を目指す女性、または非正規雇用から正規雇用への転換を目指す女性が対象。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "gunma"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.gunma.jp/site/maitsuru/",
    "apply_method": "群馬県公式サイトまたは特設サイトで受講生募集案内を確認し、応募フォームから申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "gunma-cross-start-hojokin",
    "name": "ぐんまクロススタート補助金(起業支援金)",
    "category": "創業・開業支援",
    "organization": "公益財団法人群馬県産業支援機構",
    "summary": "群馬県内で個人事業を開業または法人を設立し代表者となる方に、起業に要する経費の一部を補助する制度。",
    "benefit_text": "補助対象経費の1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "令和8年4月1日〜令和9年1月31日に群馬県内で個人事業の開業届出または法人設立を行い代表者となる方が対象。応募時点では会社員等でも申請可能。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "gunma"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.g-inf.or.jp/html/startup_002.html",
    "apply_method": "公募期間中に群馬県産業支援機構のサイトから公募要項・様式をダウンロードし申請書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "niigata-digital-jinzai-reskilling",
    "name": "新潟県デジタル人材リスキリング支援事業",
    "category": "IT・デジタル人材育成",
    "organization": "新潟県産業労働部雇用能力開発課",
    "summary": "非正規労働者や求職者を主対象に、ITスキルアップ・デジタル技術基礎を低価格で学べるオンライン講座を提供する事業。",
    "benefit_text": "受講料2,900円",
    "benefit_max_yen": null,
    "conditions_text": "主に非正規雇用で働く方や求職者が対象。ITスキルアップコースとデジタル技術基礎コースの2コースを開設している。",
    "tags": {
      "employment_status": [
        "part_time",
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "niigata"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.niigata-digital-jinzai-reskilling.com/",
    "apply_method": "公式サイトまたはITスキルアップコース専用ページ(school.moripower.jp/itskill/)から申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "niigata-kigyo-challenge-ouen",
    "name": "起業チャレンジ応援事業",
    "category": "創業・開業支援",
    "organization": "公益財団法人にいがた産業創造機構(NICO)",
    "summary": "デジタル技術を活用して地域課題・社会課題の解決に取り組む、新潟県内での新たな起業を対象に、創業に必要な経費の一部を助成する制度。会社員等は交付決定後2か月以内の退職が条件。",
    "benefit_text": "補助対象経費の1/2以内、下限50万円〜上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "デジタル技術(キャッシュレス決済・Web予約・EC・SNS発信等)を活用し、新潟県内の地域課題・社会課題の解決に資する事業で新たに起業する方が対象(課題解決を主目的としない単なる飲食業・美容業等は対象外)。商工会・商工会議所等の確認書の取得が必要。申請時に会社等に所属する場合は交付決定後2か月以内に退職することが必要で、副業としての起業は対象外。",
    "tags": {
      "employment_status": [
        "employee",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "niigata"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.nico.or.jp/sien/hojokin/86373/",
    "apply_method": "公式ページの申請資格チェックリストを確認してNICOに問い合わせたうえで(必須)、事前確認団体(商工会・商工会議所・金融機関・新潟県よろず支援拠点)で確認書の発行を受け、申請書類一式をNICOへ簡易書留で郵送または持参する。令和8年度の募集は一次・二次とも締め切られた(二次は令和8年9月11日まで)。",
    "source_checked_at": "2026-10-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamanashi-chiiki-kadai-kigyo-shienkin",
    "name": "やまなし地域課題解決型起業支援金",
    "category": "創業・開業支援",
    "organization": "山梨県産業政策部スタートアップ・経営支援課",
    "summary": "地域課題解決を目的とした新規起業や、高付加価値産業分野での事業承継・第二創業を行う方に経費の一部を補助する制度。",
    "benefit_text": "補助対象経費の1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "令和8年4月1日〜事業完了日までに山梨県内で新規起業(個人事業開業または法人設立)、または事業承継・第二創業する方。現在未居住でも事業完了までに県内居住予定なら対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "yamanashi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.yamanashi.jp/startup/sogyo/r8kigyousiennkinnbosyuu.html",
    "apply_method": "募集期間内にエントリーし、書類審査・オンラインプレゼン審査・個別面談を経て採択される。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamanashi-chiiki-kasseika-koyo-sozo-project2",
    "name": "やまなし地域活性化雇用創造プロジェクト(第2期)",
    "category": "自治体リスキリング支援",
    "organization": "山梨県産業政策部産業政策課",
    "summary": "求職者向けに製造業・情報通信業・医療福祉業等の良質な雇用へつなげる無料の職業訓練・キャリアアップ講座を提供する事業。",
    "benefit_text": "受講無料(キャリアアップ・ユニバーシティ講座等)",
    "benefit_max_yen": null,
    "conditions_text": "新卒学生や就職氷河期世代を含む一般求職者が対象。所定内給与21万4,900円以上等の良質な雇用への就職を目指す方向け。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "student"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "yamanashi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.yamanashi.jp/shouko-kik/chipuro2.html",
    "apply_method": "キャリアアップ・ユニバーシティサイト(yamanashi-cuu.jp)の講座申込ページから申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 4,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamanashi-professional-jinzai-fukugyo-kengyo",
    "name": "山梨県プロフェッショナル人材戦略拠点 副業・兼業人材マッチング支援",
    "category": "副業・兼業人材マッチング支援",
    "organization": "公益財団法人やまなし産業支援機構",
    "summary": "都市部等の専門人材が副業・兼業で山梨県内中小企業の経営課題解決や新事業立ち上げに関われるよう、無料でマッチング支援を行う事業。",
    "benefit_text": "マッチング支援は無料(直接の金銭給付なし)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業(業務委託)や転職で山梨県内の中小企業に関わりたい専門人材が対象。拠点の相談窓口は県内企業向けで、個人は拠点に登録している人材紹介事業者を通じて案件の紹介を受ける。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job"
      ],
      "region": [
        "yamanashi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://y-projinzai.com/agency/",
    "apply_method": "拠点サイトの「登録人材紹介事業者のご案内」に載っている人材紹介事業者に登録し、山梨県内企業の副業・兼業・常勤の案件を紹介してもらう。拠点の電話相談(055-243-1870、平日8:30〜17:15)とWEB相談フォームは、人材を求める県内企業向けの窓口。",
    "source_checked_at": "2026-10-20",
    "priority": 5,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nagano-digichalle-shinshu",
    "name": "デジチャレ信州",
    "category": "女性支援",
    "organization": "長野県産業労働部産業人材育成課",
    "summary": "就職・起業を希望する女性向けに、Webデザインや再就職支援、ITステップアップ等を学べる6か月間の職業訓練を無料で提供する事業。",
    "benefit_text": "受講無料",
    "benefit_max_yen": null,
    "conditions_text": "長野県内在住(移住予定者含む)の18歳以上で、訓練修了後に就職・起業を希望する女性。6か月間の訓練を受講できる方が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "skill_up",
        "career_change",
        "startup"
      ],
      "region": [
        "nagano"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        18,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nagano.lg.jp/jinzai/digichalleshinsyu.html",
    "apply_method": "オンライン申込フォームから応募し、選考を経て受講が決定する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nagano-social-business-sogyo-shienkin",
    "name": "長野県ソーシャル・ビジネス創業支援金",
    "category": "創業・開業支援",
    "organization": "公益財団法人長野県産業振興機構",
    "summary": "地域課題をデジタル技術活用によりビジネスで解決するソーシャル・イノベーションの創業を対象に、経費の一部を補助する制度。",
    "benefit_text": "補助対象経費の1/2以下、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "令和8年4月7日〜令和9年1月31日に個人事業の開業届提出、法人設立、または事業承継・第二創業を行い代表者となる方。県内居住(予定含む)が必須。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "nagano"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.nice-o.or.jp/info/info-71628/",
    "apply_method": "郵送またはメールでPDF形式の申請書類一式を長野県産業振興機構に提出する(期日厳守)。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tottori-startup-try-subsidy",
    "name": "鳥取県起業創業トライ補助金",
    "category": "創業・開業支援",
    "organization": "鳥取県商工労働部産業未来創造課産業支援担当",
    "summary": "新規事業のアイデアや技術を活かし、支援機関の伴走支援を受けながら事業に取り組む創業者・企業の経費の一部を補助する鳥取県独自の制度。",
    "benefit_text": "補助率1/2、上限300万円",
    "benefit_max_yen": 3000000,
    "conditions_text": "申請日から12か月以内に県内で創業予定、または創業後12か月未満の個人・団体が対象。支援機関の継続的な伴走支援を受けることが必須条件。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "tottori"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.tottori.lg.jp/277668.htm",
    "apply_method": "産業未来創造課から様式をダウンロードし、必要書類を持参または郵送で提出後、書面審査とプレゼン審査を経て採択。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tottori-digital-jinzai-program",
    "name": "鳥取県デジタル人材育成プログラム",
    "category": "自治体リスキリング支援",
    "organization": "鳥取県商工労働部雇用人材局産業人材課",
    "summary": "離職者・求職者向けにプログラミングやWebデザイン等を学べる約5か月間の無料オンライン学習カリキュラムを提供し、参画企業とのマッチングも支援する制度。",
    "benefit_text": "受講料無料(自己都合の途中離脱時は費用請求の可能性あり)",
    "benefit_max_yen": null,
    "conditions_text": "離職者・求職者が対象(学生は対象外)。県外在住者も参加可能だが、就職決定後に県内へ移住・定住する意思が必要。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "tottori"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.digital-tottori.com/",
    "apply_method": "オンライン説明会に参加後、専用サイトから本申込みを行う。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shimane-region-issue-startup-subsidy",
    "name": "地域課題解決型しまね起業支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "島根県商工労働部中小企業課",
    "summary": "中山間地域・離島の生活機能確保やまちづくり、子育て、高齢者福祉など地域課題解決に資する社会的事業での起業・事業承継・第二創業を支援する補助金。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "公募開始日以降に個人事業の開業届出または法人設立を行い代表者となる者が対象。現職の会社員でもこれから起業する予定であれば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "shimane"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.shimane.lg.jp/industry/syoko/sangyo/kigyo/kigyo_sien/wakuwaushimane.html",
    "apply_method": "起業予定地の市町村窓口で地域課題適合性を確認後、商工会・商工会議所へ申請書類一式を提出。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shimane-kaigo-fukushishi-shugaku-shikin",
    "name": "介護福祉士等修学資金貸付事業",
    "category": "介護・福祉資格取得支援",
    "organization": "社会福祉法人島根県社会福祉協議会生活支援部福祉資金係",
    "summary": "介護福祉士・社会福祉士の資格取得を目指す養成施設の学生に修学資金等を貸し付け、卒業後に県内施設で一定期間従事すれば返還を全額免除する制度。",
    "benefit_text": "修学資金月額5万円(生活保護世帯は入学準備金20万円・就職準備金20万円等も加算)、国家試験受験対策費用は年度あたり最大4万円",
    "benefit_max_yen": null,
    "conditions_text": "県内の介護福祉士等養成施設に在学し、県内住民登録または県内施設での修学を行い、卒業後に県内社会福祉施設等での勤務意思がある学生が対象。卒業後1年以内に登録し県内施設で一定期間(通常5年、過疎地域等は3年)従事すれば返還全額免除。",
    "tags": {
      "employment_status": [
        "student"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "shimane"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www1.pref.shimane.lg.jp/medical/fukushi/kourei/kaigozinnzaikakuho/shakaikaigo/syuugaku.html",
    "apply_method": "島根県社会福祉協議会の募集要項を確認し、申請書類を提出して審査後に貸付決定。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "okayama-region-issue-startup-subsidy",
    "name": "岡山県地域課題解決型起業支援金",
    "category": "創業・開業支援",
    "organization": "岡山県産業労働部経営支援課(事務局:公益財団法人岡山県産業振興財団)",
    "summary": "地域課題の解決を目的とした岡山県内での起業・事業承継・第二創業に要する経費を補助し、伴走支援も行う制度。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "指定期間内に岡山県内で起業する者、事業承継または第二創業する者が対象。県内居住または事業完了日までに県内へ移住予定であることが必要。現職の会社員でもこれから起業する予定であれば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "okayama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.okayama.jp/page/969485.html",
    "apply_method": "公募要項を確認し申請書類を提出、審査(書面・プレゼン等)を経て採択後に伴走支援を受けながら事業を実施。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "okayama-digital-joshi-project",
    "name": "岡山県地域デジタル女子人材育成・就業事業(愛称:岡山でじたる女子プロジェクト)",
    "category": "女性支援",
    "organization": "岡山県総合政策局政策推進課",
    "summary": "就業を希望する女性向けに、企業ニーズの高いデジタルスキルをオンライン学習と伴走支援で身につけられる無料リスキリングプログラム。",
    "benefit_text": "受講料無料",
    "benefit_max_yen": null,
    "conditions_text": "岡山県在住の18歳以上の女性で、学習用のPC・Wi-Fi環境がありMicrosoft Officeを利用できる者が対象。オンライン説明会参加(アーカイブ視聴可)が申込の必須条件。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "side_job",
        "career_change"
      ],
      "region": [
        "okayama"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        18,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://digital-women.maia.co.jp/okayama/",
    "apply_method": "オンライン説明会に参加(またはアーカイブ視聴)後、特設サイトから受講申込を行う(定員あり)。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "hiroshima-chusankan-startup-subsidy",
    "name": "広島県中山間地域課題解決型起業支援事業(起業支援金)",
    "category": "創業・開業支援",
    "organization": "広島県(事務局:株式会社エル・ティー・エス)",
    "summary": "広島県の中山間地域において、デジタル技術を活用して地域課題解決に取り組む起業・事業承継・第二創業を支援する補助金。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "公募開始日以降、事業完了日までに個人事業の開業または法人設立を行い代表者となることが条件。現職の会社員でもこれから起業する予定であれば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "hiroshima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://hiroshima-kigyoshien.com/",
    "apply_method": "必要書類を準備しメールまたは郵送で提出、資格審査・書面審査を経て採択後に交付決定、事業完了後に実績報告して精算払いを受ける。令和8年度の募集は終了した(令和9年度の実施は決まり次第、公式サイトで告知される)。",
    "source_checked_at": "2026-10-20",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "hiroshima-professional-jinzai-kyoten",
    "name": "広島県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "広島県産業人材課",
    "summary": "都市部等のプロフェッショナル人材による副業・兼業を通じて県内中小企業の経営課題解決を後押しするマッチング拠点。個人は登録人材紹介会社経由で案件に登録できる。",
    "benefit_text": "相談・マッチング支援は無料(金銭的な補助は企業向けのみ)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で地方企業を支援したい会社員や専門人材が対象。個人への直接給付はなく、登録人材紹介会社を通じたマッチングにより副業案件が紹介される。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "hiroshima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.hiroshima.lg.jp/site/pro-kyoten/fukugyou-kengyou.html",
    "apply_method": "拠点サイトに掲載された登録人材紹介会社を通じて登録し、企業とのマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamaguchi-startup-subsidy",
    "name": "やまぐち創業補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人やまぐち産業振興財団",
    "summary": "山口県の総合計画に関連する社会的事業の創業を支援し、地域課題解決型の地方創生を実現するための補助金。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "山口県内で新たな創業での事業展開を目指す者が対象。他の創業補助金と同様、これから開業予定の会社員も含まれると考えられるが、詳細は公募要領での個別確認が必要。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "yamaguchi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://yipf.or.jp/subsidy/%E4%BB%A4%E5%92%8C%EF%BC%98%E5%B9%B4%E5%BA%A6%E3%82%84%E3%81%BE%E3%81%90%E3%81%A1%E5%89%B5%E6%A5%AD%E8%A3%9C%E5%8A%A9%E9%87%91%E3%81%AE%E5%85%AC%E5%8B%9F%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/",
    "apply_method": "公募要領を確認し、補助事業計画書等の応募書類をWord形式で作成して提出、審査を経て採択される。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "yamaguchi-professional-jinzai-kyoten",
    "name": "山口県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "山口県プロフェッショナル人材戦略拠点",
    "summary": "都市部等のプロフェッショナル人材と山口県内中小企業とのマッチングを行い、常勤採用や副業・兼業での経営課題解決を支援する拠点。",
    "benefit_text": "相談・マッチング支援は無料(金銭的な補助は企業向けのみ)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい会社員や専門人材が対象。個人への直接給付はなく、民間人材ビジネス事業者を介したマッチングにより副業案件が紹介される。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "yamaguchi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://yg-pro.jp/jigyogaiyo/",
    "apply_method": "拠点に電話またはフォームで相談・登録し、民間人材ビジネス事業者経由で企業とのマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tokushima-startup-promotion-subsidy",
    "name": "とくしま創業促進費補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人とくしま産業振興機構",
    "summary": "デジタル技術を活用した地域課題解決につながる徳島県内での創業や、事業承継・第二創業を支援する補助金。",
    "benefit_text": "補助率1/2以内、スタートアップ枠上限200万円・一般枠上限100万円(通常は上限50万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "交付決定日以降、補助事業期間完了日までに個人事業の開業届出または法人設立を行い代表者となる者が対象。県内居住または事業完了日までの県内移住予定が必須。現職の会社員でもこれから開業する予定であれば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "tokushima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.our-think.or.jp/328532/",
    "apply_method": "事前相談を予約したうえで、交付申請書・事業計画書等を持参・郵送・メール等で提出し審査を受ける。令和8年度の募集(一次:令和8年4月6日〜5月20日、二次:7月15日〜8月20日)は終了した。",
    "source_checked_at": "2026-10-20",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "tokushima-professional-jinzai-kyoten",
    "name": "徳島県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "徳島県経済産業部産業成長推進課(拠点運営:公益財団法人とくしま産業振興機構)",
    "summary": "都市部等の専門人材と徳島県内中小企業をマッチングし、副業・兼業形態での経営課題解決を促進する拠点。",
    "benefit_text": "相談・マッチング支援は無料(金銭的な補助は企業向けのみ)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい会社員や専門人材が対象。個人への直接給付はなく、拠点の支援を受けた人材紹介事業者を通じて副業・兼業がマッチングされる。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "tokushima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.our-think.or.jp/292986-2/",
    "apply_method": "拠点に相談し、連携する人材紹介事業者を通じて登録・企業とのマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kagawa-startup-support-subsidy",
    "name": "起業等スタートアップ支援補助金(地域課題解決型)",
    "category": "創業・開業支援",
    "organization": "公益財団法人かがわ産業支援財団",
    "summary": "デジタル技術を活用して地域課題解決に取り組む香川県内での起業・事業承継・第二創業の経費を補助し、伴走支援も行う制度。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "指定期間内に個人開業または会社設立を香川県内で行いその代表者となる者が対象(事業承継・第二創業も含む)。現職の会社員でもこれから起業する予定であれば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "kagawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.kagawa-isf.jp/support/fund/startup/",
    "apply_method": "伴走支援員に事前相談し、複数回の指導を受けたうえで申請書類を郵送または持参で提出。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "kagawa-tokyo-iju-shien-kin"
    ]
  },
  {
    "id": "kagawa-tokyo-iju-shien-kin",
    "name": "東京圏移住支援事業補助金(香川県)",
    "category": "移住支援",
    "organization": "香川県政策部地域活力推進課",
    "summary": "東京23区在住者等が香川県内に移住し、起業やプロフェッショナル人材事業の活用による就業など県指定の要件を満たした場合に支給する移住+就業(起業)セット型の支援金。",
    "benefit_text": "2人以上世帯100万円・単身世帯60万円(市町により増減あり)、18歳未満の子1人につき最大100万円の子育て加算あり",
    "benefit_max_yen": 1000000,
    "conditions_text": "転入直前の10年間で通算5年以上・直前1年以上東京23区に在住していた者が対象。移住後、香川県の起業等スタートアップ支援補助金の交付決定を受けた場合やプロフェッショナル人材事業の活用による就業など、県指定の就業要件のいずれかを満たす必要がある。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup",
        "side_job",
        "career_change"
      ],
      "region": [
        "kagawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kagawa.lg.jp/chiiki/iju/izyusienkin.html",
    "apply_method": "転入後(原則1年以内)に移住先の市町移住・定住担当窓口へ申請書と必要書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "kagawa-startup-support-subsidy"
    ]
  },
  {
    "id": "ehime-cup-business-plan",
    "name": "EHIME CUP(愛媛No.1ビジネスプラン決定戦)",
    "category": "創業・開業支援",
    "organization": "愛媛県(運営:株式会社ローカル大学)",
    "summary": "県内外から新規事業アイデアを募る愛媛県最大級のビジネスプランコンテスト。優勝者には愛媛県内での創業・事業化を条件に賞金が授与される。",
    "benefit_text": "優勝賞金 最大300万円",
    "benefit_max_yen": 3000000,
    "conditions_text": "創業前の会社員や起業を志す個人、事業承継者など幅広い挑戦者が対象で、県内在住要件はない。優勝者は愛媛県内での創業・事業化が条件となる。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent",
        "student"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "ehime"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://ehime-cup.com/",
    "apply_method": "特設サイトでキープエントリー登録後、メールで届く本エントリーフォームから応募する。2026年大会の応募は11月1日で締め切られた。",
    "source_checked_at": "2026-11-01",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ehime-professional-jinzai-kyoten",
    "name": "愛媛県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人えひめ産業振興財団",
    "summary": "戦略マネージャーが県内企業の経営課題をヒアリングし、都市部の副業・兼業/転職人材と民間人材会社経由でマッチングする拠点。",
    "benefit_text": "相談・マッチング支援は無料(金銭的な補助は企業向けのみ)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい会社員や専門人材が対象。個人への直接給付はなく、民間人材会社を通じたマッチングにより案件が紹介される。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "ehime"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://ehime-projinzai.jp/",
    "apply_method": "拠点または連携する民間人材会社に問い合わせ、企業とのマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kochi-region-issue-startup-subsidy",
    "name": "高知県地域課題解決起業支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "高知県産業振興推進部産業イノベーション課",
    "summary": "地域活性化やまちづくり、子育て支援など社会的課題の解決につながる高知県内での起業を促進する補助金。",
    "benefit_text": "補助率1/2以内、通常枠上限200万円(下限60万円)・中山間地域枠上限100万円(下限30万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "こうち起業・創業支援プラットフォーム会員で、県指定の起業支援プログラムを修了し、県内居住(または事業完了日までに居住予定)で交付決定日から定められた期限までに起業する者が対象。現職の会社員でも要件を満たせば対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "kochi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kochi.lg.jp/doc/2026022400299/",
    "apply_method": "高知県電子申請サービスから申請書をダウンロードして作成し、アップロードして提出する。令和8年度の公募は第1回〜第3回(最終は令和8年9月30日締切)すべて受付を終了した。",
    "source_checked_at": "2026-10-20",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kochi-professional-jinzai-kyoten",
    "name": "高知県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人高知県産業振興センター",
    "summary": "内閣府事業として、都市部の専門人材と高知県内企業をマッチングし、副業・兼業での経営課題解決を支援する拠点。",
    "benefit_text": "相談・マッチング支援は無料(金銭的な補助は企業向けのみ)",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい会社員や専門人材が対象。個人への直接給付はなく、民間人材会社を通じたマッチングにより副業・兼業案件が紹介される。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "kochi"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kochi.lg.jp/projinzai/",
    "apply_method": "拠点または連携する民間人材会社に問い合わせ、企業とのマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "saga-kigyou-shien-kin",
    "name": "佐賀県地域活性化等起業支援事業費補助金(佐賀起業支援金)",
    "category": "創業・開業支援",
    "organization": "公益財団法人佐賀県産業振興機構(さが産業ミライ創造ベース RYO-FU BASE)",
    "summary": "デジタル技術を活用し地域課題解決に資する社会的事業分野で、佐賀県内で個人事業開業・法人設立や事業承継・第二創業を行う人に経費の一部を補助する制度。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "佐賀県内に居住または移住予定で、デジタル技術を活用し社会的事業分野で個人事業開業・法人設立、またはSociety5.0関連業種で事業承継・第二創業を行う予定の人が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "saga"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://sagashienkin.com/",
    "apply_method": "公式サイトの応募フォーム・郵送・持参で佐賀起業支援金事務局へ提出し、書類審査・プレゼン審査を経て採択。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "saga-professional-jinzai-matching",
    "name": "さがプロフェッショナル人材戦略拠点",
    "category": "自治体リスキリング支援",
    "organization": "さがプロフェッショナル人材戦略拠点(内閣府プロフェッショナル人材事業・佐賀県)",
    "summary": "都市部のプロフェッショナル人材と佐賀県内中小企業を橋渡しし、正社員採用に限らず副業・兼業人材の活用相談にも無料で対応する相談窓口。",
    "benefit_text": "相談無料(現金給付なし)",
    "benefit_max_yen": null,
    "conditions_text": "佐賀県内企業への就業・副業・兼業に関心がある個人、および専門人材の活用を検討する企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "saga"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.saga-projinzai.com/",
    "apply_method": "電話またはメールで事前予約のうえ、毎週木曜9時~17時の相談窓口(佐賀市白山)を利用する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nagasaki-startup-support-subsidy",
    "name": "長崎県創業支援事業補助金",
    "category": "創業・開業支援",
    "organization": "長崎県(地域づくり推進課)",
    "summary": "地域課題解決に資する社会的事業分野でデジタル技術を活用し、長崎県内で個人事業の開業・法人設立を予定する人に対し創業経費の一部を補助する制度。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "交付決定日から事業完了日までに個人事業の開業届出または法人設立を行う予定で、長崎県内に居住または移住予定の人が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "nagasaki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nagasaki.jp/doc/page-391611.html",
    "apply_method": "長崎県中小企業診断士協会を通じた間接補助方式。公式ページから公募要領・応募様式を確認し提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nagasaki-kokkyo-rito-startup-subsidy",
    "name": "長崎県国境離島創業・事業拡大等支援事業(雇用機会拡充事業)",
    "category": "移住支援",
    "organization": "長崎県(地域づくり推進課)",
    "summary": "対馬市・壱岐市・五島市など特定有人国境離島地域に居住して起業・事業拡大・地域外創業を行う人に、経費の3/4を最長5年間補助する離島振興セット型の創業支援制度。",
    "benefit_text": "補助率3/4。創業は上限450万円(年600万円)、事業拡大は上限1200万円(年1600万円)、最長5年間",
    "benefit_max_yen": 4500000,
    "conditions_text": "対馬市・壱岐市・五島市・新上五島町・小値賀町等の国境離島地域に居住して起業する人、離島の事業所で事業拡大する人、または地域外創業者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "nagasaki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nagasaki.jp/bunrui/kurashi-kankyo/chiikidukuri/rito-hanto-kaso/kokkyoritou/koyoukikaikakujyu/",
    "apply_method": "対象市町ごとに公募要領を公表。各市町ホームページから応募書類を確認し申請する。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nagasaki-professional-jinzai-matching",
    "name": "長崎県プロフェッショナル人材戦略拠点",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人長崎県産業振興財団",
    "summary": "都市部の専門人材と県内企業をつなぎ、常勤雇用だけでなく副業・兼業形態でのマッチングも無料で支援する相談窓口。",
    "benefit_text": "相談無料(現金給付なし)",
    "benefit_max_yen": null,
    "conditions_text": "長崎県内企業への就業・副業・兼業に関心がある個人、および専門人材の活用を検討する企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "nagasaki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.projinzai-nagasaki.jp/",
    "apply_method": "電話またはメールで問い合わせ、平日9時~17時の相談窓口を利用する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kumamoto-community-issue-startup-subsidy",
    "name": "熊本県地域課題解決型起業支援補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人くまもと産業支援財団",
    "summary": "地域課題解決に資する社会的事業分野でデジタル技術を活用し、熊本県内で新たに起業する人に対し創業経費の一部を補助する制度。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "公募期間内に個人事業の開業届出または法人設立を行い代表者となる予定の人が対象。既に開業している人は対象外。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "kumamoto"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.kmj-backup.or.jp/news/1443/",
    "apply_method": "交付要望書・事業計画書等をくまもと産業支援財団 起業化支援室へ郵送または持参で提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kumamoto-professional-jinzai-matching",
    "name": "熊本県プロフェッショナル人材戦略拠点(プロベース)",
    "category": "自治体リスキリング支援",
    "organization": "熊本県産業振興部門",
    "summary": "都市部の専門人材と県内企業を結び、正社員採用に限らず副業・兼業形態でのプロ人材マッチングも無料で支援する拠点。",
    "benefit_text": "相談無料(現金給付なし)",
    "benefit_max_yen": null,
    "conditions_text": "熊本県内企業への就業・副業・兼業に関心がある個人、および専門人材の活用を検討する企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "kumamoto"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://096prob.com/",
    "apply_method": "電話またはメールでSAKURA MACHI Kumamoto内の相談窓口に問い合わせる。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "oita-community-issue-startup-subsidy",
    "name": "大分県地域課題解決型起業支援事業",
    "category": "創業・開業支援",
    "organization": "公益財団法人大分県産業創造機構(おおいたスタートアップセンター)",
    "summary": "地域課題解決に資する社会的事業分野でデジタル技術を活用し、大分県内で起業・事業承継・第二創業を行う人に経費の一部を補助する制度。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "社会的事業分野でのデジタル技術活用起業、Society5.0関連業種での事業承継、第二創業のいずれかに該当する人が対象。応募前の事前相談が必須。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "oita"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://startup.oita.jp/boshu/",
    "apply_method": "事前相談後、公式サイトの公募要領に従い応募書類を作成し提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "oita-women-matchwork-support",
    "name": "大分県女性の多様な働き方支援事業(Match work)",
    "category": "女性支援",
    "organization": "大分県",
    "summary": "就職・転職を希望する女性を対象に、合同企業説明会や就職相談、職場見学、適性診断などを無料で提供する再就職支援プログラム。",
    "benefit_text": "参加無料(現金給付なし)、託児サービスあり",
    "benefit_max_yen": null,
    "conditions_text": "大分県内で就職・転職を希望する女性が対象。子育てや介護で離職し再就職を目指す人も含まれる。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "part_time"
      ],
      "purpose": [
        "career_change"
      ],
      "region": [
        "oita"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://mama-no-mama.jp/matchwork/",
    "apply_method": "プログラムごとに違う。就業支援セミナー・おしごと相談会・プチ交流会は完全予約制で、公式サイトのGoogleフォームから申し込む(令和8年度の締切はセミナー・相談会が11月12日、プチ交流会が12月7日)。おしごとフェスタは予約なしでも来場できるが、事前予約(会場参加は12月7日、オンライン参加は11月30日まで)で特典がある。適性診断ブースは予約不要。職場見学は公式LINE・会場の申込用紙・メール・電話で申し込む。託児の予約も各フォームから。",
    "source_checked_at": "2026-10-20",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "miyazaki-women-youth-startup-challenge-subsidy",
    "name": "女性・若者応援!起業チャレンジ支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人宮崎県産業振興機構",
    "summary": "女性または35歳未満の若者等の新規起業・事業承継・第二創業を後押しするビジネスプランコンテスト等を通じ、経費の一部を補助する制度。",
    "benefit_text": "補助率1/2以内。ビジネスプランコンテスト事業は上限300万円、地域魅力度アップ事業は上限100万円",
    "benefit_max_yen": 3000000,
    "conditions_text": "女性または35歳未満の若者(地域魅力度アップ事業は性別・年齢不問)で、宮崎県内在住または移住予定の新規起業者・事業承継者・第二創業者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "miyazaki"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.miyazaki.lg.jp/shokoseisaku/shigoto/chushokigyo/20250422114116.html",
    "apply_method": "宮崎県よろず支援拠点コーディネーターによる事前ブラッシュアップを経て、宮崎県産業振興機構へ応募書類を提出する。令和8年度の公募はビジネスプランコンテスト事業(6月15日まで)・地域魅力度アップ事業(6月29日まで)とも受付を終了した。",
    "source_checked_at": "2026-11-01",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kagoshima-community-issue-startup-subsidy",
    "name": "かごしま地域課題解決型起業支援事業",
    "category": "創業・開業支援",
    "organization": "鹿児島県",
    "summary": "地域課題解決に資する社会的事業分野でデジタル技術を活用し、鹿児島県内で新たに起業・第二創業を行う人に経費の一部を補助する制度。",
    "benefit_text": "補助額は申請額から減額される場合あり(採択件数は例年10件程度)",
    "benefit_max_yen": null,
    "conditions_text": "所定期間内に個人事業の開業届出または法人設立を行い代表者となる予定の人が対象。事業承継・第二創業も対象。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "kagoshima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://kigyousien2026.pref.kagoshima.jp/",
    "apply_method": "電子メールまたは郵送で交付要望書・事業計画書等を提出する(募集は年度ごとに実施)。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kagoshima-professional-jinzai-matching",
    "name": "鹿児島県プロフェッショナル人材戦略拠点",
    "category": "自治体リスキリング支援",
    "organization": "内閣府・鹿児島県",
    "summary": "県内中小企業の経営課題解決のため、常勤雇用に限らず高度副業・兼業形態でのプロフェッショナル人材マッチングを無料で支援する拠点。",
    "benefit_text": "相談無料(現金給付なし)",
    "benefit_max_yen": null,
    "conditions_text": "鹿児島県内企業への就業・副業・兼業に関心がある個人、および専門人材の活用を検討する企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "kagoshima"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.kagopro.jp/",
    "apply_method": "電話またはメールフォームから無料相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "okinawa-startup-support-subsidy",
    "name": "沖縄県スタートアップ起業支援金",
    "category": "創業・開業支援",
    "organization": "沖縄県商工労働部産業政策課",
    "summary": "デジタル技術を活用した社会課題解決型ビジネスで沖縄県内において起業する人に対し、人件費・事業費等の経費の一部を補助する制度。",
    "benefit_text": "人件費補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "株式会社または合同会社の設立を予定し、沖縄県内に居住(予定含む)してデジタル技術活用型の社会課題解決ビジネスを行う人が対象。既に個人事業を開業し同一事業を法人化する場合は対象外。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "okinawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.okinawa.lg.jp/shigoto/keizai/1009879/1010143/1021963.html",
    "apply_method": "専用応募ページから公募期間内(例年数回実施)に必要書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 2,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "okinawa-professional-jinzai-champloo",
    "name": "沖縄県プロフェッショナル人材マッチング支援事業(人材チャンプルー)",
    "category": "自治体リスキリング支援",
    "organization": "公益財団法人沖縄県産業振興公社",
    "summary": "県内中小企業の経営課題解決のため、転職・出向・副業等多様な形態でのプロフェッショナル人材マッチングを支援し、人材紹介手数料等の一部も企業向けに補助する事業。",
    "benefit_text": "人材紹介手数料・渡航費の1/2を企業向けに補助(個人の相談・マッチングは無料)",
    "benefit_max_yen": null,
    "conditions_text": "沖縄県内企業への就業・副業・兼業に関心がある個人、および専門人材の活用を検討する企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "okinawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "http://www.pro-jinzai.com/",
    "apply_method": "電話または公式サイトの問い合わせフォームから無料相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "toyama-startup-migration-grant",
    "name": "起業なら富山！創業・移住支援事業(起業支援金)",
    "category": "創業・開業支援",
    "organization": "公益財団法人富山県新世紀産業機構(TONIO)",
    "summary": "富山県内在住者または移住予定者が県指定の創業プログラム修了等の要件を満たし開業・法人設立する際、経費の一部を補助する起業支援金。移住者は加算あり。",
    "benefit_text": "県内在住者は上限80万円(中山間地域100万円)、移住者は上限180万円(中山間地域200万円)、補助率1/2以内",
    "benefit_max_yen": 1800000,
    "conditions_text": "富山県内居住者または移住予定者で、県指定の創業プログラム修了・ビジネスコンテスト通過等いずれかの要件を満たし、期間内に開業届出または法人設立を行うこと。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "toyama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.tonio.or.jp/search/r8kigyotoyama/",
    "apply_method": "富山県新世紀産業機構(TONIO)のウェブサイトで募集要項を確認し、必要書類を郵送で提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "toyama-professional-jinzai-matching",
    "name": "富山県プロフェッショナル人材戦略拠点(富山県人材活躍推進センター)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "富山県人材活躍推進センター(富山県委託事業)",
    "summary": "県内中小企業の経営課題解決のため、都市部等のプロ人材による副業・兼業を含む人材活用を無料でコーディネートする富山県の相談拠点。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門スキルを持つ人材、および人材活用を検討する県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "toyama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://job-suishin.jp/",
    "apply_method": "公式サイトの問い合わせフォームまたは電話で相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ishikawa-startup-migration-grant",
    "name": "石川県移住・起業支援金制度",
    "category": "創業・開業支援",
    "organization": "公益財団法人石川県産業創出支援機構(ISICO)",
    "summary": "東京圏から石川県へ移住する者が個人事業の開業または法人設立を行う際、経費の一部を補助する制度。移住支援金と合わせ最大300万円。",
    "benefit_text": "起業支援金最大200万円(移住支援金と合わせ最大300万円)、補助率1/2以内",
    "benefit_max_yen": 2000000,
    "conditions_text": "移住前に東京23区に一定期間在住・通勤していた者が石川県へ移住し、期間内に個人事業の開業届出または法人設立を行い代表者となること。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "ishikawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.ishikawa.lg.jp/kinyuu/keieishien/kigyoushienkin.html",
    "apply_method": "石川県産業創出支援機構(ISICO)へ募集期間内に必要書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "ishikawa-professional-jinzai-matching",
    "name": "石川県プロフェッショナル人材戦略拠点",
    "category": "副業・兼業人材マッチング支援",
    "organization": "いしかわ就職・定住総合サポートセンター(ILAC)内 石川県プロフェッショナル人材戦略拠点",
    "summary": "県内企業の経営革新のため、高度人材の採用や副業・兼業によるプロ人材活用を無料でコーディネートする石川県の相談拠点。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門人材、および人材活用を検討する県内企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "ishikawa"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pro-jinzai.go.jp/kyoten/ishikawa/index.html",
    "apply_method": "電話またはセンター窓口で相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "fukui-professional-jinzai-matching",
    "name": "ふくいプロフェッショナル人材総合戦略拠点",
    "category": "副業・兼業人材マッチング支援",
    "organization": "福井県(内閣府プロフェッショナル人材事業)",
    "summary": "県内企業の経営革新のため、都市部人材の副業・兼業導入や採用支援を無料でコーディネートする福井県の相談拠点。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門人材、および人材活用を検討する福井県内企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "fukui"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://fukui-pro.pref.fukui.lg.jp",
    "apply_method": "公式サイトから問い合わせ、または電話で相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "fukui-women-career-support",
    "name": "ふくい女性活躍支援センター",
    "category": "女性支援",
    "organization": "公益財団法人ふくい女性財団",
    "summary": "再就職やキャリアアップ、育児休業からの復帰など女性の就労に関する相談・職業紹介をワンストップで行う福井県の支援センター。",
    "benefit_text": "相談・利用は無料",
    "benefit_max_yen": null,
    "conditions_text": "再就職やキャリアアップを目指す、または子育て後の復職を考える福井県内の女性が対象。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "fukui"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.f-jhosei.or.jp/ladygo/ladygo",
    "apply_method": "センターへ電話またはメールで相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "gifu-startup-grant",
    "name": "岐阜県スタートアップ等創業支援補助金",
    "category": "創業・開業支援",
    "organization": "公益財団法人岐阜県産業経済振興センター",
    "summary": "新技術等を用いて地域課題の解決に資する事業を行う岐阜県内の新規創業者・第二創業者を支援する補助金。",
    "benefit_text": "補助率1/2以内(女性・障がい者は2/3以内)、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "新技術等を用いて地域の課題解決に資する事業を行う岐阜県内の新規創業者または第二創業者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "gifu"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.gifu.lg.jp/site/pressrelease/429949.html",
    "apply_method": "岐阜県産業経済振興センターのサイトから申請書をダウンロードし、持参または郵送で提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "gifu-professional-jinzai-matching",
    "name": "岐阜県プロフェッショナル人材戦略拠点",
    "category": "副業・兼業人材マッチング支援",
    "organization": "公益財団法人岐阜県産業経済振興センター(岐阜県委託事業)",
    "summary": "県内中小企業への巡回訪問や相談を通じ、副業・兼業を含むプロフェッショナル人材の採用・活用を無料で支援する岐阜県の拠点。",
    "benefit_text": "相談は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門人材、および人材活用を検討する県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "gifu"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.gpc-gifu.or.jp/pro_jinzai/about.html",
    "apply_method": "電話または公式サイトから相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "gifu-women-career-support",
    "name": "ぎふジョ！男女共同参画・女性の活躍支援センター",
    "category": "女性支援",
    "organization": "岐阜県子ども・女性部男女共同参画推進課",
    "summary": "仕事と子育て・介護の両立やキャリアアップに悩む女性に伴走型のキャリアカウンセリングや講座を無料提供する岐阜県のセンター。",
    "benefit_text": "キャリアカウンセリング・講座受講は無料",
    "benefit_max_yen": null,
    "conditions_text": "仕事と子育て・介護の両立に悩む、またはキャリアアップ・就労を目指す岐阜県内の女性が対象。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "gifu"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://gifujo.pref.gifu.lg.jp/support_center/",
    "apply_method": "センターへ電話で相談予約するか、公式サイトから講座に申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shizuoka-regional-startup-grant",
    "name": "静岡県地域創生起業支援事業(創業者向け補助金)",
    "category": "創業・開業支援",
    "organization": "公益財団法人静岡県産業振興財団",
    "summary": "交付決定後に開業・法人設立を行う者や、Society5.0関連分野で事業承継・第二創業を行う者を支援する静岡県の起業支援金。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "交付決定後に個人事業の開業届出または法人設立を行い代表者となる者、またはSociety5.0関連分野で事業承継・第二創業を行う者が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "shizuoka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.ric-shizuoka.or.jp/sougyou/shienkin/",
    "apply_method": "静岡県産業振興財団へ問い合わせのうえ、募集期間内に申請書類を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shizuoka-professional-jinzai-matching",
    "name": "静岡県プロフェッショナル人材戦略拠点(Shiz・Pro)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "静岡県商工会議所連合会(静岡県委託事業)",
    "summary": "常用雇用に加え副業・兼業によるプロ人材の活用を無料でコーディネートし、マッチング支援を受けた場合は県の補助金も利用できる静岡県の拠点。",
    "benefit_text": "相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門人材、および人材活用を検討する静岡県内企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "shizuoka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://pro-shizuoka.com/about/",
    "apply_method": "公式サイトまたは電話で相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shizuoka-digital-jinzai-course",
    "name": "令和8年度デジタル化人材育成講座",
    "category": "デジタル人材育成",
    "organization": "静岡県中小企業団体中央会",
    "summary": "生成AI活用などデジタルスキルを学べる、静岡県内の中小企業で働く社会人向けの低額講座。",
    "benefit_text": "受講料3,000円(1名あたり、低額)",
    "benefit_max_yen": null,
    "conditions_text": "静岡県内の中小企業で働き、デジタルスキル(生成AI活用等)を学びたい社会人が対象。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "skill_up"
      ],
      "region": [
        "shizuoka"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.siz-sba.or.jp/s/seminar/detail.html?CN=39342",
    "apply_method": "ウェブサイトの申込みフォームから事前振込みのうえ申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "mie-startup-grant",
    "name": "三重県起業支援金",
    "category": "創業・開業支援",
    "organization": "三重県雇用経済部産業イノベーション推進課",
    "summary": "県外から三重県に移住した者が開業・法人設立、またはSociety5.0関連分野で事業承継・第二創業を行う際に経費の一部を補助する制度。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "転入前1年以上県外に居住し三重県へ移住した者で、期間内に開業届出または法人設立等を行い代表者となること。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "mie"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.mie.lg.jp/TOPICS/m0360800096.htm",
    "apply_method": "事務局(株式会社百五総合研究所)へ郵送またはメールで申請書類を提出する(持ち込み不可)。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "mie-professional-jinzai-matching",
    "name": "三重県プロフェッショナル人材戦略拠点",
    "category": "副業・兼業人材マッチング支援",
    "organization": "公益財団法人三重県産業支援センター(Miesc)",
    "summary": "プロフェッショナル人材の地方還流を促進し、副業・兼業を含む人材活用による県内企業の経営革新を無料で支援する三重県の拠点。",
    "benefit_text": "相談は無料",
    "benefit_max_yen": null,
    "conditions_text": "副業・兼業で県内企業を支援したい専門人材、および人材活用を検討する三重県内企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "mie"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.miesc.or.jp/projinzai/",
    "apply_method": "電話または公式サイトから相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "mie-women-career-support",
    "name": "三重県女性の就職支援事業(地域活性化雇用創造プロジェクト)",
    "category": "女性支援",
    "organization": "公益財団法人三重県産業支援センター",
    "summary": "再就職・キャリアアップを目指す女性向けに、800講座以上のeラーニングや個別相談を無料で提供する三重県の就労支援事業。",
    "benefit_text": "相談・eラーニング受講は無料",
    "benefit_max_yen": null,
    "conditions_text": "再就職やキャリアアップ、家庭との両立に不安を持つ三重県内の女性が対象。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "mie"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.shigotosagashi.pref.mie.lg.jp/for-women/",
    "apply_method": "公式サイトから相談予約・講座申込みを行う。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shiga-local-venture-shien",
    "name": "滋賀県ローカルベンチャー創出支援金",
    "category": "創業・開業支援",
    "organization": "滋賀県(実施:公益財団法人滋賀県産業支援プラザ)",
    "summary": "デジタル技術を活用し地域課題解決や地域活性化に取り組む起業・第二創業・事業承継を行う者に対し、経費の1/2以内・上限200万円を補助する制度。",
    "benefit_text": "補助率1/2以内・上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "滋賀県内で新たに起業する者(予定を含む)、第二創業を行う者、事業承継を行う者で、デジタル技術を活用し地域課題解決等に取り組む事業計画があること。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "startup",
        "skill_up"
      ],
      "region": [
        "shiga"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.shigaplaza.or.jp/service/sivs/",
    "apply_method": "公式サイトから募集要項・様式をダウンロードし、事業計画書等を作成して期限までに提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "shiga-professional-jinzai-matching",
    "name": "滋賀県プロフェッショナル人材活用補助金(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "滋賀県(実施:公益財団法人滋賀県産業支援プラザ 滋賀県プロフェッショナル人材戦略拠点)",
    "summary": "県内中小企業がプロフェッショナル人材や副業・兼業人材を活用する際の成約手数料・移動費等を補助し、個人向けのマッチング相談も無料で行う制度。",
    "benefit_text": "個人の相談・マッチング支援は無料(企業向け補助は成約手数料等の1/3〜4/5、上限概ね50万円)",
    "benefit_max_yen": null,
    "conditions_text": "滋賀県内企業で副業・兼業として専門スキルを活かして働きたい人材、および人材活用を検討する県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "shiga"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.shigaplaza.or.jp/service/projin/",
    "apply_method": "電話(077-511-1419)またはウェブから拠点に相談を申し込み、民間人材ビジネス事業者と連携したマッチングを受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kyoto-kigyo-shien-hojokin",
    "name": "京都府起業支援事業費補助金",
    "category": "創業・開業支援",
    "organization": "京都府(産業労働観光部産業振興課)",
    "summary": "地域課題解決に資する社会的事業での新規起業や、付加価値の高い分野での事業承継・第二創業を行う者に対し、経費の1/2以内・上限200万円を補助する制度。",
    "benefit_text": "補助率1/2、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "京都府内に居住(予定含む)し、募集期間内に個人事業開業届または法人設立を行う新規起業者、または事業承継・第二創業を行う者が対象。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "kyoto"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kyoto.jp/sangyo-sinko/startup/kigyoshienhojokin/index.html",
    "apply_method": "起業予定地の中小企業応援隊で無料コンサルティングを受けて計画書類を作成し、募集期間内に提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kyoto-professional-jinzai-matching",
    "name": "京都府プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "京都府(公益財団法人京都産業21内 京都中小企業事業継続・創生支援センター)",
    "summary": "京都府内の中小企業・スタートアップがプロフェッショナル人材や副業・兼業人材を業務委託等で活用する際の紹介手数料・報酬等を補助し、個人の相談は無料で受け付ける制度。",
    "benefit_text": "個人の相談は無料(企業向け補助は経費の最大8/10、上限30〜50万円)",
    "benefit_max_yen": null,
    "conditions_text": "京都府内企業で副業・兼業として専門スキルを活かして働きたい人材、および人材活用を検討する中小企業・スタートアップが対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "kyoto"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.jigyo-keizoku.jp/prof/",
    "apply_method": "電話(075-315-8897)またはメールフォームから拠点に相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "kyoto-mothers-job-cafe",
    "name": "マザーズジョブカフェ(京都ジョブパーク)",
    "category": "女性支援",
    "organization": "京都府(京都ジョブパーク)",
    "summary": "学生を除くすべての女性を対象に、担当制のキャリアカウンセリングや職業紹介、保育付きセミナー、子ども一時預かり等を無料で提供する再就職支援施設。",
    "benefit_text": "相談・セミナー参加・保育サービスは無料",
    "benefit_max_yen": null,
    "conditions_text": "京都府内で就業を希望する学生を除くすべての女性が対象。子育て中の方は保育室・キッズコーナーを無料で利用可能。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "kyoto"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.kyoto.jp/mothersjobcafe/",
    "apply_method": "予約不要で施設を訪問し、登録・カウンセリングを受ける(初回は案内含め約1時間)。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nara-kigyoka-shien-jigyo",
    "name": "奈良県起業家支援事業",
    "category": "創業・開業支援",
    "organization": "奈良県",
    "summary": "地域課題解決等に取り組む起業・事業承継・第二創業に対し経費の1/2以内・上限200万円を補助し、東京23区からの移住者向け特別枠やシニア枠(最大2者)も設けた制度。",
    "benefit_text": "補助率1/2以内、上限200万円(移住者は市町村の移住支援金と併用可能な場合あり)",
    "benefit_max_yen": 2000000,
    "conditions_text": "奈良県内に居住(予定含む)する個人事業主または法人代表者(予定含む)で、住民税を滞納していない中小企業者等が対象。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "nara"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nara.lg.jp/kigyokashien/index.html",
    "apply_method": "公式サイトのエントリーフォームに入力し、必要書類をメールで提出して応募完了となる。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nara-professional-jinzai-matching",
    "name": "奈良県プロフェッショナル人材戦略拠点(奈良しごとiセンター)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "奈良県(奈良県プロフェッショナル人材戦略拠点)",
    "summary": "県内中小企業が経営課題解決のためプロフェッショナル人材を確保する際の紹介手数料を県が補助し、フルタイム雇用に加え副業・兼業での人材活用にも対応する拠点。",
    "benefit_text": "個人の相談は無料(企業向けに紹介手数料等を補助、予算上限あり)",
    "benefit_max_yen": null,
    "conditions_text": "奈良県内企業で副業・兼業として専門スキルを活かして働きたい人材、および人材活用を検討する県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "nara"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nara.lg.jp/n107/42323.html",
    "apply_method": "電話(0742-27-3171〜3172)で拠点(奈良しごとiセンター)に相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "nara-womens-center-saishushoku-sodan",
    "name": "奈良県女性センター 女性の再就職準備相談",
    "category": "女性支援",
    "organization": "奈良県(奈良県女性センター)",
    "summary": "就労を希望する女性を対象に、求職準備から本格的な就職活動・起業まで無料でキャリア相談を行う奈良県女性センターの支援事業。県内5地域のサテライト相談も実施。",
    "benefit_text": "相談・セミナー等は無料",
    "benefit_max_yen": null,
    "conditions_text": "奈良県内で就労・再就職・起業を希望する女性が対象。電話または予約制の対面相談で利用できる。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "career_change",
        "startup",
        "skill_up"
      ],
      "region": [
        "nara"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.nara.lg.jp/n002/55444.html",
    "apply_method": "電話(0742-24-1150)で予約するか、サテライト相談窓口へ問い合わせる。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "wakayama-chiiki-kadai-kaiketsu-kigyo-hojokin",
    "name": "わかやま地域課題解決型起業支援補助金",
    "category": "創業・開業支援",
    "organization": "和歌山県(公益財団法人わかやま産業振興財団)",
    "summary": "デジタル技術を活用して地域課題解決を目的とした起業や、Society5.0関連分野での事業承継・第二創業を行う者に対し、経費の1/2以内・上限200万円を補助する制度。",
    "benefit_text": "補助率1/2以内、上限200万円",
    "benefit_max_yen": 2000000,
    "conditions_text": "和歌山県の地域再生計画に定める分野でデジタル技術を活用し、地域課題解決を目的とした起業(予定を含む)、または事業承継・第二創業を行う者が対象。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "startup"
      ],
      "region": [
        "wakayama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.pref.wakayama.lg.jp/prefg/061000/d00201895.html",
    "apply_method": "わかやま産業振興財団の募集案内から申請書類をダウンロードし、募集期間内(例年4〜5月頃)に提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "wakayama-professional-jinzai-matching",
    "name": "和歌山県プロフェッショナル人材戦略拠点(副業・兼業人材マッチング支援)",
    "category": "副業・兼業人材マッチング支援",
    "organization": "和歌山県(公益財団法人わかやま産業振興財団内)",
    "summary": "県内中小企業と、都市部の大企業に勤務し自身の知見・スキルを活かしたいプロフェッショナル人材とのマッチングを支援し、正規雇用・副業兼業の両方に対応する拠点。",
    "benefit_text": "個人の相談・マッチング支援は無料",
    "benefit_max_yen": null,
    "conditions_text": "和歌山県内企業で副業・兼業として専門スキルを活かして働きたい人材、および人材活用を検討する県内中小企業が対象。",
    "tags": {
      "employment_status": [
        "employee",
        "self_employed"
      ],
      "purpose": [
        "side_job",
        "career_change"
      ],
      "region": [
        "wakayama"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://yarukiouendan.or.jp/business/professional/",
    "apply_method": "わかやま産業振興財団の拠点に電話・メールで相談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "wakayama-hataracoode-josei-shien",
    "name": "はたらコーデわかやま(わかやま就職支援センター 女性再就職支援)",
    "category": "女性支援",
    "organization": "和歌山県(わかやま就職支援センター)",
    "summary": "結婚・出産等で離職した女性を含む求職者に対し、キャリアコンサルタントによる個別相談・適職診断・セミナーを無料で提供する就職支援センター。ウェブ面談にも対応。",
    "benefit_text": "相談・セミナー参加は無料",
    "benefit_max_yen": null,
    "conditions_text": "和歌山県内で再就職・就職を希望する女性等が対象。電話・来所またはウェブ面談で利用できる。",
    "tags": {
      "employment_status": [],
      "purpose": [
        "career_change",
        "skill_up"
      ],
      "region": [
        "wakayama"
      ],
      "gender": [
        "female"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://hataracoorde.com/",
    "apply_method": "公式サイトまたは電話で来所予約・ウェブ面談を申し込む。",
    "source_checked_at": "2026-07-29",
    "priority": 3,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "high-age-employment-continuation-benefit",
    "name": "高年齢雇用継続給付(高年齢雇用継続基本給付金)",
    "category": "高年齢者雇用支援",
    "organization": "厚生労働省(ハローワーク)",
    "summary": "60歳以降も働き続ける雇用保険被保険者を対象に、60歳到達時と比べ賃金が75%未満に低下した場合、賃金の最大10%相当額を毎月上乗せ支給する制度。",
    "benefit_text": "賃金の最大10%相当額を毎月支給(低下率に応じて逓減、支給限度額あり)",
    "benefit_max_yen": null,
    "conditions_text": "60歳以上65歳未満の雇用保険被保険者で、被保険者期間が通算5年以上あり、60歳到達時点と比べ賃金が75%未満に低下していること。",
    "tags": {
      "employment_status": [
        "employee"
      ],
      "purpose": [
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        60,
        64
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_continue.html",
    "calculator": "guide/kounenrei-keizoku/",
    "apply_method": "事業主が「高年齢雇用継続給付支給申請書」を管轄ハローワークへ提出。初回は支給対象月の初日から4ヶ月以内、以降は原則2ヶ月ごとに申請する。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      },
      {
        "label": "エイジレスエージェントで転職を探す",
        "url": "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3777130&pid=892668922",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "education-training-support-benefit",
    "name": "教育訓練支援給付金",
    "category": "教育訓練給付",
    "organization": "厚生労働省",
    "summary": "45歳未満の離職者が専門実践教育訓練を初めて受講する際、訓練期間中の生活を支えるため基本手当に上乗せして支給される時限的な給付金。",
    "benefit_text": "基本手当日額の60%相当額を訓練期間中に支給(令和9年3月31日までの時限措置。令和7年3月31日以前に受講開始した場合は80%)",
    "benefit_max_yen": null,
    "conditions_text": "受講開始時45歳未満の離職者で、雇用保険の基本手当受給資格がなく、初めて専門実践教育訓練(通信制・夜間制を除く)を受講すること。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        44
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/kyouiku.html",
    "apply_method": "専門実践教育訓練の受給資格確認と同時にハローワークで申請し、訓練期間中は原則1ヶ月ごとに失業認定を受けて支給される。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "specialized-practical-education-training-benefit"
    ]
  },
  {
    "id": "national-pension-premium-exemption",
    "name": "国民年金保険料免除・納付猶予制度",
    "category": "年金保険料減免",
    "organization": "日本年金機構",
    "summary": "失業・収入減少などで国民年金保険料の納付が困難な人向けに、所得に応じて全額〜4分の1の保険料免除、または50歳未満向けの納付猶予を認める制度。",
    "benefit_text": "保険料の全額・4分の3・半額・4分の1のいずれかを免除、または50歳未満は納付猶予(猶予期間分は10年以内なら追納可能)",
    "benefit_max_yen": null,
    "conditions_text": "本人・配偶者・世帯主の前年所得が一定基準以下、または失業・退職等の特例に該当する20歳以上60歳未満の国民年金第1号被保険者。",
    "tags": {
      "employment_status": [
        "self_employed",
        "unemployed_recent"
      ],
      "purpose": [
        "side_job",
        "startup"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        20,
        59
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.nenkin.go.jp/service/kokunen/menjo/index.html",
    "calculator": "guide/kokumin-nenkin-menjo/",
    "apply_method": "住所地の市区町村役場の国民年金担当窓口、年金事務所、または郵送・電子申請で「国民年金保険料免除・納付猶予申請書」を提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "クラウディアで副業を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FHVFV6+4F8I+BYLJM",
        "type": "affiliate"
      },
      {
        "label": "Karigoでバーチャルオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWR+FGOKNM+1N1U+609HU",
        "type": "affiliate"
      },
      {
        "label": "0円バーチャルオフィスで副業・起業を支援",
        "url": "https://px.a8.net/svt/ejp?a8mat=455NVQ+15OMDU+4V0U+15PEXE",
        "type": "affiliate"
      },
      {
        "label": "ワークスタイリングでシェアオフィスを探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+BNQVIQ+5SRK+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "disabled-vocational-ability-development-school",
    "name": "障害者職業能力開発校",
    "category": "障害者就労支援",
    "organization": "厚生労働省・都道府県",
    "summary": "障害のある人が無料で職業に必要な知識・技能を習得できる公共職業訓練施設。全国の障害者職業能力開発校で個々の障害特性に配慮した訓練を実施する。",
    "benefit_text": "受講料無料(テキスト代等の実費は自己負担となる場合あり)",
    "benefit_max_yen": null,
    "conditions_text": "身体障害・知的障害・精神障害等があり、就職を希望してハローワークで求職申込みをしている人。",
    "tags": {
      "employment_status": [
        "unemployed_recent",
        "student"
      ],
      "purpose": [
        "skill_up",
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/shougaisha.html",
    "apply_method": "最寄りのハローワークに相談し、障害者職業能力開発校への受講あっせんを受けたうえで入校選考(面接等)を受ける。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "エンラボカレッジで自立訓練を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=457DOC+4036FM+5QUO+5YRHE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      },
      {
        "label": "【障害者ナビ】",
        "url": "https://px.a8.net/svt/ejp?a8mat=4BCFNI+5B4F82+5X02+5YRHE",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "basic-allowance",
    "name": "基本手当(失業保険・失業手当)",
    "category": "求職者給付",
    "organization": "厚生労働省(ハローワーク)",
    "summary": "雇用保険の被保険者が離職し、働く意思と能力があるのに就職できない「失業の状態」にあるときに支給される給付。「失業保険」「失業手当」「退職給付金」と呼ばれるのはこの制度のこと。",
    "benefit_text": "賃金日額の約50〜80%(60歳〜64歳は45〜80%)を所定給付日数90〜360日分。基本手当日額の上限は30歳未満7,450円・30歳以上45歳未満8,270円・45歳以上60歳未満9,110円・60歳以上65歳未満7,830円(2026年8月1日現在)",
    "benefit_max_yen": null,
    "conditions_text": "離職日以前2年間に被保険者期間が通算12か月以上あること(倒産・解雇等による特定受給資格者と、契約が更新されなかった等の特定理由離職者は、離職日以前1年間に通算6か月以上でも可)。ハローワークで求職の申込みをし、いつでも就職できる能力があるのに就職できない状態であること。病気・けが・妊娠・出産・育児ですぐに就職できない場合や、退職後しばらく休養する場合は対象外。65歳以上で離職した場合は基本手当ではなく高年齢求職者給付金の対象になる。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        64
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html",
    "calculator": "guide/shitsugyo-hoken-keisan/",
    "apply_method": "離職後、会社から受け取る離職票とマイナンバー確認書類・本人確認書類等を持って住所地のハローワークで求職の申込みを行い、受給資格の決定を受ける。7日間の待期期間(正当な理由がない自己都合退職は、待期期間の後さらに原則1か月の給付制限)を経て、原則4週間ごとに失業の認定を受けて支給される。",
    "source_checked_at": "2026-09-27",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "early-reemployment-allowance",
      "education-training-support-benefit",
      "job-seeker-support-training-benefit",
      "high-age-job-seeker-benefit"
    ]
  },
  {
    "id": "early-reemployment-allowance",
    "name": "再就職手当",
    "category": "就職促進給付",
    "organization": "厚生労働省(ハローワーク)",
    "summary": "雇用保険の基本手当受給者が所定給付日数を多く残して早期に安定した職業に再就職した場合、残日数に応じた手当を一時金で支給する制度。",
    "benefit_text": "支給残日数×給付率(60%または70%)×基本手当日額(基本手当日額の上限は年齢区分ごとに設定)",
    "benefit_max_yen": null,
    "conditions_text": "基本手当の支給残日数が所定給付日数の3分の1以上ある受給資格者が、1年を超えて勤務することが確実な安定した職業に就いた場合。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html",
    "calculator": "guide/shitsugyo-hoken-keisan/",
    "apply_method": "再就職後、「再就職手当支給申請書」に必要事項を記入し事業主の証明を得て、管轄ハローワークへ提出する。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "basic-allowance"
    ]
  },
  {
    "id": "high-age-job-seeker-benefit",
    "name": "高年齢求職者給付金",
    "category": "高年齢者雇用支援",
    "organization": "厚生労働省(ハローワーク)",
    "summary": "65歳以上で雇用保険に加入していた人が離職した際、被保険者期間に応じて基本手当相当額を一時金でまとめて受け取れる制度。老齢年金との併給が可能。",
    "benefit_text": "基本手当日額の30日分(被保険者期間1年未満)または50日分(1年以上)を一時金で支給(非課税)",
    "benefit_max_yen": null,
    "conditions_text": "離職日以前1年間に被保険者期間が通算6ヶ月以上ある65歳以上の高年齢被保険者で、離職し求職の申込みをしていること。",
    "tags": {
      "employment_status": [
        "unemployed_recent"
      ],
      "purpose": [
        "career_change"
      ],
      "region": [
        "nationwide"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        65,
        null
      ],
      "requires_employment_insurance": true
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/koyouhoken/index_00003.html",
    "calculator": "guide/shitsugyo-hoken-keisan/",
    "apply_method": "離職後、管轄ハローワークで求職申込みを行い、「高年齢求職者給付金支給申請書」を提出する(離職日翌日から1年以内)。",
    "source_checked_at": "2026-07-29",
    "priority": 1,
    "related_offers": [
      {
        "label": "IT求人ナビ フリーランスで案件を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3H1B2Q+4LXM+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "社内SE転職ナビで転職先を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3HMQOI+3IZO+I4NDE",
        "type": "affiliate"
      },
      {
        "label": "明光キャリアパートナーズでエンジニア転職を探す",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8BWS+3ENKNM+5P1E+5YJRM",
        "type": "affiliate"
      },
      {
        "label": "退職代行Jobsに相談する",
        "url": "https://h.accesstrade.net/sp/cc?rk=0100q2uz00owel",
        "type": "affiliate"
      },
      {
        "label": "エイジレスエージェントで転職を探す",
        "url": "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3777130&pid=892668922",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "basic-allowance"
    ]
  },
  {
    "id": "child-allowance",
    "name": "児童手当",
    "category": "子育て支援",
    "organization": "こども家庭庁",
    "summary": "0歳〜高校生年代の子を養育する全世帯に、所得制限なしで月1万〜3万円を支給する基幹的な子育て給付。",
    "benefit_text": "3歳未満は月額15,000円、3歳〜高校生年代は月額10,000円、第3子以降はいずれも月額30,000円",
    "benefit_max_yen": 30000,
    "conditions_text": "2024年10月の改正で所得制限は撤廃され、支給対象が高校生年代まで拡大された。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.cfa.go.jp/policies/kokoseido/jidouteate/mottoouen",
    "calculator": "guide/jido-teate-sogaku/",
    "apply_method": "新規該当者(高校生年代の子を養育し始めた等)は市区町村へ申請。継続受給者は原則手続き不要。",
    "source_checked_at": "2026-07-31",
    "priority": 1,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      },
      {
        "label": "CampusTopでオンライン英語を体験する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+1JDLAQ+4HHM+TRVYQ",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "childbirth-lump-sum-allowance",
      "early-childhood-education-care-free"
    ]
  },
  {
    "id": "childbirth-lump-sum-allowance",
    "name": "出産育児一時金",
    "category": "子育て支援",
    "organization": "厚生労働省(実施は全国健康保険協会・各健康保険組合・市区町村国民健康保険等)",
    "summary": "健康保険・国民健康保険いずれの加入者も、出産時に子1人あたり原則50万円を受け取れる一時金。",
    "benefit_text": "子1人につき原則50万円(産科医療補償制度未加入医療機関での出産は48万8千円)",
    "benefit_max_yen": 500000,
    "conditions_text": "妊娠85日(4か月)以上の出産(死産・流産含む)で、日本の公的医療保険加入者であること。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/shussan/index.html",
    "calculator": "guide/sankyu-ikukyu-okane/",
    "apply_method": "直接支払制度(医療機関が保険者に請求、差額のみ自己負担)が主流。申請期限は出産日翌日から2年以内。",
    "source_checked_at": "2026-07-31",
    "priority": 1,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "child-allowance",
      "maternity-allowance"
    ]
  },
  {
    "id": "maternity-allowance",
    "name": "出産手当金",
    "category": "子育て支援",
    "organization": "全国健康保険協会(協会けんぽ)・各健康保険組合",
    "summary": "会社員等の健康保険被保険者に対し、産前産後休業中の収入減を標準報酬日額の3分の2相当で補う制度。",
    "benefit_text": "出産日以前42日(多胎98日)〜出産翌日以後56日目まで、標準報酬日額の3分の2相当額を支給",
    "benefit_max_yen": null,
    "conditions_text": "健康保険(協会けんぽ・組合健保等)の被保険者本人が対象。国民健康保険加入者(自営業者・フリーランス等)には相当する制度がない。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.kyoukaikenpo.or.jp/benefit/childbirth/001/index.html",
    "calculator": "guide/sankyu-ikukyu-okane/",
    "apply_method": "「健康保険出産手当金支給申請書」を勤務先経由、または本人が加入する協会けんぽ支部・健保組合へ提出。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "childbirth-lump-sum-allowance",
      "childcare-leave-benefit"
    ]
  },
  {
    "id": "childcare-leave-benefit",
    "name": "育児休業給付金",
    "category": "子育て支援",
    "organization": "厚生労働省/ハローワーク(雇用保険)",
    "summary": "雇用保険加入者が育児休業を取得した際、休業前賃金の67%→50%(条件により実質80%)を支給する所得保障制度。",
    "benefit_text": "休業開始180日目までは賃金日額の67%、181日目以降は50%。両親とも育休取得等の要件を満たすと最大28日間、実質80%相当に上乗せ(出生後休業支援給付金)",
    "benefit_max_yen": null,
    "conditions_text": "雇用保険の被保険者であり、育休開始前2年間に賃金支払基礎日数11日以上の月が12か月以上あること等が必要。自営業・フリーランスは雇用保険非加入のため対象外。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": true,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html",
    "calculator": "guide/sankyu-ikukyu-okane/",
    "apply_method": "事業主経由(または本人直接)で、休業開始時賃金月額証明書等を勤務先管轄のハローワークへ提出。初回申請期限は育休開始日から4か月以内。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "maternity-allowance",
      "child-allowance"
    ]
  },
  {
    "id": "high-school-tuition-support",
    "name": "高等学校等就学支援金",
    "category": "子育て支援",
    "organization": "文部科学省",
    "summary": "高校授業料相当額を学校経由で支給し、2026年度から所得制限なしで公立実質無償・私立最大45.7万円を支援する制度。",
    "benefit_text": "公立全日制高校は年118,800円、私立全日制高校は年457,200円(月額38,100円)まで(授業料の範囲内)。定時制・通信制は別途金額あり",
    "benefit_max_yen": 457200,
    "conditions_text": "国公私立を問わず高等学校等に在学する生徒が対象。2026年4月以降は所得制限なし。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.mext.go.jp/a_menu/shotou/mushouka/1342600.htm",
    "apply_method": "入学時等に「受給資格認定申請書」をオンライン(e-Shien)または書面で学校に提出。",
    "source_checked_at": "2026-10-14",
    "priority": 1,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      },
      {
        "label": "CampusTopでオンライン英語を体験する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+1JDLAQ+4HHM+TRVYQ",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "early-childhood-education-care-free",
    "name": "幼児教育・保育の無償化",
    "category": "子育て支援",
    "organization": "こども家庭庁",
    "summary": "3〜5歳児は原則全世帯、0〜2歳児は住民税非課税世帯を対象に、幼稚園・保育所等の利用料を無償化する制度。",
    "benefit_text": "3〜5歳児クラスは利用料無償化(幼稚園は月額上限25,700円)。0〜2歳児クラスは住民税非課税世帯のみ月額上限42,000円で無償化",
    "benefit_max_yen": null,
    "conditions_text": "3〜5歳児クラスは所得制限なく全世帯対象。0〜2歳児クラスは住民税非課税世帯のみ対象。認可外施設等の利用には市区町村の「保育の必要性の認定」が必要。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.cfa.go.jp/policies/kokoseido/mushouka/gaiyou",
    "apply_method": "認可保育所等は通常の利用手続き内で無償化が自動適用。預かり保育・認可外施設利用は市区町村へ別途申請。",
    "source_checked_at": "2026-07-31",
    "priority": 1,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      },
      {
        "label": "CampusTopでオンライン英語を体験する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+1JDLAQ+4HHM+TRVYQ",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "child-allowance"
    ]
  },
  {
    "id": "child-rearing-allowance",
    "name": "児童扶養手当",
    "category": "ひとり親支援",
    "organization": "こども家庭庁(実施主体は都道府県・市区町村)",
    "summary": "ひとり親家庭等の生活安定・自立促進のため、所得に応じて月額最大48,050円(児童1人目・2026年4月分から)を支給する全国制度。",
    "benefit_text": "児童1人目は月額最大48,050円(全部支給時・2026年4月分から)、2人目以降は1人につき最大11,350円を上乗せ",
    "benefit_max_yen": 48050,
    "conditions_text": "父母の離婚・死亡等により父または母と生計を同じくしていない児童を監護するひとり親等が対象。所得制限があり、限度額を超えると一部支給または支給停止。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "family_support"
      ]
    },
    "apply_url": "https://www.cfa.go.jp/policies/hitori-oya/fuyou-teate",
    "calculator": "guide/jido-fuyo-teate/",
    "apply_method": "居住する市区町村の児童扶養手当担当窓口へ認定請求書等を提出。",
    "source_checked_at": "2026-10-14",
    "priority": 2,
    "related_offers": [
      {
        "label": "ベビープラネットで保険を無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B8DGS+IGPSI+503M+5YZ77",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "single-parent-education-training-benefit",
      "single-parent-vocational-training-promotion-benefit"
    ]
  },
  {
    "id": "housing-security-benefit",
    "name": "住居確保給付金",
    "category": "住宅支援",
    "organization": "厚生労働省(実施主体は福祉事務所設置自治体の自立相談支援機関)",
    "summary": "離職・廃業などで住まいを失うおそれがある人に、家賃相当額を有期で給付する国のセーフティネット制度。",
    "benefit_text": "家賃相当額を自治体が大家に直接支払う。原則3か月、誠実な求職活動継続で最大9か月まで延長可能",
    "benefit_max_yen": null,
    "conditions_text": "離職・廃業後2年以内、または休業等により収入が離職・廃業と同程度まで減少した方で、収入・資産が一定基準以下であり、誠実に求職活動を行うことが条件。支給上限額は地域の生活保護基準により異なる。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "housing"
      ]
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000073432.html",
    "apply_method": "居住地の自立相談支援機関(福祉事務所設置自治体の窓口)に申請。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [],
    "related_subsidy_ids": [
      "comprehensive-support-fund-housing-entry"
    ]
  },
  {
    "id": "mirai-eco-jutaku-2026",
    "name": "みらいエコ住宅2026事業",
    "category": "住宅支援",
    "organization": "国土交通省・環境省",
    "summary": "省エネ性能の高い新築・リフォーム住宅の取得を、子育て世帯・若者夫婦世帯を中心に国が補助する住宅省エネ支援事業。",
    "benefit_text": "新築はGX志向型住宅125万円/戸、長期優良住宅80万円/戸、ZEH水準住宅40万円/戸。リフォームは最大100万円/戸",
    "benefit_max_yen": 1250000,
    "conditions_text": "子育て世帯・若者夫婦世帯が主対象(GX志向型住宅は世帯要件なし)。床面積要件あり。事業名・補助額は年度ごとに変わるため要最新確認(前身は子育てエコホーム支援事業等)。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "housing"
      ]
    },
    "apply_url": "https://mirai-eco2026.mlit.go.jp/about/",
    "apply_method": "国に登録された住宅事業者(工務店・ハウスメーカー等)を通じて予約・申請する。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "ハピタスリフォームで一括見積もりを取る",
        "url": "https://px.a8.net/svt/ejp?a8mat=45G21P+ARLGUQ+1LP8+1NJK7M",
        "type": "affiliate"
      },
      {
        "label": "補助金活用でお得にリフォーム！まずはお見積もりから♪",
        "url": "https://px.a8.net/svt/ejp?a8mat=4BCFNI+5OTE4Y+2W92+60WN6",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "flat35-kosodate-plus",
      "housing-loan-tax-deduction"
    ]
  },
  {
    "id": "flat35-kosodate-plus",
    "name": "【フラット35】子育てプラス",
    "category": "住宅支援",
    "organization": "住宅金融支援機構(JHF)",
    "summary": "子育て世帯・若者夫婦世帯を対象に、フラット35の金利を子どもの人数等に応じて引き下げる住宅ローン優遇制度。",
    "benefit_text": "子どもの人数・住宅性能等に応じたポイント制で、1ポイントにつき当初5年間年▲0.25%金利を引き下げ",
    "benefit_max_yen": null,
    "conditions_text": "フラット35利用者のうち、子育て世帯(借入申込年度4月1日時点で18歳未満の子がいる世帯)または若年夫婦世帯(夫婦いずれかが40歳未満)が対象。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "housing"
      ]
    },
    "apply_url": "https://www.flat35.com/lp/19/kosodate-plus/index.html",
    "apply_method": "フラット35取扱金融機関での借入申込時に子育てプラスの利用を申し出て、住民票等を提出。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [],
    "related_subsidy_ids": [
      "housing-loan-tax-deduction",
      "mirai-eco-jutaku-2026"
    ]
  },
  {
    "id": "housing-loan-tax-deduction",
    "name": "住宅ローン減税(住宅借入金等特別控除)",
    "category": "住宅支援",
    "organization": "国税庁/国土交通省",
    "summary": "住宅ローンでマイホームを取得・増改築した人の税負担を、最長13年間軽減する国の税制優遇制度。",
    "benefit_text": "年末の住宅ローン残高の0.7%を所得税額から控除(控除しきれない分は住民税から最大97,500円控除)。控除期間は最長13年間",
    "benefit_max_yen": null,
    "conditions_text": "令和8年1月1日〜令和12年12月31日の間に入居し、床面積40㎡以上、償還期間10年以上のローンを利用し、合計所得金額2,000万円以下であること等が要件。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "housing"
      ]
    },
    "apply_url": "https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk2_000017.html",
    "calculator": "guide/jutaku-loan-kojo/",
    "apply_method": "入居初年度は確定申告が必要。給与所得者は2年目以降、勤務先の年末調整で適用可能。",
    "source_checked_at": "2026-07-31",
    "priority": 1,
    "related_offers": [
      {
        "label": "全国優良リフォーム会社への一括見積もりなら【リショップナビ】",
        "url": "https://px.a8.net/svt/ejp?a8mat=4BCFNI+5OTE4Y+2W92+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "flat35-kosodate-plus",
      "mirai-eco-jutaku-2026"
    ]
  },
  {
    "id": "comprehensive-support-fund-housing-entry",
    "name": "生活福祉資金貸付制度 総合支援資金(住宅入居費)",
    "category": "住宅支援",
    "organization": "厚生労働省(実施主体は都道府県社会福祉協議会、窓口は市区町村社会福祉協議会)",
    "summary": "住まいを失った・失うおそれのある低所得世帯等に、敷金・礼金等の入居初期費用を無利子または低利で貸し付ける制度。",
    "benefit_text": "敷金・礼金など賃貸住宅契約に必要な費用を上限40万円まで貸付(連帯保証人ありなら無利子、なしでも年1.5%)",
    "benefit_max_yen": 400000,
    "conditions_text": "失業等により生活に困難を抱え、生活に必要な費用を他から借り入れることが困難な低所得世帯等が対象。返済義務のある「貸付」であり給付金ではない点に注意。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "housing"
      ]
    },
    "apply_url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/seikatsu-fukushi-shikin1/kashitsukejoken.html",
    "apply_method": "居住地の市区町村社会福祉協議会の窓口へ相談・申請。",
    "source_checked_at": "2026-07-31",
    "priority": 3,
    "related_offers": [],
    "related_subsidy_ids": [
      "housing-security-benefit"
    ]
  },
  {
    "id": "high-cost-medical-expense-benefit",
    "name": "高額療養費制度",
    "category": "医療費助成",
    "organization": "協会けんぽ等/厚生労働省",
    "summary": "公的医療保険加入者の月の医療費自己負担が上限額を超えた場合に、超えた分を払い戻す制度。",
    "benefit_text": "月の自己負担が所得区分ごとの限度額を超えた分を払戻し。2026年8月診療分から限度額を引き上げ、8月〜翌年7月の年間上限を新設",
    "benefit_max_yen": null,
    "conditions_text": "公的医療保険(健康保険・国民健康保険等)加入者であれば誰でも対象。限度額は所得・年齢区分により異なる。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.kyoukaikenpo.or.jp/g3/sb3030/r150/",
    "calculator": "guide/kogaku-ryoyohi-jogen/",
    "apply_method": "加入する医療保険者へ「限度額適用認定証」の交付を事前申請するか、事後に高額療養費の支給申請を行う。",
    "source_checked_at": "2026-10-14",
    "priority": 1,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "combined-high-cost-medical-and-longterm-care-benefit",
      "medical-expense-tax-deduction"
    ]
  },
  {
    "id": "sickness-and-injury-allowance",
    "name": "傷病手当金",
    "category": "医療費助成",
    "organization": "協会けんぽ・健康保険組合",
    "summary": "会社員等の健康保険被保険者が病気やケガで働けなくなった際、標準報酬日額の3分の2を最長1年6か月支給する所得保障制度。",
    "benefit_text": "標準報酬日額の3分の2を最長1年6か月支給",
    "benefit_max_yen": null,
    "conditions_text": "健康保険(協会けんぽ・組合健保等)の被保険者であることが条件。自営業者が加入する国民健康保険には原則この給付がない。",
    "tags": {
      "employment_status": [
        "employee",
        "part_time"
      ],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/index.html",
    "calculator": "guide/shobyo-teate/",
    "apply_method": "「健康保険傷病手当金支給申請書」を勤務先経由、または本人が加入する協会けんぽ支部・健保組合へ提出。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "jiritsu-shien-iryo",
    "name": "自立支援医療制度",
    "category": "医療費助成",
    "organization": "市区町村/厚生労働省",
    "summary": "精神通院・更生・育成医療について、医療費の自己負担を原則1割に軽減する公的制度。",
    "benefit_text": "精神通院・更生・育成医療の自己負担を原則1割に軽減(所得区分により月額上限あり)",
    "benefit_max_yen": null,
    "conditions_text": "精神疾患の通院治療、身体障害者の更生医療、障害児の育成医療のいずれかに該当する人が対象。育成医療は18歳未満、更生医療は18歳以上。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.mhlw.go.jp/bunya/shougaihoken/jiritsu/gaiyo.html",
    "apply_method": "居住する市区町村の担当窓口へ申請。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "designated-intractable-disease-medical-subsidy",
    "name": "指定難病医療費助成制度",
    "category": "医療費助成",
    "organization": "都道府県・指定都市/厚生労働省",
    "summary": "国が指定する難病の患者に対し、医療費の自己負担を3割から2割に軽減し、月額の自己負担上限も設定する制度。",
    "benefit_text": "自己負担を3割→2割に軽減し、所得区分に応じた月額自己負担上限を設定",
    "benefit_max_yen": null,
    "conditions_text": "厚生労働大臣が指定する難病(指定難病)と診断され、重症度分類等の基準を満たす患者が対象。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.nanbyou.or.jp/entry/5460",
    "apply_method": "居住する都道府県・指定都市の窓口(保健所等)へ申請。",
    "source_checked_at": "2026-07-31",
    "priority": 2,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": []
  },
  {
    "id": "medical-expense-tax-deduction",
    "name": "医療費控除",
    "category": "医療費助成",
    "organization": "国税庁",
    "summary": "年間の医療費が一定額を超えた場合に所得控除を受けられる税制優遇制度。",
    "benefit_text": "年間医療費が(10万円/所得の5%のいずれか低い方)を超えた分を所得控除(上限200万円)",
    "benefit_max_yen": 2000000,
    "conditions_text": "本人または生計を一にする家族のために支払った医療費が対象。確定申告が必要。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1122.htm",
    "calculator": "guide/iryohi-kojo-ikura/",
    "apply_method": "確定申告時に医療費控除の明細書を添付して申告する。",
    "source_checked_at": "2026-07-31",
    "priority": 1,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "high-cost-medical-expense-benefit"
    ]
  },
  {
    "id": "combined-high-cost-medical-and-longterm-care-benefit",
    "name": "高額医療・高額介護合算療養費制度",
    "category": "医療費助成",
    "organization": "医療保険者/厚生労働省",
    "summary": "1年間の医療保険と介護保険の自己負担合計額が著しく高額になった場合に、基準額を超えた分を払い戻す制度。",
    "benefit_text": "年間の医療+介護自己負担合計が所得区分ごとの基準額(目安約19万〜212万円)を超えた分を払戻し",
    "benefit_max_yen": null,
    "conditions_text": "同一世帯で医療保険と介護保険の両方の自己負担がある人が対象。所得・年齢区分により基準額が異なる。",
    "tags": {
      "employment_status": [],
      "gender": [
        "any"
      ],
      "age_range": [
        null,
        null
      ],
      "requires_employment_insurance": false,
      "region": [
        "nationwide"
      ],
      "purpose": [
        "medical"
      ]
    },
    "apply_url": "https://www.kyoukaikenpo.or.jp/benefit/high_cost_medical_expenses/003/index.html",
    "apply_method": "加入する医療保険者へ支給申請。",
    "source_checked_at": "2026-07-31",
    "priority": 3,
    "related_offers": [
      {
        "label": "保険マンモスでFPに無料相談する",
        "url": "https://px.a8.net/svt/ejp?a8mat=45DYA9+92V95E+5SIO+5YJRM",
        "type": "affiliate"
      }
    ],
    "related_subsidy_ids": [
      "high-cost-medical-expense-benefit"
    ]
  }
]
;
