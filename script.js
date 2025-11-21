// TOEIC 800点突破用 厳選単語リスト (全200問)
const allCardData = [
    // --- 1. 頻出・重要語彙 (General Business) ---
    { id: "general", category: "頻出・重要", question: "tentative", pronunciation: "/tén-tə-tiv/", answer: "仮の、暫定的な", explanation: "Ex: The tentative schedule is subject to change.<br>(仮のスケジュールは変更される可能性があります。)<br>対義語: definitive, confirmed" },
    { id: "general", category: "頻出・重要", question: "mandatory", pronunciation: "/mǽn-də-tɔ̀ː-ri/", answer: "義務的な、必須の", explanation: "Ex: Attendance at the meeting is mandatory.<br>(会議への出席は必須です。)<br>類義語: compulsory, obligatory" },
    { id: "general", category: "頻出・重要", question: "commence", pronunciation: "/kə-méns/", answer: "開始する", explanation: "Ex: The ceremony will commence at noon.<br>(式典は正午に始まります。)<br>Start/Beginのフォーマルな表現。" },
    { id: "general", category: "頻出・重要", question: "discrepancy", pronunciation: "/dis-kré-pən-si/", answer: "不一致、食い違い", explanation: "Ex: There is a discrepancy between the two reports.<br>(2つの報告書の間に食い違いがある。)" },
    { id: "general", category: "頻出・重要", question: "implement", pronunciation: "/ím-plə-mènt/", answer: "実行する、導入する", explanation: "Ex: We need to implement the new policy immediately.<br>(新しい方針を直ちに実行する必要がある。)" },
    { id: "general", category: "頻出・重要", question: "prohibit", pronunciation: "/prou-hí-bət/", answer: "禁止する", explanation: "Ex: Smoking is strictly prohibited in this building.<br>(この建物内での喫煙は厳しく禁止されている。)" },
    { id: "general", category: "頻出・重要", question: "emphasize", pronunciation: "/ém-fə-sàiz/", answer: "強調する", explanation: "Ex: The director emphasized the importance of teamwork.<br>(取締役はチームワークの重要性を強調した。)" },
    { id: "general", category: "頻出・重要", question: "interfere", pronunciation: "/ìn-tər-fíər/", answer: "干渉する、妨げる", explanation: "Ex: Noise can interfere with your concentration.<br>(騒音は集中の妨げになり得る。)<br>withを伴うことが多い。" },
    { id: "general", category: "頻出・重要", question: "designated", pronunciation: "/dé-zig-nèi-təd/", answer: "指定された", explanation: "Ex: Please park in the designated area.<br>(指定されたエリアに駐車してください。)" },
    { id: "general", category: "頻出・重要", question: "confidential", pronunciation: "/kὰn-fə-dén-ʃəl/", answer: "機密の", explanation: "Ex: These documents are strictly confidential.<br>(これらの書類は厳秘扱いです。)" },
    { id: "general", category: "頻出・重要", question: "subsequent", pronunciation: "/sʌ́b-si-kwənt/", answer: "その後の、次の", explanation: "Ex: Subsequent events proved him wrong.<br>(その後の出来事で彼が間違っていたことが証明された。)<br>対義語: previous" },
    { id: "general", category: "頻出・重要", question: "comprehensive", pronunciation: "/kὰm-pri-hén-siv/", answer: "包括的な、総合的な", explanation: "Ex: We offer a comprehensive benefits package.<br>(私たちは包括的な福利厚生パッケージを提供している。)" },
    { id: "general", category: "頻出・重要", question: "dedicate", pronunciation: "/dé-di-kèit/", answer: "捧げる、専念する", explanation: "Ex: She dedicated her life to the project.<br>(彼女はそのプロジェクトに人生を捧げた。)<br>be dedicated to ~ing の形も重要。" },
    { id: "general", category: "頻出・重要", question: "incur", pronunciation: "/in-kə́ːr/", answer: "（負債・損害などを）被る、招く", explanation: "Ex: You may incur a fee for late cancellation.<br>(遅いキャンセルには料金が発生する場合があります。)" },
    { id: "general", category: "頻出・重要", question: "valid", pronunciation: "/vǽ-lid/", answer: "有効な、正当な", explanation: "Ex: This coupon is valid until the end of the month.<br>(このクーポンは今月末まで有効です。)" },
    { id: "general", category: "頻出・重要", question: "unanimous", pronunciation: "/ju-nǽ-nə-məs/", answer: "満場一致の", explanation: "Ex: The board reached a unanimous decision.<br>(取締役会は満場一致の決定に至った。)" },
    { id: "general", category: "頻出・重要", question: "prospective", pronunciation: "/prə-spék-tiv/", answer: "見込みのある、将来の", explanation: "Ex: We interviewed three prospective employees.<br>(私たちは3人の採用候補者を面接した。)" },
    { id: "general", category: "頻出・重要", question: "adjacent", pronunciation: "/ə-dʒéi-sənt/", answer: "隣接した", explanation: "Ex: The parking lot is adjacent to the hotel.<br>(駐車場はホテルに隣接している。)<br>to を伴う。" },
    { id: "general", category: "頻出・重要", question: "acknowledge", pronunciation: "/ək-nά-lidʒ/", answer: "（受け取りを）知らせる、認める", explanation: "Ex: Please acknowledge receipt of this email.<br>(このメールの受領をお知らせください。)" },
    { id: "general", category: "頻出・重要", question: "correspondence", pronunciation: "/kɔ̀ː-rə-spάn-dəns/", answer: "通信、やり取り（手紙・メール等）", explanation: "Ex: All correspondence should be addressed to the manager.<br>(全ての手紙類はマネージャー宛に送られるべきだ。)" },
    { id: "general", category: "頻出・重要", question: "eligible", pronunciation: "/é-li-dʒə-bl/", answer: "資格がある", explanation: "Ex: You are eligible for a bonus.<br>(あなたはボーナスを受け取る資格がある。)<br>対義語: ineligible" },
    { id: "general", category: "頻出・重要", question: "inquiry", pronunciation: "/ín-kwə-ri/", answer: "問い合わせ", explanation: "Ex: We received an inquiry about our new product.<br>(新製品に関する問い合わせを受けた。)" },
    { id: "general", category: "頻出・重要", question: "precaution", pronunciation: "/pri-kɔ́ː-ʃən/", answer: "予防措置", explanation: "Ex: Safety precautions must be followed.<br>(安全予防措置に従わなければならない。)" },
    { id: "general", category: "頻出・重要", question: "complimentary", pronunciation: "/kὰm-plə-mén-tə-ri/", answer: "無料の、敬意を表する", explanation: "Ex: Guests receive a complimentary breakfast.<br>(宿泊客は無料の朝食を受け取れる。)<br>類義語: free of charge" },
    { id: "general", category: "頻出・重要", question: "agenda", pronunciation: "/ə-dʒén-də/", answer: "議題、協議事項", explanation: "Ex: The first item on the agenda is the budget.<br>(議題の最初の項目は予算についてだ。)" },
    { id: "general", category: "頻出・重要", question: "consensus", pronunciation: "/kən-sén-səs/", answer: "合意", explanation: "Ex: We need to reach a consensus on this issue.<br>(この問題について合意に達する必要がある。)" },
    { id: "general", category: "頻出・重要", question: "duration", pronunciation: "/du-réi-ʃən/", answer: "継続期間", explanation: "Ex: For the duration of the flight, please remain seated.<br>(フライトの間、着席していてください。)" },
    { id: "general", category: "頻出・重要", question: "remainder", pronunciation: "/ri-méin-dər/", answer: "残り", explanation: "Ex: I'll spend the remainder of the day working.<br>(一日の残りは仕事をして過ごすつもりだ。)" },
    { id: "general", category: "頻出・重要", question: "exclusively", pronunciation: "/ik-sklúː-siv-li/", answer: "独占的に、～専用の", explanation: "Ex: This lounge is exclusively for members.<br>(このラウンジは会員専用だ。)" },
    { id: "general", category: "頻出・重要", question: "approximately", pronunciation: "/ə-prάk-sə-mət-li/", answer: "およそ", explanation: "Ex: The trip takes approximately two hours.<br>(その旅行はおよそ2時間かかる。)" },
    { id: "general", category: "頻出・重要", question: "consistently", pronunciation: "/kən-sís-tənt-li/", answer: "常に、一貫して", explanation: "Ex: He consistently produces high-quality work.<br>(彼は常に高品質な仕事をする。)" },
    { id: "general", category: "頻出・重要", question: "promptly", pronunciation: "/prάmpt-li/", answer: "即座に、ちょうど（時間）", explanation: "Ex: The meeting will start promptly at 9 AM.<br>(会議は午前9時ちょうどに始まる。)" },
    { id: "general", category: "頻出・重要", question: "reluctant", pronunciation: "/ri-lʌ́k-tənt/", answer: "気乗りしない、渋っている", explanation: "Ex: Investors are reluctant to put money into the company.<br>(投資家はその会社への出資を渋っている。)" },
    { id: "general", category: "頻出・重要", question: "promising", pronunciation: "/prά-mi-siŋ/", answer: "前途有望な", explanation: "Ex: She is a very promising young engineer.<br>(彼女はとても有望な若手エンジニアだ。)" },
    { id: "general", category: "頻出・重要", question: "obsolete", pronunciation: "/ὰb-sə-líːt/", answer: "時代遅れの、廃れた", explanation: "Ex: This technology is now obsolete.<br>(この技術は今や時代遅れだ。)<br>類義語: outdated" },
    { id: "general", category: "頻出・重要", question: "state-of-the-art", pronunciation: "/stèit-əv-ði-άːrt/", answer: "最新鋭の", explanation: "Ex: The facility features state-of-the-art equipment.<br>(その施設は最新鋭の設備を備えている。)" },
    { id: "general", category: "頻出・重要", question: "notify", pronunciation: "/nóu-tə-fài/", answer: "知らせる", explanation: "Ex: Please notify us of any changes.<br>(変更があれば知らせてください。)<br>notify 人 of 事柄 の形をとる。" },
    { id: "general", category: "頻出・重要", question: "waive", pronunciation: "/wéiv/", answer: "（権利などを）放棄する、免除する", explanation: "Ex: The bank agreed to waive the fee.<br>(銀行は手数料の免除に同意した。)" },
    { id: "general", category: "頻出・重要", question: "abide", pronunciation: "/ə-báid/", answer: "（規則などを）守る", explanation: "Ex: All employees must abide by the rules.<br>(全従業員は規則を守らなければならない。)<br>by を伴う。" },
    { id: "general", category: "頻出・重要", question: "verify", pronunciation: "/vé-rə-fài/", answer: "確かめる、検証する", explanation: "Ex: Please verify your account information.<br>(アカウント情報を確認してください。)" },

    // --- 2. 経理・財務・銀行 (Finance) ---
    { id: "finance", category: "経理・財務", question: "revenue", pronunciation: "/ré-və-nùː/", answer: "収益、歳入", explanation: "Ex: Advertising revenue has increased.<br>(広告収入が増加した。)<br>類義語: income, earnings" },
    { id: "finance", category: "経理・財務", question: "deficit", pronunciation: "/dé-fi-sit/", answer: "赤字、不足", explanation: "Ex: We are trying to reduce the budget deficit.<br>(財政赤字を減らそうとしている。)<br>対義語: surplus (黒字)" },
    { id: "finance", category: "経理・財務", question: "expenditure", pronunciation: "/ik-spén-di-tʃər/", answer: "支出、経費", explanation: "Ex: We need to cut unnecessary expenditures.<br>(不必要な支出を削減する必要がある。)" },
    { id: "finance", category: "経理・財務", question: "audit", pronunciation: "/ɔ́ː-dit/", answer: "監査（する）", explanation: "Ex: An external audit is conducted annually.<br>(外部監査が毎年行われる。)" },
    { id: "finance", category: "経理・財務", question: "fiscal", pronunciation: "/fís-kəl/", answer: "会計の、財政の", explanation: "Ex: The fiscal year ends in March.<br>(会計年度は3月に終わる。)" },
    { id: "finance", category: "経理・財務", question: "reimbursement", pronunciation: "/rìː-im-bə́ːrs-mənt/", answer: "払い戻し、返済", explanation: "Ex: Complete this form for travel reimbursement.<br>(旅費の払い戻しのためにこの用紙に記入してください。)" },
    { id: "finance", category: "経理・財務", question: "transaction", pronunciation: "/træn-zǽk-ʃən/", answer: "取引", explanation: "Ex: All transactions are recorded electronically.<br>(全ての取引は電子的に記録される。)" },
    { id: "finance", category: "経理・財務", question: "currency", pronunciation: "/kə́ː-rən-si/", answer: "通貨", explanation: "Ex: The local currency is the Euro.<br>(現地の通貨はユーロだ。)" },
    { id: "finance", category: "経理・財務", question: "outstanding", pronunciation: "/àut-stǽn-diŋ/", answer: "未払いの、傑出した", explanation: "Ex: You have an outstanding balance of $50.<br>(あなたには50ドルの未払い残高がある。)<br>文脈で意味が変わる重要語。" },
    { id: "finance", category: "経理・財務", question: "invoice", pronunciation: "/ín-vɔis/", answer: "請求書", explanation: "Ex: Please send the invoice to the accounting department.<br>(請求書を経理部に送ってください。)" },
    { id: "finance", category: "経理・財務", question: "subsidy", pronunciation: "/sʌ́b-sə-di/", answer: "助成金、補助金", explanation: "Ex: The government provides subsidies for renewable energy.<br>(政府は再生可能エネルギーに補助金を提供している。)" },
    { id: "finance", category: "経理・財務", question: "allocate", pronunciation: "/ǽ-lə-kèit/", answer: "割り当てる、配分する", explanation: "Ex: Funds were allocated for the new project.<br>(資金が新プロジェクトに割り当てられた。)" },
    { id: "finance", category: "経理・財務", question: "turnover", pronunciation: "/tə́ːrn-òou-vər/", answer: "売上高、離職率", explanation: "Ex: The company has an annual turnover of $1 million.<br>(その会社は年商100万ドルだ。)" },
    { id: "finance", category: "経理・財務", question: "deduction", pronunciation: "/di-dʌ́k-ʃən/", answer: "控除、差し引き", explanation: "Ex: Tax deductions are available for donations.<br>(寄付に対して税額控除が利用できる。)" },
    { id: "finance", category: "経理・財務", question: "estimate", pronunciation: "/és-tə-mət/", answer: "見積もり（書）", explanation: "Ex: Can you give me a rough estimate?<br>(概算見積もりをいただけますか？)" },
    { id: "finance", category: "経理・財務", question: "installment", pronunciation: "/in-stɔ́ːl-mənt/", answer: "分割払い（の1回分）", explanation: "Ex: You can pay in monthly installments.<br>(月々の分割払いが可能です。)" },
    { id: "finance", category: "経理・財務", question: "interest", pronunciation: "/ín-trist/", answer: "利子、利益", explanation: "Ex: The loan carries a high interest rate.<br>(そのローンは金利が高い。)" },
    { id: "finance", category: "経理・財務", question: "asset", pronunciation: "/ǽ-set/", answer: "資産", explanation: "Ex: The company's assets include real estate.<br>(その会社の資産には不動産が含まれる。)" },
    { id: "finance", category: "経理・財務", question: "bankruptcy", pronunciation: "/bǽŋk-rʌpt-si/", answer: "倒産、破産", explanation: "Ex: The firm filed for bankruptcy protection.<br>(その会社は破産保護を申請した。)" },
    { id: "finance", category: "経理・財務", question: "portfolio", pronunciation: "/pɔːrt-fóu-li-òu/", answer: "有価証券一覧、作品集", explanation: "Ex: A diversified investment portfolio reduces risk.<br>(分散された投資ポートフォリオはリスクを減らす。)" },
    { id: "finance", category: "経理・財務", question: "dividend", pronunciation: "/dí-vi-dènd/", answer: "配当金", explanation: "Ex: Shareholders will receive a dividend.<br>(株主は配当金を受け取る。)" },
    { id: "finance", category: "経理・財務", question: "mortgage", pronunciation: "/mɔ́ːr-gidʒ/", answer: "住宅ローン、抵当", explanation: "Ex: It took 20 years to pay off the mortgage.<br>(住宅ローンを完済するのに20年かかった。)" },
    { id: "finance", category: "経理・財務", question: "lucrative", pronunciation: "/lúː-krə-tiv/", answer: "儲かる、利益の上がる", explanation: "Ex: It was a lucrative business deal.<br>(それは儲かる商取引だった。)<br>類義語: profitable" },
    { id: "finance", category: "経理・財務", question: "quarter", pronunciation: "/kwɔ́ːr-tər/", answer: "四半期", explanation: "Ex: Earnings for the third quarter were down.<br>(第3四半期の収益は減少した。)" },
    { id: "finance", category: "経理・財務", question: "preliminary", pronunciation: "/pri-lí-mə-nè-ri/", answer: "予備の、準備の", explanation: "Ex: These are just preliminary figures.<br>(これらはほんの予備的な数値です。)" },
    { id: "finance", category: "経理・財務", question: "accrue", pronunciation: "/ə-krúː/", answer: "（利子などが）生じる、蓄積する", explanation: "Ex: Interest will accrue on the account.<br>(口座に利子が発生する。)" },
    { id: "finance", category: "経理・財務", question: "fluctuate", pronunciation: "/flʌ́k-tʃu-èit/", answer: "変動する", explanation: "Ex: Prices fluctuate according to demand.<br>(価格は需要に応じて変動する。)" },
    { id: "finance", category: "経理・財務", question: "projected", pronunciation: "/prə-dʒék-tid/", answer: "推定された、予測された", explanation: "Ex: The projected cost is higher than expected.<br>(見積もりコストは予想より高い。)" },
    { id: "finance", category: "経理・財務", question: "soar", pronunciation: "/sɔ́ːr/", answer: "急騰する", explanation: "Ex: Oil prices soared last month.<br>(先月、原油価格が急騰した。)<br>対義語: plummet (急落する)" },
    { id: "finance", category: "経理・財務", question: "exempt", pronunciation: "/ig-zémpt/", answer: "免除された", explanation: "Ex: Non-profit organizations are exempt from taxes.<br>(非営利団体は課税を免除されている。)" },
    { id: "finance", category: "経理・財務", question: "voucher", pronunciation: "/váu-tʃər/", answer: "引換券、クーポン", explanation: "Ex: This voucher is valid for one free meal.<br>(この引換券は食事1回分無料として有効だ。)" },
    { id: "finance", category: "経理・財務", question: "balance", pronunciation: "/bǽ-ləns/", answer: "残高", explanation: "Ex: Check your account balance.<br>(口座残高を確認してください。)" },
    { id: "finance", category: "経理・財務", question: "withdrawal", pronunciation: "/wið-drɔ́ː-əl/", answer: "引き出し、撤回", explanation: "Ex: I made a withdrawal from the ATM.<br>(ATMからお金を引き出した。)<br>動詞: withdraw" },
    { id: "finance", category: "経理・財務", question: "teller", pronunciation: "/té-lər/", answer: "（銀行の）窓口係", explanation: "Ex: Please take this slip to the teller.<br>(この伝票を窓口係に持って行ってください。)" },
    { id: "finance", category: "経理・財務", question: "remittance", pronunciation: "/ri-mí-tns/", answer: "送金", explanation: "Ex: Please confirm the remittance details.<br>(送金の詳細を確認してください。)" },
    { id: "finance", category: "経理・財務", question: "appraise", pronunciation: "/ə-préiz/", answer: "査定する、評価する", explanation: "Ex: The property was appraised at $2 million.<br>(その不動産は200万ドルと査定された。)" },
    { id: "finance", category: "経理・財務", question: "collateral", pronunciation: "/kə-lǽ-tə-rəl/", answer: "担保", explanation: "Ex: He used his house as collateral for the loan.<br>(彼は家をローンの担保にした。)" },
    { id: "finance", category: "経理・財務", question: "depreciation", pronunciation: "/di-prìː-ʃi-éi-ʃən/", answer: "減価償却、価値の下落", explanation: "Ex: Car depreciation is rapid.<br>(車の価値下落は早い。)" },
    { id: "finance", category: "経理・財務", question: "overhead", pronunciation: "/óu-vər-hèd/", answer: "諸経費", explanation: "Ex: We need to reduce overhead costs.<br>(私たちは諸経費を削減する必要がある。)" },
    { id: "finance", category: "経理・財務", question: "ledger", pronunciation: "/lé-dʒər/", answer: "元帳", explanation: "Ex: The accountant updated the general ledger.<br>(会計士は総勘定元帳を更新した。)" },

    // --- 3. 人事・組織・採用 (HR) ---
    { id: "hr", category: "人事・組織", question: "applicant", pronunciation: "/ǽ-pli-kənt/", answer: "応募者", explanation: "Ex: There were over 100 applicants for the job.<br>(その仕事には100人以上の応募者があった。)" },
    { id: "hr", category: "人事・組織", question: "resume", pronunciation: "/ré-zə-mèi/", answer: "履歴書", explanation: "Ex: Please send your resume by Friday.<br>(金曜日までに履歴書を送ってください。)<br>動詞(再開する)は /ri-zúːm/。" },
    { id: "hr", category: "人事・組織", question: "recruit", pronunciation: "/ri-krúːt/", answer: "採用する、募集する", explanation: "Ex: We are recruiting new staff.<br>(新しいスタッフを募集している。)" },
    { id: "hr", category: "人事・組織", question: "qualification", pronunciation: "/kwὰ-lə-fi-kéi-ʃən/", answer: "資格、適性", explanation: "Ex: He has excellent qualifications.<br>(彼は素晴らしい資格を持っている。)" },
    { id: "hr", category: "人事・組織", question: "personnel", pronunciation: "/pə̀ːr-sə-nél/", answer: "全職員、人事部", explanation: "Ex: All personnel must attend the meeting.<br>(全職員が会議に出席しなければならない。)" },
    { id: "hr", category: "人事・組織", question: "benefit", pronunciation: "/bé-nə-fit/", answer: "福利厚生、手当、利益", explanation: "Ex: The job offers good benefits.<br>(その仕事は福利厚生が良い。)" },
    { id: "hr", category: "人事・組織", question: "compensation", pronunciation: "/kὰm-pən-séi-ʃən/", answer: "報酬、補償", explanation: "Ex: The compensation package includes stock options.<br>(報酬パッケージにはストックオプションが含まれる。)" },
    { id: "hr", category: "人事・組織", question: "executive", pronunciation: "/ig-zé-kjə-tiv/", answer: "重役、幹部", explanation: "Ex: She is a senior executive at the company.<br>(彼女はその会社の上級幹部だ。)" },
    { id: "hr", category: "人事・組織", question: "evaluate", pronunciation: "/i-vǽ-lju-èit/", answer: "評価する", explanation: "Ex: Employees are evaluated once a year.<br>(従業員は年に一度評価される。)" },
    { id: "hr", category: "人事・組織", question: "eligible", pronunciation: "/é-li-dʒə-bl/", answer: "資格がある", explanation: "Ex: You are eligible for promotion.<br>(あなたには昇進の資格がある。)" },
    { id: "hr", category: "人事・組織", question: "pension", pronunciation: "/pén-ʃən/", answer: "年金", explanation: "Ex: The company has a good pension plan.<br>(その会社は良い年金制度を持っている。)" },
    { id: "hr", category: "人事・組織", question: "retirement", pronunciation: "/ri-táiər-mənt/", answer: "退職", explanation: "Ex: He announced his retirement.<br>(彼は退職を発表した。)" },
    { id: "hr", category: "人事・組織", question: "subordinate", pronunciation: "/sə-bɔ́ːr-də-nət/", answer: "部下", explanation: "Ex: She treats her subordinates well.<br>(彼女は部下を大切に扱う。)" },
    { id: "hr", category: "人事・組織", question: "supervisor", pronunciation: "/súː-pər-vài-zər/", answer: "上司、監督者", explanation: "Ex: Report any problems to your supervisor.<br>(問題があれば上司に報告してください。)" },
    { id: "hr", category: "人事・組織", question: "designate", pronunciation: "/dé-zig-nèit/", answer: "指名する、指定する", explanation: "Ex: He was designated as the team leader.<br>(彼はチームリーダーに指名された。)" },
    { id: "hr", category: "人事・組織", question: "successor", pronunciation: "/sək-sé-sər/", answer: "後任者", explanation: "Ex: Who will be his successor?<br>(誰が彼の後任になるのか？)<br>対義語: predecessor (前任者)" },
    { id: "hr", category: "人事・組織", question: "expertise", pronunciation: "/èks-pər-tíːz/", answer: "専門知識", explanation: "Ex: We need someone with legal expertise.<br>(法的な専門知識を持つ人が必要だ。)" },
    { id: "hr", category: "人事・組織", question: "transfer", pronunciation: "/træns-fə́ːr/", answer: "転勤させる、異動する", explanation: "Ex: She was transferred to the Tokyo branch.<br>(彼女は東京支店に転勤になった。)" },
    { id: "hr", category: "人事・組織", question: "termination", pronunciation: "/tə̀ːr-mə-néi-ʃən/", answer: "解雇、終了", explanation: "Ex: Violation of rules may result in termination.<br>(規則違反は解雇につながる可能性がある。)" },
    { id: "hr", category: "人事・組織", question: "mandatory", pronunciation: "/mǽn-də-tɔ̀ː-ri/", answer: "義務的な", explanation: "Ex: The training session is mandatory.<br>(研修会への参加は義務だ。)" },
    { id: "hr", category: "人事・組織", question: "turnover", pronunciation: "/tə́ːrn-òou-vər/", answer: "離職率", explanation: "Ex: High staff turnover is a problem.<br>(高い離職率は問題だ。)" },
    { id: "hr", category: "人事・組織", question: "wage", pronunciation: "/wéidʒ/", answer: "賃金（主に肉体労働の）", explanation: "Ex: The minimum wage was increased.<br>(最低賃金が引き上げられた。)<br>salaryは月給などの給与。" },
    { id: "hr", category: "人事・組織", question: "vacant", pronunciation: "/véi-kənt/", answer: "空いている", explanation: "Ex: The position is still vacant.<br>(そのポストはまだ空いている。)" },
    { id: "hr", category: "人事・組織", question: "colleague", pronunciation: "/kά-liːg/", answer: "同僚", explanation: "Ex: I'm having lunch with a colleague.<br>(同僚とランチをする予定だ。)<br>類義語: coworker" },
    { id: "hr", category: "人事・組織", question: "dedication", pronunciation: "/dè-di-kéi-ʃən/", answer: "献身", explanation: "Ex: We appreciate your dedication.<br>(あなたの献身に感謝します。)" },
    { id: "hr", category: "人事・組織", question: "layoff", pronunciation: "/léi-ɔ̀f/", answer: "一時解雇", explanation: "Ex: The company announced massive layoffs.<br>(会社は大規模な一時解雇を発表した。)" },
    { id: "hr", category: "人事・組織", question: "nominate", pronunciation: "/nά-mə-nèit/", answer: "指名する、推薦する", explanation: "Ex: I'd like to nominate Sarah for the award.<br>(賞にサラを推薦したい。)" },
    { id: "hr", category: "人事・組織", question: "productivity", pronunciation: "/pròu-dʌk-tí-və-ti/", answer: "生産性", explanation: "Ex: We need to improve productivity.<br>(生産性を向上させる必要がある。)" },
    { id: "hr", category: "人事・組織", question: "remuneration", pronunciation: "/ri-mjùː-nə-réi-ʃən/", answer: "報酬、給与", explanation: "Ex: Remuneration will be commensurate with experience.<br>(給与は経験に見合ったものになる。)" },
    { id: "hr", category: "人事・組織", question: "tenure", pronunciation: "/té-njər/", answer: "在職期間", explanation: "Ex: During his tenure as CEO, profits doubled.<br>(彼がCEOとして在職している間に利益は倍増した。)" },
    { id: "hr", category: "人事・組織", question: "certificate", pronunciation: "/sər-tí-fi-kət/", answer: "証明書", explanation: "Ex: You will receive a certificate of completion.<br>(修了証明書を受け取ることになる。)" },
    { id: "hr", category: "人事・組織", question: "increment", pronunciation: "/ín-krə-mənt/", answer: "昇給、増加", explanation: "Ex: Employees receive an annual salary increment.<br>(従業員は毎年の昇給を受け取る。)" },
    { id: "hr", category: "人事・組織", question: "morale", pronunciation: "/mə-rǽl/", answer: "士気", explanation: "Ex: Team morale is low.<br>(チームの士気が低い。)<br>moral (道徳) との発音・意味の違いに注意。" },
    { id: "hr", category: "人事・組織", question: "shift", pronunciation: "/ʃíft/", answer: "交代勤務", explanation: "Ex: I'm working the night shift.<br>(私は夜勤をしている。)" },
    { id: "hr", category: "人事・組織", question: "trainee", pronunciation: "/trèi-níː/", answer: "研修生", explanation: "Ex: The new trainees started today.<br>(新しい研修生たちが今日から始まった。)" },
    { id: "hr", category: "人事・組織", question: "workforce", pronunciation: "/wə́ːrk-fɔ̀rs/", answer: "全従業員、労働力", explanation: "Ex: We have a diverse workforce.<br>(私たちは多様な労働力を持っている。)" },
    { id: "hr", category: "人事・組織", question: "accomplished", pronunciation: "/ə-kάm-pliʃt/", answer: "熟達した", explanation: "Ex: She is an accomplished pianist.<br>(彼女は熟達したピアニストだ。)" },
    { id: "hr", category: "人事・組織", question: "appraisal", pronunciation: "/ə-préi-zəl/", answer: "評価、査定", explanation: "Ex: Performance appraisals are due next week.<br>(業績評価は来週が期限だ。)" },
    { id: "hr", category: "人事・組織", question: "dismissal", pronunciation: "/dis-mí-səl/", answer: "解雇", explanation: "Ex: Theft is grounds for immediate dismissal.<br>(窃盗は即時解雇の理由になる。)" },
    { id: "hr", category: "人事・組織", question: "competent", pronunciation: "/kάm-pə-tənt/", answer: "有能な", explanation: "Ex: We need a competent manager.<br>(有能なマネージャーが必要だ。)" },

    // --- 4. 営業・広告・顧客 (Marketing) ---
    { id: "marketing", category: "営業・広告", question: "campaign", pronunciation: "/kæm-péin/", answer: "キャンペーン、運動", explanation: "Ex: The advertising campaign was a success.<br>(広告キャンペーンは成功だった。)" },
    { id: "marketing", category: "営業・広告", question: "competitor", pronunciation: "/kəm-pé-ti-tər/", answer: "競合他社", explanation: "Ex: We are ahead of our competitors.<br>(我々は競合他社より先を行っている。)" },
    { id: "marketing", category: "営業・広告", question: "consumer", pronunciation: "/kən-súː-mər/", answer: "消費者", explanation: "Ex: Consumer confidence is rising.<br>(消費者信頼感は上昇している。)" },
    { id: "marketing", category: "営業・広告", question: "demand", pronunciation: "/di-mǽnd/", answer: "需要", explanation: "Ex: There is a high demand for electric cars.<br>(電気自動車への高い需要がある。)" },
    { id: "marketing", category: "営業・広告", question: "distribution", pronunciation: "/dìs-trə-bjúː-ʃən/", answer: "流通、配布", explanation: "Ex: We need to improve our distribution network.<br>(流通網を改善する必要がある。)" },
    { id: "marketing", category: "営業・広告", question: "launch", pronunciation: "/lɔ́ːntʃ/", answer: "発売する、開始する", explanation: "Ex: We plan to launch the product in May.<br>(5月にその製品を発売する予定だ。)" },
    { id: "marketing", category: "営業・広告", question: "market share", pronunciation: "/mάːr-kit ʃèər/", answer: "市場占有率", explanation: "Ex: Our goal is to increase market share.<br>(目標は市場シェアを拡大することだ。)" },
    { id: "marketing", category: "営業・広告", question: "brochure", pronunciation: "/brou-ʃúər/", answer: "パンフレット", explanation: "Ex: Please take a brochure.<br>(パンフレットをお取りください。)" },
    { id: "marketing", category: "営業・広告", question: "flyer", pronunciation: "/flái-ər/", answer: "チラシ", explanation: "Ex: We handed out flyers on the street.<br>(通りでチラシを配った。)" },
    { id: "marketing", category: "営業・広告", question: "publicity", pronunciation: "/pʌb-lí-sə-ti/", answer: "宣伝、知名度", explanation: "Ex: The event generated a lot of publicity.<br>(そのイベントは多くの宣伝効果を生んだ。)" },
    { id: "marketing", category: "営業・広告", question: "respondent", pronunciation: "/ri-spάn-dənt/", answer: "回答者", explanation: "Ex: Most respondents preferred the new design.<br>(回答者の大半は新デザインを好んだ。)" },
    { id: "marketing", category: "営業・広告", question: "strategy", pronunciation: "/strǽ-tə-dʒi/", answer: "戦略", explanation: "Ex: We need a new marketing strategy.<br>(新しいマーケティング戦略が必要だ。)" },
    { id: "marketing", category: "営業・広告", question: "survey", pronunciation: "/sə́ːr-vei/", answer: "調査", explanation: "Ex: We conducted a customer satisfaction survey.<br>(顧客満足度調査を実施した。)" },
    { id: "marketing", category: "営業・広告", question: "target", pronunciation: "/tάːr-git/", answer: "標的（にする）", explanation: "Ex: Our products target teenagers.<br>(当社の製品はティーンエイジャーをターゲットにしている。)" },
    { id: "marketing", category: "営業・広告", question: "trend", pronunciation: "/trénd/", answer: "傾向、流行", explanation: "Ex: We analyze current market trends.<br>(現在の市場動向を分析する。)" },
    { id: "marketing", category: "営業・広告", question: "endorsement", pronunciation: "/in-dɔ́ːrs-mənt/", answer: "推奨、（有名人の）お墨付き", explanation: "Ex: The celebrity endorsement boosted sales.<br>(有名人のお墨付きが売上を押し上げた。)" },
    { id: "marketing", category: "営業・広告", question: "favorable", pronunciation: "/féi-və-rə-bl/", answer: "好意的な", explanation: "Ex: The reviews were largely favorable.<br>(レビューは概ね好意的だった。)" },
    { id: "marketing", category: "営業・広告", question: "generic", pronunciation: "/dʒə-né-rik/", answer: "ノーブランドの、一般的な", explanation: "Ex: Generic drugs are cheaper.<br>(ジェネリック医薬品は安い。)" },
    { id: "marketing", category: "営業・広告", question: "niche", pronunciation: "/nítʃ/", answer: "隙間（産業）", explanation: "Ex: We found a niche in the market.<br>(市場のニッチを見つけた。)" },
    { id: "marketing", category: "営業・広告", question: "demographic", pronunciation: "/dè-mə-grǽ-fik/", answer: "人口統計（学）の、顧客層", explanation: "Ex: We are targeting a younger demographic.<br>(より若い顧客層をターゲットにしている。)" },
    { id: "marketing", category: "営業・広告", question: "subscription", pronunciation: "/səb-skríp-ʃən/", answer: "定期購読", explanation: "Ex: I renewed my subscription to the magazine.<br>(雑誌の定期購読を更新した。)" },
    { id: "marketing", category: "営業・広告", question: "retail", pronunciation: "/ríː-teil/", answer: "小売り", explanation: "Ex: The retail price is $20.<br>(小売価格は20ドルだ。)<br>対義語: wholesale (卸売り)" },
    { id: "marketing", category: "営業・広告", question: "outlet", pronunciation: "/áut-let/", answer: "店舗、はけ口", explanation: "Ex: The company has many retail outlets.<br>(その会社は多くの小売店舗を持っている。)" },
    { id: "marketing", category: "営業・広告", question: "affordable", pronunciation: "/ə-fɔ́ːr-də-bl/", answer: "手頃な価格の", explanation: "Ex: We offer affordable housing.<br>(手頃な価格の住宅を提供している。)" },
    { id: "marketing", category: "営業・広告", question: "testimonial", pronunciation: "/tès-tə-móu-ni-əl/", answer: "お客様の声、推薦文", explanation: "Ex: Customer testimonials are on the website.<br>(顧客の推薦文がウェブサイトに載っている。)" },
    { id: "marketing", category: "営業・広告", question: "boost", pronunciation: "/búːst/", answer: "押し上げる、高める", explanation: "Ex: The ad helped boost sales.<br>(その広告は売上アップに貢献した。)" },
    { id: "marketing", category: "営業・広告", question: "leaflet", pronunciation: "/líːf-lət/", answer: "チラシ", explanation: "Ex: Distribute leaflets in the neighborhood.<br>(近所にチラシを配る。)" },
    { id: "marketing", category: "営業・広告", question: "potential", pronunciation: "/pə-tén-ʃəl/", answer: "潜在的な", explanation: "Ex: Identify potential customers.<br>(潜在顧客を特定する。)" },
    { id: "marketing", category: "営業・広告", question: "commercial", pronunciation: "/kə-mə́ːr-ʃəl/", answer: "商業の、ＣＭ", explanation: "Ex: Commercial real estate prices are falling.<br>(商業用不動産の価格が下落している。)" },
    { id: "marketing", category: "営業・広告", question: "diverse", pronunciation: "/di-və́ːrs/", answer: "多様な", explanation: "Ex: We offer a diverse range of products.<br>(多様な製品を提供している。)" },
    { id: "marketing", category: "営業・広告", question: "loyalty", pronunciation: "/lɔ́i-əl-ti/", answer: "忠誠心", explanation: "Ex: Brand loyalty is important.<br>(ブランドへの忠誠心は重要だ。)" },
    { id: "marketing", category: "営業・広告", question: "exclusive", pronunciation: "/ik-sklúː-siv/", answer: "独占的な、高級な", explanation: "Ex: An exclusive interview with the CEO.<br>(CEOへの独占インタビュー。)" },
    { id: "marketing", category: "営業・広告", question: "attract", pronunciation: "/ə-trǽkt/", answer: "引きつける", explanation: "Ex: The display attracted many people.<br>(その展示は多くの人を引きつけた。)" },
    { id: "marketing", category: "営業・広告", question: "reputation", pronunciation: "/rè-pju-téi-ʃən/", answer: "評判", explanation: "Ex: The company has a good reputation.<br>(その会社は評判が良い。)" },
    { id: "marketing", category: "営業・広告", question: "satisfaction", pronunciation: "/sæ̀-tis-fǽk-ʃən/", answer: "満足", explanation: "Ex: Customer satisfaction is our priority.<br>(顧客満足が我々の優先事項だ。)" },
    { id: "marketing", category: "営業・広告", question: "coupon", pronunciation: "/kúː-pɔn/", answer: "割引券", explanation: "Ex: Use this coupon for a 10% discount.<br>(10%割引のためにこのクーポンを使って。)" },
    { id: "marketing", category: "営業・広告", question: "inventory", pronunciation: "/ín-vən-tɔ̀ː-ri/", answer: "在庫（目録）", explanation: "Ex: We need to reduce inventory.<br>(在庫を減らす必要がある。)" },
    { id: "marketing", category: "営業・広告", question: "merchandise", pronunciation: "/mə́ːr-tʃən-dàiz/", answer: "商品", explanation: "Ex: Display the merchandise attractively.<br>(商品を魅力的に陳列する。)" },
    { id: "marketing", category: "営業・広告", question: "quote", pronunciation: "/kwóut/", answer: "見積もり（額）", explanation: "Ex: Get a quote for the repair.<br>(修理の見積もりを取る。)<br>quotationとも言う。" },
    { id: "marketing", category: "営業・広告", question: "clientele", pronunciation: "/klài-ən-tél/", answer: "（集合的に）顧客、常連客", explanation: "Ex: The shop has a wealthy clientele.<br>(その店は裕福な顧客層を持っている。)" },

    // --- 5. 生産・物流・技術 (Logistics & Tech) ---
    { id: "production", category: "生産・物流", question: "shipment", pronunciation: "/ʃíp-mənt/", answer: "発送、積荷", explanation: "Ex: The shipment has been delayed.<br>(積荷が遅れている。)" },
    { id: "production", category: "生産・物流", question: "warehouse", pronunciation: "/wéər-hàus/", answer: "倉庫", explanation: "Ex: The goods are stored in the warehouse.<br>(商品は倉庫に保管されている。)" },
    { id: "production", category: "生産・物流", question: "freight", pronunciation: "/fréit/", answer: "貨物、運送料", explanation: "Ex: The freight charges are high.<br>(運送料が高い。)" },
    { id: "production", category: "生産・物流", question: "manufacture", pronunciation: "/mæ̀-njə-fǽk-tʃər/", answer: "製造する", explanation: "Ex: They manufacture car parts.<br>(彼らは自動車部品を製造している。)" },
    { id: "production", category: "生産・物流", question: "assembly", pronunciation: "/ə-sém-bli/", answer: "組み立て", explanation: "Ex: The assembly line is operating 24/7.<br>(組立ラインは24時間稼働している。)" },
    { id: "production", category: "生産・物流", question: "defect", pronunciation: "/díː-fekt/", answer: "欠陥", explanation: "Ex: The product was recalled due to a defect.<br>(その製品は欠陥のためリコールされた。)" },
    { id: "production", category: "生産・物流", question: "inspection", pronunciation: "/in-spék-ʃən/", answer: "検査", explanation: "Ex: Pass the safety inspection.<br>(安全検査に合格する。)" },
    { id: "production", category: "生産・物流", question: "maintenance", pronunciation: "/méin-tə-nəns/", answer: "保守、整備", explanation: "Ex: The machine requires regular maintenance.<br>(その機械は定期的な整備が必要だ。)" },
    { id: "production", category: "生産・物流", question: "capacity", pronunciation: "/kə-pǽ-sə-ti/", answer: "生産能力、定員", explanation: "Ex: The factory is running at full capacity.<br>(工場はフル稼働している。)" },
    { id: "production", category: "生産・物流", question: "appliance", pronunciation: "/ə-plái-əns/", answer: "（家庭用）電化製品", explanation: "Ex: Kitchen appliances like toasters and blenders.<br>(トースターやミキサーなどのキッチン家電。)" },
    { id: "production", category: "生産・物流", question: "specifications", pronunciation: "/spè-sə-fi-kéi-ʃənz/", answer: "仕様書、スペック", explanation: "Ex: Check the product specifications.<br>(製品仕様を確認して。)" },
    { id: "production", category: "生産・物流", question: "component", pronunciation: "/kəm-póu-nənt/", answer: "部品", explanation: "Ex: Electronic components are in short supply.<br>(電子部品が不足している。)" },
    { id: "production", category: "生産・物流", question: "patent", pronunciation: "/pǽ-tnt/", answer: "特許", explanation: "Ex: Apply for a patent.<br>(特許を出願する。)" },
    { id: "production", category: "生産・物流", question: "prototype", pronunciation: "/próu-tə-tàip/", answer: "試作品", explanation: "Ex: Testing the prototype.<br>(試作品をテストする。)" },
    { id: "production", category: "生産・物流", question: "logistics", pronunciation: "/lou-dʒís-tiks/", answer: "物流", explanation: "Ex: He works in logistics.<br>(彼は物流業界で働いている。)" },
    { id: "production", category: "生産・物流", question: "fragile", pronunciation: "/frǽ-dʒəl/", answer: "壊れやすい", explanation: "Ex: Handle with care, contents are fragile.<br>(取扱注意、中身は壊れ物です。)" },
    { id: "production", category: "生産・物流", question: "expedite", pronunciation: "/éks-pə-dàit/", answer: "早める、促進する", explanation: "Ex: Can you expedite the shipping?<br>(発送を早めてもらえますか？)" },
    { id: "production", category: "生産・物流", question: "courier", pronunciation: "/kú-ri-ər/", answer: "宅配業者", explanation: "Ex: Send the package by courier.<br>(荷物を宅配便で送る。)" },
    { id: "production", category: "生産・物流", question: "inventory", pronunciation: "/ín-vən-tɔ̀ː-ri/", answer: "在庫", explanation: "Ex: Check the inventory level.<br>(在庫レベルを確認する。)" },
    { id: "production", category: "生産・物流", question: "procurement", pronunciation: "/prə-kjúər-mənt/", answer: "調達", explanation: "Ex: The procurement department buys raw materials.<br>(調達部門が原材料を購入する。)" },
    { id: "production", category: "生産・物流", question: "outage", pronunciation: "/áu-tidʒ/", answer: "供給停止、停電", explanation: "Ex: A power outage halted production.<br>(停電で生産が停止した。)" },
    { id: "production", category: "生産・物流", question: "glitch", pronunciation: "/glítʃ/", answer: "（機器の）故障、不具合", explanation: "Ex: A technical glitch caused the delay.<br>(技術的な不具合が遅れの原因だった。)" },
    { id: "production", category: "生産・物流", question: "warranty", pronunciation: "/wɔ́ː-rən-ti/", answer: "保証（書）", explanation: "Ex: The product comes with a two-year warranty.<br>(その製品には2年保証がついている。)" },
    { id: "production", category: "生産・物流", question: "blueprint", pronunciation: "/blúː-prìnt/", answer: "設計図", explanation: "Ex: Review the blueprints for the new building.<br>(新ビルの設計図を見直す。)" },
    { id: "production", category: "生産・物流", question: "raw material", pronunciation: "/rɔ́ː mə-tí-ri-əl/", answer: "原材料", explanation: "Ex: The cost of raw materials has risen.<br>(原材料費が上がった。)" },
    { id: "production", category: "生産・物流", question: "contractor", pronunciation: "/kάn-træk-tər/", answer: "請負業者", explanation: "Ex: We hired a contractor to renovate the office.<br>(オフィス改装のために業者を雇った。)" },
    { id: "production", category: "生産・物流", question: "mechanism", pronunciation: "/mé-kə-nì-zəm/", answer: "仕組み、機械装置", explanation: "Ex: The locking mechanism is broken.<br>(ロックの仕組みが壊れている。)" },
    { id: "production", category: "生産・物流", question: "durable", pronunciation: "/dú-rə-bl/", answer: "耐久性のある", explanation: "Ex: This fabric is very durable.<br>(この布地はとても耐久性がある。)" },
    { id: "production", category: "生産・物流", question: "manually", pronunciation: "/mǽ-nju-ə-li/", answer: "手動で", explanation: "Ex: The gate must be opened manually.<br>(その門は手動で開けなければならない。)" },
    { id: "production", category: "生産・物流", question: "efficient", pronunciation: "/i-fí-ʃənt/", answer: "効率的な", explanation: "Ex: An energy-efficient engine.<br>(エネルギー効率の良いエンジン。)" },
    { id: "production", category: "生産・物流", question: "operate", pronunciation: "/ά-pə-rèit/", answer: "操作する、作動する", explanation: "Ex: Do not operate heavy machinery.<br>(重機を操作しないでください。)" },
    { id: "production", category: "生産・物流", question: "restore", pronunciation: "/ri-stɔ́ːr/", answer: "修復する", explanation: "Ex: Restore the system to its original state.<br>(システムを元の状態に復元する。)" },
    { id: "production", category: "生産・物流", question: "dimension", pronunciation: "/di-mén-ʃən/", answer: "寸法", explanation: "Ex: Measure the dimensions of the room.<br>(部屋の寸法を測る。)" },
    { id: "production", category: "生産・物流", question: "precaution", pronunciation: "/pri-kɔ́ː-ʃən/", answer: "予防策", explanation: "Ex: Take precautions against fire.<br>(火事に対する予防策をとる。)" },
    { id: "production", category: "生産・物流", question: "hazard", pronunciation: "/hǽ-zərd/", answer: "危険（要因）", explanation: "Ex: A safety hazard.<br>(安全上の危険要因。)" },
    { id: "production", category: "生産・物流", question: "suspend", pronunciation: "/sə-spénd/", answer: "一時停止する", explanation: "Ex: Production was suspended due to the strike.<br>(ストライキのため生産が一時停止された。)" },
    { id: "production", category: "生産・物流", question: "transit", pronunciation: "/trǽn-sit/", answer: "輸送", explanation: "Ex: Goods damaged in transit.<br>(輸送中に破損した商品。)" },
    { id: "production", category: "生産・物流", question: "assemble", pronunciation: "/ə-sém-bl/", answer: "組み立てる", explanation: "Ex: It takes two hours to assemble.<br>(組み立てるのに2時間かかる。)" },
    { id: "production", category: "生産・物流", question: "innovative", pronunciation: "/í-nə-vèi-tiv/", answer: "革新的な", explanation: "Ex: An innovative design.<br>(革新的なデザイン。)" },
    { id: "production", category: "生産・物流", question: "labor", pronunciation: "/léi-bər/", answer: "労働", explanation: "Ex: Manual labor.<br>(肉体労働。)" }
];

// --- ロジック部分 ---

let cardData = [...allCardData];
let currentIndex = 0;

// タイマー用変数
let startTime;
let timerInterval;
let isTimerRunning = false;

// 音声用変数
let voices = [];

const cardElement = document.getElementById('flashcard');
const categoryEl = document.getElementById('category');
const questionEl = document.getElementById('question');
const pronunciationEl = document.getElementById('pronunciation');
const answerEl = document.getElementById('answer');
const explanationEl = document.getElementById('explanation');
const progressEl = document.getElementById('progress');
const timerEl = document.getElementById('timer');

// ■■■ 音声ロード処理 (ここが重要) ■■■
function loadVoices() {
    // ブラウザから使える音声リストを取得
    voices = window.speechSynthesis.getVoices();
}

// Chromeなどは非同期で読み込まれるためイベントリスナが必要
loadVoices();
if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

// ■■■ 音声再生機能 (ネイティブ指定版) ■■■
function playAudio(event) {
    if(event) event.stopPropagation();

    const text = cardData[currentIndex].question;
    const utterance = new SpeechSynthesisUtterance(text);

    // 音声リストからネイティブの英語ボイスを優先的に探す
    // 優先順: 1. Google US English (Chrome), 2. Samantha (Mac), 3. Microsoft Zira (Win), 4. その他 en-US
    const englishVoice = voices.find(v => v.name.includes('Google US English')) 
                      || voices.find(v => v.name.includes('Samantha'))
                      || voices.find(v => v.name.includes('Microsoft Zira'))
                      || voices.find(v => v.lang === 'en-US')
                      || voices.find(v => v.lang.startsWith('en'));

    // 見つかった場合、そのボイスをセット
    if (englishVoice) {
        utterance.voice = englishVoice;
        utterance.lang = englishVoice.lang; // 言語設定も同期
    } else {
        // 見つからない場合はデフォルト設定
        utterance.lang = 'en-US';
    }

    utterance.rate = 0.9; // 少し聞き取りやすく
    utterance.pitch = 1.0;

    window.speechSynthesis.cancel(); // 再生中の音声を停止
    window.speechSynthesis.speak(utterance);
}

// --- 以下、タイマーやカード操作は前回と同じ ---

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - startTime) / 1000;
        timerEl.textContent = elapsedTime.toFixed(2);
    }, 10);
}

function stopTimer() {
    if (isTimerRunning) {
        clearInterval(timerInterval);
        isTimerRunning = false;
    }
}

function filterCards() {
    const select = document.getElementById('unit-select');
    const selectedUnit = select.value;

    if (selectedUnit === 'all') {
        cardData = [...allCardData];
    } else {
        cardData = allCardData.filter(item => item.id === selectedUnit);
    }

    currentIndex = 0;
    shuffleCards(); 
}

function updateCard() {
    cardElement.classList.remove('is-flipped');

    setTimeout(() => {
        const data = cardData[currentIndex];
        updateCategoryColor(data.id);
        
        categoryEl.textContent = data.category;
        questionEl.textContent = data.question;
        pronunciationEl.textContent = data.pronunciation;
        answerEl.textContent = data.answer;
        explanationEl.innerHTML = data.explanation;
        progressEl.textContent = `${currentIndex + 1} / ${cardData.length}`;

        startTimer();
        
        // 自動再生したい場合は以下のコメントアウトを外す
        // setTimeout(() => playAudio(), 300); 
    }, 200);
}

function updateCategoryColor(id) {
    const colors = {
        general: "#34495e",
        finance: "#27ae60",
        hr: "#8e44ad",
        marketing: "#e67e22",
        production: "#c0392b"
    };
    categoryEl.style.backgroundColor = colors[id] || "#2c3e50";
}

function flipCard(event) {
    if (event && event.target.closest('.audio-btn')) return;

    if (!cardElement.classList.contains('is-flipped')) {
        stopTimer();
    }
    cardElement.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cardData.length - 1) {
        currentIndex++;
        updateCard();
    } else {
        const loop = confirm("最後の単語です。最初に戻りますか？");
        if(loop) {
            currentIndex = 0;
            updateCard();
        }
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    for (let i = cardData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardData[i], cardData[j]] = [cardData[j], cardData[i]];
    }
    currentIndex = 0;
    updateCard();
}

// 初期化
updateCard();