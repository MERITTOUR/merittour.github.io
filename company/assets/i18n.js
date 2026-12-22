/* 회사소개(/company/) 언어 전환 — 한국어 · English · 日本語 (2026-12-10 · Min 「company쪽은 영어 일본어로 바꿀 수 있는 기능도 만들어줘」)
   · 원문(한국어)은 index.html 과 /assets/prices-2027.js 에 그대로 있다. 이 파일은 화면에 그려진 글 조각을 사전(T)으로 바꿔 끼울 뿐이다.
   · 글 조각 = 텍스트 노드 하나(앞뒤 공백을 뗀 것). <b> 같은 안쪽 태그에서 조각이 갈리므로, 한 문장이 여러 줄로 나뉘어 있다 — 순서대로 이어 읽으면 문장이 된다.
   · 사전에 없는 조각은 한국어로 남는다(금액 · 박수 · 시간은 아래 RULES 가 바꾼다). 한국어 문안을 고치면 여기 같은 줄의 첫 칸도 같이 고친다.
   · 계약서 전문(#modal-contract · #modal-longstay-contract 본문)은 v1.5 한국어 원문이라 번역하지 않는다 — 위에 안내 한 줄만 붙인다.
   · 고른 언어는 localStorage(mtLang)와 주소의 ?lang=en|ja|ko 로 기억한다. */
(function () {
  'use strict';
  var T = [
    /* 머리 · 레일 */
    ['처음으로', 'Home', 'トップへ'],
    ['메리트투어 회사 소개', 'About MERITTOUR', 'メリットツアー 会社案内'],
    ['일본 주요 골프 리조트 예약부터', 'From reservations at Japan’s leading golf resorts', '日本の主要ゴルフリゾートのご予約から'],
    ['항공 · 숙박 · 라운딩 · 송영까지', 'to flights, lodging, rounds and transfers', '航空・宿泊・ラウンド・送迎まで'],
    ['회원권 안내 바로가기', 'Membership', '会員権のご案内'],
    ['장기숙박 계약 안내 바로가기', 'Long-stay contract', '長期滞在契約のご案内'],
    ['마감', 'Closed', '募集終了'],
    ['2027 예약 안내 바로가기', '2027 booking guide (Korean)', '2027年ご予約案内（韓国語）'],
    ['전화 상담', 'Call us', 'お電話'],
    ['카카오톡 상담', 'KakaoTalk', 'カカオトーク'],
    ['홈페이지 바로가기', 'Booking website', '予約サイト'],
    ['아래로 더 보기', 'Scroll for more', '下へスクロール'],
    ['회사 소개', 'About us', '会社紹介'],
    ['회원권 안내', 'Membership', '会員権のご案内'],
    ['장기숙박 계약', 'Long-stay contract', '長期滞在契約'],
    ['운영 지역', 'Destinations', '運営エリア'],
    ['상담 문의', 'Contact', 'お問い合わせ'],
    /* 회사 소개 */
    ['정돈된 일정,', 'Well-organized schedules,', '整ったスケジュール、'],
    ['편안한 이동,', 'comfortable transfers,', '快適な移動、'],
    ['안정적인 예약.', 'reliable reservations.', '安定したご予約。'],
    ['메리트투어는 한 번의 예약을 넘어,', 'Beyond a single booking,', 'メリットツアーは一度のご予約にとどまらず、'],
    ['회원 고객의 일정이 자연스럽게 이어지는', 'MERITTOUR aims for golf travel in which', '会員様のご予定が自然につながる'],
    ['골프여행을 지향합니다.', 'our members’ plans flow naturally from trip to trip.', 'ゴルフ旅行を目指しています。'],
    ['메리트투어는', 'Centered on', 'メリットツアーは'],
    ['일본 주요 골프 리조트', 'Japan’s leading golf resorts', '日本の主要ゴルフリゾート'],
    ['를 중심으로 항공, 숙박, 라운딩, 송영, 멤버십 골프 예약 서비스를 통합 제공하는', ', MERITTOUR brings flights, lodging, rounds, transfers and membership golf reservations together as a', 'を中心に、航空・宿泊・ラウンド・送迎・メンバーシップゴルフ予約サービスを一括でご提供する'],
    ['회원제 골프 전문 여행사', 'members-only golf travel agency', '会員制ゴルフ専門旅行会社'],
    ['입니다.', '.', 'です。'],
    ['회원 예약, 연부킹(연간 항공 좌석·객실 사전 확보) 운영, 골프장별 일정 관리 등 회원제 골프여행에 필요한 예약 과정을 체계적으로 관리합니다. 회원님께서는 복잡한 해외 골프 일정을 보다 편안하고 안정적으로 이용하실 수 있습니다.',
      'We systematically manage every step that members-only golf travel requires — member reservations, annual block bookings (securing flight seats and rooms for the year in advance) and scheduling at each course — so that members can enjoy overseas golf trips with ease and confidence.',
      '会員様のご予約、年間ブッキング（年間の航空座席・客室の事前確保）の運営、ゴルフ場ごとの日程管理など、会員制ゴルフ旅行に必要な予約業務を体系的に管理しています。会員様は複雑な海外ゴルフのご旅程を、より快適に安心してご利用いただけます。'],
    ['메리트투어의 약속', 'Our commitments', 'メリットツアーのお約束'],
    ['회원 예약 관리', 'Member reservation management', '会員予約の管理'],
    ['회원 예약, 연부킹, 일정별 가능 여부 확인을 체계적으로 관리합니다. 회원님께서는', 'We systematically manage member reservations, annual block bookings and availability checks. Members can book trips to Japan’s leading golf resorts according to the', '会員様のご予約、年間ブッキング、日程ごとの空き状況の確認を体系的に管理しています。会員様は'],
    ['우선예약 기간', 'priority booking period', '優先予約期間'],
    ['과', ' and the ', 'と'],
    ['연부킹 운영 기준', 'annual block-booking rules', '年間ブッキングの運営基準'],
    ['에 따라 일본 주요 골프 리조트 일정을 예약하실 수 있습니다.', '.', 'に基づき、日本の主要ゴルフリゾートの日程をご予約いただけます。'],
    ['원스톱 골프여행', 'One-stop golf travel', 'ワンストップのゴルフ旅行'],
    ['항공, 숙박, 라운딩, 송영을 한 번에 연결해 복잡한 해외 골프 일정을 간편하게 준비하실 수 있습니다.', 'Flights, lodging, rounds and transfers are arranged together, so an overseas golf trip is simple to prepare.', '航空・宿泊・ラウンド・送迎を一度に手配し、複雑な海外ゴルフのご旅程を手軽にご準備いただけます。'],
    ['상담 중심 운영', 'Consultation-centered service', 'ご相談を中心とした運営'],
    ['전화, 카카오톡, 문자 안내를 통해 출발 전부터 귀국까지 필요한 정보를 단계별로 안내드립니다.', 'By phone, KakaoTalk and text message, we guide you step by step from before departure until you return home.', 'お電話、カカオトーク、SMSで、ご出発前からご帰国まで必要な情報を段階ごとにご案内します。'],
    /* 회원권 */
    ['🟢 현재 모집 중', '🟢 Now open for enrollment', '🟢 現在募集中'],
    ['EWRC Ⅱ 회원권 안내', 'EWRC Ⅱ Membership', 'EWRC Ⅱ 会員権のご案内'],
    ['Enjoy World Resort Club Ⅱ — 평생 회원권', 'Enjoy World Resort Club Ⅱ — lifetime membership', 'Enjoy World Resort Club Ⅱ — 生涯会員権'],
    ['입회금', 'Enrollment fee', '入会金'],
    ['700만원', '₩7,000,000', '700万ウォン'],
    ['소멸성 · 개인 명의', 'Non-refundable · in an individual’s name', '返還なし・個人名義'],
    ['이용 인원', 'Party size', 'ご利用人数'],
    ['최대 4인', 'Up to 4', '最大4名'],
    ['정회원 1 + 무기명 3', '1 registered member + 3 unnamed guests', '正会員1名＋無記名3名'],
    ['이용 기간', 'Term', 'ご利用期間'],
    ['평생', 'Lifetime', '生涯'],
    ['가입일부터 제한 없음', 'No limit from the date of enrollment', 'ご入会日より期限なし'],
    ['이 회원권 하나로', 'With this single membership you can use', 'この会員権ひとつで、'],
    ['안내드리는 모든 리조트와 골프장', 'every resort and golf course we introduce', 'ご案内するすべてのリゾートとゴルフ場'],
    ['을 이용하실 수 있습니다.', '.', 'をご利用いただけます。'],
    ['자세한 운영 시설은 하단', 'For the facilities, see', '運営施設の詳細は下の'],
    ['주요 운영 지역', 'Destinations', '主な運営エリア'],
    ['을 참고해 주세요.', 'below.', 'をご覧ください。'],
    ['회원가입 계약서 전문 보기', 'View the full membership contract', '入会契約書の全文を見る'],
    ['제1조~제12조 · 열람 전용', 'Articles 1–12 · Korean original · view only', '第1条〜第12条・韓国語原文・閲覧専用'],
    ['가입 서류 작성 안내', 'Membership paperwork guide', '入会書類の記入案内'],
    ['서류마다 채우실 곳 · 작성 예시 · 은행 등록 · 보내실 곳', 'What to fill in on each form · examples · bank registration · where to send (Korean)', '書類ごとの記入箇所・記入例・銀行登録・送付先（韓国語）'],
    /* 장기숙박 */
    ['🏡 회원 전용 · 장기숙박', '🏡 Members only · long stay', '🏡 会員専用・長期滞在'],
    ['모집 마감', 'Enrollment closed', '募集終了'],
    ['장기숙박형 숙소 안내', 'Long-stay lodging', '長期滞在型宿泊施設のご案内'],
    ['장기숙박 계약 모집이 마감되었습니다', 'Enrollment for the long-stay contract has closed', '長期滞在契約の募集は終了いたしました'],
    ['많은 성원에 감사드립니다. 아래 내용은 계약하신 회원님을 위한 이용 안내입니다.', 'Thank you for your warm support. The information below is for members who have already signed a contract.', '多くのご支援に感謝申し上げます。以下はご契約済みの会員様向けのご利用案内です。'],
    ['쿠쥬 프라이빗 타운', 'Kuju Private Town', 'くじゅうプライベートタウン'],
    ['아소 야마나미 · 2025년 신축 별장형 롯지', 'Aso Yamanami · villa-style lodges newly built in 2025', '阿蘇やまなみ・2025年新築の別荘型ロッジ'],
    ['예탁보증금', 'Security deposit', '預託保証金'],
    ['5,000만원', '₩50,000,000', '5,000万ウォン'],
    ['반환형 · 계약 5년', 'Refundable · 5-year contract', '返還型・契約5年'],
    ['이용 권리', 'Usage right', 'ご利用権'],
    ['연 30일', '30 days a year', '年30日'],
    ['체류비·송영비 회원가 동일', 'Stay and transfer fees at member rates', '滞在費・送迎費は会員料金と同じ'],
    ['매년 혜택', 'Annual benefit', '毎年の特典'],
    ['쿠폰 15만엔', '¥150,000 coupon', 'クーポン15万円'],
    ['아소 야마나미 리조트 전용 금권', 'Vouchers valid only at Aso Yamanami Resort', '阿蘇やまなみリゾート専用の金券'],
    ['회원님을 위한 별도 장기숙박 이용권', 'A separate long-stay usage right for members', '会員様のための別途の長期滞在利用権'],
    ['기존 회원 예약과 별도로, 연초에 희망 일정을 받아 운영합니다.', 'Run separately from regular member reservations; preferred dates are collected at the start of each year.', '通常の会員予約とは別に、年初にご希望日程を伺って運営します。'],
    ['장기숙박 안내 · 이용 규정 보기', 'Long-stay guide and rules', '長期滞在のご案内・利用規定を見る'],
    ['시설 · 이용 방법 · 요금 · 열람 전용', 'Facilities · how to use · fees · view only', '施設・利用方法・料金・閲覧専用'],
    ['장기숙박 계약서 전문 보기', 'View the full long-stay contract', '長期滞在契約書の全文を見る'],
    ['제1조~제9조 · 첨부 1-1 · v1.5 원문 · 열람 전용', 'Articles 1–9 · Annex 1-1 · v1.5 Korean original · view only', '第1条〜第9条・添付1-1・v1.5韓国語原文・閲覧専用'],
    ['개인 · 법인 · 서류마다 채우실 곳 · 작성 예시', 'Individual · corporate · what to fill in · examples (Korean)', '個人・法人・書類ごとの記入箇所・記入例（韓国語）'],
    /* 운영 지역 */
    ['를 중심으로 회원 예약과 골프여행 상품을 운영하고 있습니다.', 'are at the heart of our member reservations and golf travel programs.', 'を中心に、会員予約とゴルフ旅行商品を運営しています。'],
    ['📋 2027 투어 안내', '📋 2027 tours', '📋 2027年ツアーのご案内'],
    ['운영 기간', 'Season', '運営期間'],
    ['1월 ~ 12월', 'January – December', '1月〜12月'],
    ['포함 사항', 'Included', '含まれるもの'],
    ['항공 · 숙박 · 라운딩 · 송영', 'Flights · lodging · rounds · transfers', '航空・宿泊・ラウンド・送迎'],
    ['조·중·석식 포함, 카트피 포함 · 제휴 골프장은 식사·카트 포함 범위가 다를 수 있습니다 — 리조트별 포함 내역은 예약 안내문 기준',
      'Breakfast, lunch and dinner, and cart fee included · at partner courses the meals and cart included may differ — see the booking guide for each resort',
      '朝・昼・夕食、カート代込み・提携ゴルフ場では食事・カートの範囲が異なる場合があります — リゾートごとの内容はご予約案内をご確認ください'],
    ['예약하기', 'Book', '予約する'],
    ['거실 · 주방', 'Living room · kitchen', 'リビング・キッチン'],
    ['사진 크게 보기', 'Photo viewer', '写真を拡大'],
    ['닫기', 'Close', '閉じる'],
    ['이전 사진', 'Previous photo', '前の写真'],
    ['다음 사진', 'Next photo', '次の写真'],
    ['단독주택형 외관', 'Detached-house exterior', '一戸建てタイプの外観'],
    ['침실', 'Bedroom', '寝室'],
    ['📅 운영 일정', '📅 Schedule', '📅 運営日程'],
    ['출발 공항', 'Departure', '出発空港'],
    ['이동 시간', 'Transfer', '移動時間'],
    ['· 인천 · 김해', ' · Incheon · Gimhae (Busan)', '・仁川・金海（釜山）'],
    ['· 인천', ' · Incheon', '・仁川'],
    ['· 인천 · 김해 · 청주', ' · Incheon · Gimhae (Busan) · Cheongju', '・仁川・金海（釜山）・清州'],
    ['· 인천 · 김해 · 대구', ' · Incheon · Gimhae (Busan) · Daegu', '・仁川・金海（釜山）・大邱'],
    ['구마모토', 'Kumamoto', '熊本'],
    ['나고야', 'Nagoya', '名古屋'],
    ['나가노', 'Nagano', '長野'],
    ['이바라키', 'Ibaraki', '茨城'],
    ['벳푸', 'Beppu', '別府'],
    ['미야자키', 'Miyazaki', '宮崎'],
    ['말레이시아', 'Malaysia', 'マレーシア'],
    ['기타 운영 상품', 'Other programs', 'その他の商品'],
    ['아소 야마나미 리조트', 'Aso Yamanami Resort', '阿蘇やまなみリゾート'],
    ['더 간지 호텔 & 리조트', 'The Guernsey Hotel & Resort', 'ザ・ガンジーホテル&リゾート'],
    ['시즈노야도 료칸', 'Shizunoyado Ryokan', '志津の宿（旅館）'],
    ['아소 트라이얼 리조트', 'Aso Trial Resort', '阿蘇トライアルリゾート'],
    ['구마모토 시내 호텔', 'Kumamoto city hotels', '熊本市内ホテル'],
    ['포틴힐즈 컨트리클럽', '14hill’s Country Club', 'フォーティーンヒルズカントリークラブ'],
    ['스가다이라 그린 컨트리클럽', 'Sugadaira Green Country Club', '菅平グリーンカントリークラブ'],
    ['시로사토 컨트리클럽', 'Shirosato Country Club', '城里カントリークラブ'],
    ['후쿠로다노타키 컨트리클럽', 'Fukuroda-no-taki Country Club', '袋田の滝カントリークラブ'],
    ['아키바 리조트', 'Akiba Resort', 'アキバリゾート'],
    ['무츠키 료칸', 'Mutsuki Ryokan', 'ムツキ旅館'],
    ['국제공항 컨트리클럽 · 레인보우 컨트리클럽', 'Kokusai Kuko (International Airport) CC · Rainbow CC', '宮崎国際空港カントリークラブ・レインボーカントリークラブ'],
    ['닐라이스프링스 골프 & 컨트리클럽', 'Nilai Springs Golf & Country Club', 'ニライスプリングス ゴルフ&カントリークラブ'],
    ['· 구마모토 공항 → 리조트', ' · Kumamoto Airport → resort', '・熊本空港 → リゾート'],
    ['· 구마모토 공항 → 아소 야마나미 리조트', ' · Kumamoto Airport → Aso Yamanami Resort', '・熊本空港 → 阿蘇やまなみリゾート'],
    ['→ 간지호텔', ' → The Guernsey Hotel', ' → ガンジーホテル'],
    ['→ 시즈노야도 료칸', ' → Shizunoyado Ryokan', ' → 志津の宿'],
    ['· 구마모토 공항 → 호텔', ' · Kumamoto Airport → hotel', '・熊本空港 → ホテル'],
    ['· 나고야 중부국제공항 → 골프장', ' · Chubu Centrair Airport (Nagoya) → course', '・中部国際空港 → ゴルフ場'],
    ['· 니가타 공항 → 숙소', ' · Niigata Airport → lodging', '・新潟空港 → 宿泊施設'],
    ['· 나리타 공항 → 골프장', ' · Narita Airport → course', '・成田空港 → ゴルフ場'],
    ['· 후쿠오카 공항 → 숙소', ' · Fukuoka Airport → lodging', '・福岡空港 → 宿泊施設'],
    ['· 미야자키 공항 → 국제공항CC', ' · Miyazaki Airport → Kokusai Kuko CC', '・宮崎空港 → 国際空港CC'],
    ['차로 약 30분', 'about 30 min by car', '車で約30分'],
    /* 라운딩 줄 — 홀 수를 <b> 로 굵게 하면서 조각이 갈렸다(2026-12-22) */
    ['아소 야마나미CC 27홀 코스 · 주중', 'Aso Yamanami CC, a 27-hole course · weekdays', '阿蘇やまなみCC 27ホールコース・平日'],
    ['서비스 라운딩 · 주말·공휴일', '· weekends and holidays', 'サービス・土日祝'],
    ['아소 트라이얼CC · 남아소 트라이얼CC (', 'Aso Trial CC · Minami-Aso Trial CC (', '阿蘇トライアルCC・南阿蘇トライアルCC ('],
    ['그랜드챔피언CC · 그린힐CC · 츄오(중앙)CC 외 동급 골프장 (', 'Grand Champion CC · Green Hill CC · Chuo CC or courses of the same grade (', 'グランドチャンピオンCC・グリーンヒルCC・中央CCほか同等クラスのゴルフ場 ('],
    ['포틴힐즈CC · 주중', '14hill’s CC · weekdays', 'フォーティーンヒルズCC・平日'],
    ['· 해발 1,600m 고원', '· highland at 1,600 m', '・標高1,600mの高原'],
    ['시로사토CC 주중·주말 모두', 'Shirosato CC · weekdays and weekends:', '城里CC 平日・週末とも'],
    ['후쿠로다노타키CC 주중·주말 모두', 'Fukuroda-no-taki CC · weekdays and weekends:', '袋田の滝CC 平日・週末とも'],
    ['(2027 시즌 재개)', '(resuming in the 2027 season)', '（2027シーズン再開）'],
    ['벳푸CC · 오기야마CC (', 'Beppu CC · Ogiyama CC (', '別府CC・扇山CC ('],
    ['① 국제공항CC 4회 / ② 국제공항CC 2회 · 레인보우CC 2회 ·', '① Kokusai Kuko CC ×4 / ② Kokusai Kuko CC ×2 · Rainbow CC ×2 ·', '① 国際空港CC 4回 / ② 国際空港CC 2回・レインボーCC 2回・'],
    ['서비스 라운딩 · 출·귀국일 라운딩 없음', '· no rounds on arrival and departure days', 'サービス・出発日と帰国日はラウンドなし'],
    ['스가다이라 그린CC', 'Sugadaira Green CC,', '菅平グリーンCC'],
    ['아소 야마나미CC 27홀 코스 · 주중 18홀 + 9홀 서비스 라운딩 · 주말·공휴일 18홀', 'Aso Yamanami CC, a 27-hole course · weekdays 18 holes + a complimentary 9 · weekends and holidays 18 holes', '阿蘇やまなみCC 27ホールコース・平日18ホール＋9ホールサービス・土日祝18ホール'],
    ['쿠쥬고겐CC · 아소 야마나미CC (2색 골프)', 'Kuju Kogen CC · Aso Yamanami CC (two courses)', 'くじゅう高原CC・阿蘇やまなみCC（2コース）'],
    ['본관 · 개인온천이 있는 별채 — 예약을 따로 받습니다', 'Main building · annex with private onsen — booked separately', '本館・専用温泉付きの離れ — ご予約は別々に承ります'],
    ['아소 트라이얼CC · 남아소 트라이얼CC (18홀)', 'Aso Trial CC · Minami-Aso Trial CC (18 holes)', '阿蘇トライアルCC・南阿蘇トライアルCC（18ホール）'],
    ['그랜드챔피언CC · 그린힐CC · 츄오(중앙)CC 외 동급 골프장 (18홀)', 'Grand Champion CC · Green Hill CC · Chuo CC or courses of the same grade (18 holes)', 'グランドチャンピオンCC・グリーンヒルCC・中央CCほか同等クラスのゴルフ場（18ホール）'],
    ['워싱턴호텔 · 아마넥호텔 등 동급 호텔 배정 · 2인 1실', 'Washington Hotel, Hotel Amanek or a hotel of the same grade · twin share', 'ワシントンホテル・ホテルアマネクなど同等クラスのホテル・2名1室'],
    ['아소 트라이얼 리조트(2026년 12월 17일부터 운영)와 구마모토 시내 호텔은 우선예약 기간에는 접수하지 않으며, 상시예약 기간(11월 30일 오전 10시)에 예약이 열립니다',
      'Aso Trial Resort (operating from December 17, 2026) and the Kumamoto city hotels are not offered during the priority booking period; booking opens with the open booking period (November 30, 10:00 a.m.)',
      '阿蘇トライアルリゾート（2026年12月17日より運営）と熊本市内ホテルは優先予約期間には受け付けず、常時予約期間（11月30日午前10時）からご予約いただけます'],
    ['🏡 독채 숙소', '🏡 Private lodges', '🏡 一棟貸しの宿泊施設'],
    ['아소 프레스티지(상시예약 기간 오픈) · 히노키 스테이 · 소보 테라스 · 돔스테이 · 쿠쥬 프라이빗 타운(장기숙박 이용권 회원님 전용) — 3박·4박 일정은 야마나미 호텔과 같고, 7박은 목→목',
      'Aso Prestige (opens in the open booking period) · Hinoki Stay · Sobo Terrace · Dome Stay · Kuju Private Town (long-stay contract members only) — 3- and 4-night patterns as for Yamanami Hotel; 7 nights Thu→Thu',
      '阿蘇プレステージ（常時予約期間よりオープン）・ヒノキステイ・ソボテラス・ドームステイ・くじゅうプライベートタウン（長期滞在利用権の会員様専用）— 3泊・4泊はやまなみホテルと同じ、7泊は木→木'],
    ['포틴힐즈CC · 주중 18홀 + 9홀 서비스 라운딩 · 주말·공휴일 18홀', '14hill’s CC · weekdays 18 holes + a complimentary 9 · weekends and holidays 18 holes', 'フォーティーンヒルズCC・平日18ホール＋9ホールサービス・土日祝18ホール'],
    ['스가다이라 그린CC 18홀 · 해발 1,600m 고원', 'Sugadaira Green CC, 18 holes · highland at 1,600 m', '菅平グリーンCC 18ホール・標高1,600mの高原'],
    ['스가다이라 고원 온천호텔 · 스가다이라 맨션 · 2인 1실 (2026년과 같은 숙소)', 'Sugadaira Kogen Onsen Hotel · Sugadaira Mansion · twin share (same lodging as 2026)', '菅平高原温泉ホテル・菅平マンション・2名1室（2026年と同じ宿泊施設）'],
    ['운영 기간(숙박일자 기준) 온천호텔 5월 11일 ~ 10월 27일 · 맨션 7월 22일 ~ 9월 2일 · 우선예약 기간부터 예약', 'Season (by stay dates): Onsen Hotel May 11 – Oct 27 · Mansion Jul 22 – Sep 2 · bookable from the priority booking period', '運営期間（宿泊日基準）温泉ホテル 5月11日〜10月27日・マンション 7月22日〜9月2日・優先予約期間よりご予約可'],
    ['시로사토CC 주중·주말 모두 18홀', 'Shirosato CC · 18 holes on weekdays and weekends', '城里CC 平日・週末とも18ホール'],
    ['🏡 숙소', '🏡 Lodging', '🏡 宿泊施設'],
    ['시로사토CC 호텔 · 골프장 안 숙소 ·', 'Shirosato CC Hotel · lodging on the course ·', '城里CCホテル・ゴルフ場内の宿泊施設・'],
    ['2인 1실', 'twin share', '2名1室'],
    ['후쿠로다노타키CC 주중·주말 모두 18홀 (2027 시즌 재개)', 'Fukuroda-no-taki CC · 18 holes on weekdays and weekends (resuming in the 2027 season)', '袋田の滝CC 平日・週末とも18ホール（2027年シーズン再開）'],
    ['후쿠로다노타키CC 호텔 · 골프장 안 숙소 ·', 'Fukuroda-no-taki CC Hotel · lodging on the course ·', '袋田の滝CCホテル・ゴルフ場内の宿泊施設・'],
    ['벳푸CC · 오기야마CC (18홀)', 'Beppu CC · Ogiyama CC (18 holes)', '別府CC・扇山CC（18ホール）'],
    ['· 항공 · 숙박 · 골프 포함', ' · flights, lodging and golf included', '・航空・宿泊・ゴルフ込み'],
    ['무츠키 료칸은 우선예약 기간에는 접수하지 않으며, 상시예약 기간(11월 30일 오전 10시)에 오픈합니다', 'Mutsuki Ryokan is not offered during the priority booking period; it opens with the open booking period (November 30, 10:00 a.m.)', 'ムツキ旅館は優先予約期間には受け付けず、常時予約期間（11月30日午前10時）からオープンします'],
    ['⛳ 라운딩', '⛳ Rounds', '⛳ ラウンド'],
    ['벳푸 컨트리클럽 · 오기야마 컨트리클럽 이용', 'Beppu Country Club · Ogiyama Country Club', '別府カントリークラブ・扇山カントリークラブ'],
    ['① 국제공항CC 4회 / ② 국제공항CC 2회 · 레인보우CC 2회 · 18홀 + 9홀 서비스 라운딩 · 출·귀국일 라운딩 없음', '① Kokusai Kuko CC ×4 / ② Kokusai Kuko CC ×2 · Rainbow CC ×2 · 18 holes + a complimentary 9 · no rounds on arrival and departure days', '① 国際空港CC 4回 / ② 国際空港CC 2回・レインボーCC 2回・18ホール＋9ホールサービス・出発日と帰国日はラウンドなし'],
    ['① 국제공항CC 호텔', '① Kokusai Kuko CC Hotel', '① 国際空港CCホテル'],
    ['5박', '5 nights', '5泊'],
    ['/ ② 국제공항CC 호텔', ' / ② Kokusai Kuko CC Hotel', ' / ② 国際空港CCホテル'],
    ['2박(일 · 월)', '2 nights (Sun · Mon)', '2泊（日・月）'],
    ['+ 미야자키 시내 호텔', ' + Miyazaki city hotel', ' ＋ 宮崎市内ホテル'],
    ['3박(화 · 수 · 목)', '3 nights (Tue · Wed · Thu)', '3泊（火・水・木）'],
    ['3월 28일 ~ 11월 28일 출발 · 일부 출발일(4/25 · 5/2 · 8/8 · 9/26 · 10/3 · 10/17)은 ①만 운영 · ① 중식 불포함 · ② 석식 불포함', 'Departures Mar 28 – Nov 28 · on some departure dates (4/25 · 5/2 · 8/8 · 9/26 · 10/3 · 10/17) only ① operates · ① lunch not included · ② dinner not included', '3月28日〜11月28日出発・一部の出発日（4/25・5/2・8/8・9/26・10/3・10/17）は①のみ運営・①昼食なし・②夕食なし'],
    ['요일 패턴 없이 전 일정 출국 가능', 'Departures on any day — no fixed weekday pattern', '曜日の指定なく全日程で出発可能'],
    ['닐라이스프링스 골프 & 컨트리클럽 18홀', 'Nilai Springs Golf & Country Club, 18 holes', 'ニライスプリングス ゴルフ&カントリークラブ 18ホール'],
    ['일부 상품은 시즌, 항공 일정, 회원 예약 상황에 따라 운영 여부가 달라질 수 있습니다.', 'Some programs may or may not operate depending on the season, flight schedules and member reservations.', '一部の商品は、シーズン・航空スケジュール・会員予約の状況により運営の有無が変わる場合があります。'],
    /* 요금 상자(/assets/prices-2027.js 가 그린 글) */
    ['1박 체재비', 'Stay fee / night', '1泊の滞在費'],
    ['왕복 송영비', 'Round-trip transfer', '往復送迎費'],
    ['투어 요금', 'Tour price', 'ツアー料金'],
    ['1인', 'per person', '1名様'],
    ['야마나미 호텔', 'Yamanami Hotel', 'やまなみホテル'],
    ['아소 프레스티지', 'Aso Prestige', '阿蘇プレステージ'],
    ['소보 테라스', 'Sobo Terrace', 'ソボテラス'],
    ['그 밖의 독채 숙소', 'Other private lodges', 'その他の一棟貸し'],
    ['본관', 'Main building', '本館'],
    ['별채(', 'Annex (', '離れ（'],
    ['개인온천', 'private onsen', '専用温泉'],
    ['주중(월 → 금)', 'Weekday (Mon → Fri)', '平日（月 → 金）'],
    ['주말(금 → 월)', 'Weekend (Fri → Mon)', '週末（金 → 月）'],
    ['체재비는 숙박 · 식사 · 라운딩이 포함된 1인 1박 금액입니다', 'The stay fee is per person per night and includes lodging, meals and rounds', '滞在費は宿泊・食事・ラウンド込みの1名様1泊あたりの金額です'],
    ['혜택', 'Perk', '特典'],
    ['아소 프레스티지 — 일본 쇼츄', 'Aso Prestige — Japanese shochu,', '阿蘇プレステージ — 焼酎'],
    ['시로(쌀) · 쿠로키리시마(고구마)', 'Shiro (rice) or Kuro Kirishima (sweet potato)', '白岳しろ（米）・黒霧島（芋）'],
    ['중', ':', 'のうち'],
    ['1병 서비스', 'one bottle complimentary', '1本サービス'],
    ['· 체재일 동안', ' · during your stay,', '・ご滞在中'],
    ['라운딩 전기카트 무료', 'free electric cart for rounds', 'ラウンド用電動カート無料'],
    ['※ 야마나미 호텔 — 싱글룸 요청 시', '※ Yamanami Hotel — single room on request:', '※ やまなみホテル — シングルルームご希望の場合'],
    ['1박 · 1인당 2,200엔', '¥2,200 per person per night', '1泊・1名様あたり2,200円'],
    ['추가', ' extra', '追加'],
    ['※ 아소 프레스티지 — 주류는 현지 사정에 따라 다른 종류로 제공될 수 있습니다', '※ Aso Prestige — a different liquor may be provided depending on local circumstances', '※ 阿蘇プレステージ — 酒類は現地の事情により別の種類でのご提供となる場合があります'],
    ['※ 아소 프레스티지 —', '※ Aso Prestige — booked', '※ 阿蘇プレステージ —'],
    ['※ 아소 프레스티지 — 정원(8인) 기준 별장', '※ Aso Prestige — villa, booked for its full capacity (8 guests)', '※ 阿蘇プレステージ — 定員（8名）基準の別荘'],
    ['※ 소보 테라스 — 정원(4인) 기준 별장', '※ Sobo Terrace — villa, booked for its full capacity (4 guests)', '※ ソボテラス — 定員（4名）基準の別荘'],
    ['9홀 서비스 라운딩은 골프장 사정에 따라 제공되지 않는 날이 있습니다', 'The complimentary 9 holes may not be available on some days, depending on the course', '9ホールサービスラウンドは、ゴルフ場の都合によりご提供できない日があります'],
    ['정원(8인) 기준', 'for the full capacity (8 guests)', '定員（8名）基準'],
    ['으로 예약 · 부득이하게 인원이 줄면 객실이 남아 있는', '. If your party unavoidably becomes smaller, we will', 'でのご予約・やむを得ず人数が減った場合は、空室のある'],
    ['다른 숙소로 옮겨', 'move you to another lodging', '別の宿泊施設へお移り'],
    ['드립니다(숙소 · 요금은 담당자 안내) · 옮길 객실이 없으면 그대로 이용하시며 빈자리', ' with rooms available (your coordinator will advise on the lodging and rate). If none is available you stay as booked, with an empty-place charge of', 'いただきます（宿泊施設・料金は担当者よりご案内）・移れる客室がない場合はそのままご利用いただき、空席'],
    ['1인당 1박 5,500엔', '¥5,500 per person per night', '1名様あたり1泊5,500円'],
    ['※ 히노키 스테이 · 돔스테이 · 쿠쥬 프라이빗 타운 — 싱글룸이 없어', '※ Hinoki Stay · Dome Stay · Kuju Private Town — no single rooms;', '※ ヒノキステイ・ドームステイ・くじゅうプライベートタウン — シングルルームがないため'],
    ['2인 1동 기준', 'one lodge for two guests', '2名1棟基準'],
    ['· 부득이하게 1인이 단독 사용하면', ' · if one guest must stay alone,', '・やむを得ず1名様でご利用の場合'],
    ['1박 4,400엔', '¥4,400 per night', '1泊4,400円'],
    ['※ 소보 테라스 —', '※ Sobo Terrace — booked', '※ ソボテラス —'],
    ['정원(4인) 기준', 'for the full capacity (4 guests)', '定員（4名）基準'],
    ['1인당 1박 4,400엔', '¥4,400 per person per night', '1名様あたり1泊4,400円'],
    ['※ 싱글룸이 없어', '※ No single rooms;', '※ シングルルームがないため'],
    ['2인 1실 기준', 'one room for two guests', '2名1室基準'],
    ['※ 본관과 별채는', '※ The main building and the annex are', '※ 本館と離れは'],
    ['예약을 따로', 'booked separately', 'ご予約を別々に'],
    ['받습니다', '.', '承ります'],
    ['왕복 항공 · 송영 · 숙박(2인 1실) · 골프 · 조식 · 중식 · 석식이 포함된 1인 금액입니다. 「부터」 금액이며,', 'Per-person price including round-trip flights, transfers, lodging (twin share), golf, breakfast, lunch and dinner. This is a “from” price;', '往復航空・送迎・宿泊（2名1室）・ゴルフ・朝食・昼食・夕食込みの1名様あたりの金額です。「〜から」の金額で、'],
    ['왕복 항공 · 송영 · 숙박(2인 1실) · 골프 · 조식 · 중식이 포함된 1인 금액입니다. 「부터」 금액이며,', 'Per-person price including round-trip flights, transfers, lodging (twin share), golf, breakfast and lunch. This is a “from” price;', '往復航空・送迎・宿泊（2名1室）・ゴルフ・朝食・昼食込みの1名様あたりの金額です。「〜から」の金額で、'],
    ['왕복 항공 · 송영 · 숙박(2인 1실) · 골프 · 조식 · 중식 · 석식이 포함된 1인 금액입니다.', 'Per-person price including round-trip flights, transfers, lodging (twin share), golf, breakfast, lunch and dinner.', '往復航空・送迎・宿泊（2名1室）・ゴルフ・朝食・昼食・夕食込みの1名様あたりの金額です。'],
    ['항공료가 확정되는 시점에 최종 금액이 확정', 'the final price is fixed once the airfare is confirmed', '航空運賃が確定した時点で最終金額が確定'],
    ['됩니다.', '.', 'します。'],
    ['석식은 투어 요금에 포함되지 않아', 'dinner is not included in the tour price', '夕食はツアー料金に含まれないため'],
    [', 시내에서 자유롭게 식사하실 수 있습니다', ', so you are free to dine in the city', '、市内でご自由にお召し上がりいただけます'],
    [', 벳푸 시내에서 자유롭게 식사하실 수 있습니다', ', so you are free to dine in Beppu', '、別府市内でご自由にお召し上がりいただけます'],
    ['※ 2027년 3월 출발부터의 금액입니다 · 2027년 2월 출발까지는 3박 1,350,000원부터 · 4박 1,430,000원부터', '※ Prices for departures from March 2027 · for departures through February 2027: 3 nights from ₩1,350,000 · 4 nights from ₩1,430,000', '※ 2027年3月ご出発分からの料金です · 2027年2月ご出発分までは3泊1,350,000ウォンから · 4泊1,430,000ウォンから'],
    ['※ 체재일', '※ On stay days,', '※ ご滞在日の'],
    ['4명 1팀 단위 예약은', 'Bookings in teams of four:', '4名1組でのご予約は'],
    ['추가 요금 없음', 'no extra charge', '追加料金なし'],
    ['2명', '2 guests', '2名様'],
    ['— 다른 2인 팀과 한 조로 라운딩하는', ' — as a rule you play', ' — 他の2名様の組と一緒にラウンドする'],
    ['조인 플레이가 원칙', 'joined with another pair', 'ジョイントプレーが原則'],
    ['· 카트는 2팀 4명 혼합 카트가 원칙이며 2인 단독 카트를 원하시면', ' · carts are shared by two pairs (four players); a private cart for two costs', '・カートは2組4名の混合が原則で、2名様専用カートをご希望の場合は'],
    ['1인당 1일 2,200엔', '¥2,200 per person per day', '1名様あたり1日2,200円'],
    ['(부가세 포함) 추가(운영 상황에 따라 단독 카트 배정이 어려울 수 있습니다)', ' extra (tax included; may not be available depending on operations)', '（税込）追加（運営状況により専用カートをご用意できない場合があります）'],
    ['3명', '3 guests', '3名様'],
    ['— 카트 3명 탑승 시 2027년부터 부족한 1명분 카트 요금', ' — from 2027, with three in a cart, the cart fee for the missing player,', ' — カートに3名様でご乗車の場合、2027年より不足1名分のカート料金'],
    ['1일 1,320엔', '¥1,320 per day', '1日1,320円'],
    ['(부가세 포함) 추가', ' (tax included) extra', '（税込）追加'],
    ['패밀리룸(4인실)', 'Family room (4 beds)', 'ファミリールーム（4名室）'],
    ['2명은 패밀리룸(4인실)을 예약하실 수 없습니다.', 'Two guests cannot book a family room.', '2名様ではファミリールーム（4名室）をご予約いただけません。'],
    ['트윈룸으로 예약하여 주시기 바랍니다 · 3명이 이용하시면 부족한 1명분 객실 요금', ' Please book a twin room · for three guests, the room charge for the missing guest,', 'ツインルームでご予約ください・3名様でご利用の場合、不足1名分の客室料金'],
    ['1박 2,200엔', '¥2,200 per night', '1泊2,200円'],
    ['· 부득이하게 단독 사용 시', ' · single occupancy when unavoidable:', '・やむを得ず1名様でご利用の場合'],
    ['1박당 2,200엔', '¥2,200 per night', '1泊あたり2,200円'],
    ['9홀 추가', 'An extra 9 holes', '9ホール追加'],
    ['2인 플레이(2백 차지)', 'two-player rounds (2-bag charge)', '2名様プレー（2バッグチャージ）'],
    ['시 현지에서 추가 요금이 발생합니다', ' incur additional charges payable locally', 'の場合、現地で追加料金が発生します'],
    ['투숙객 전용', 'For staying guests:', 'ご宿泊者専用'],
    ['온천탕 무료', 'free onsen bath', '温泉大浴場無料'],
    ['이용', '', 'でご利用'],
    ['※ 단독 사용 시', '※ Single occupancy:', '※ 1名様でご利用の場合'],
    ['1박당 25,000원', '₩25,000 per night', '1泊あたり25,000ウォン'],
    ['※ 2인 플레이 시 주말·일본 공휴일에 한해', '※ For two-player rounds, on weekends and Japanese holidays only, a', '※ 2名様プレーの場合、土日・日本の祝日に限り'],
    ['2백 차지', '2-bag charge', '2バッグチャージ'],
    ['(국제공항CC 1인 20,000원 · 레인보우CC 1인 10,000원)', ' applies (Kokusai Kuko CC ₩20,000 per person · Rainbow CC ₩10,000 per person)', '（国際空港CC 1名様20,000ウォン・レインボーCC 1名様10,000ウォン）'],
    /* 영상 */
    ['🎬 아소 야마나미 리조트 영상 · 4K', '🎬 Aso Yamanami Resort video · 4K', '🎬 阿蘇やまなみリゾートの動画・4K'],
    ['▶ 영상 보기', '▶ Play video', '▶ 動画を見る'],
    ['🎬 리조트 안 독채 숙소 · 시즈노야도 료칸 영상', '🎬 Private lodges in the resort · Shizunoyado Ryokan video', '🎬 リゾート内の一棟貸し・志津の宿の動画'],
    ['🎬 쿠쥬고겐CC 영상', '🎬 Kuju Kogen CC video', '🎬 くじゅう高原CCの動画'],
    ['🎬 포틴힐즈CC 영상', '🎬 14hill’s CC video', '🎬 フォーティーンヒルズCCの動画'],
    /* 예약 진행 순서 */
    ['예약 진행 순서', 'How booking works', 'ご予約の流れ'],
    ['예약 · 예약금 입금', 'Booking and deposit', 'ご予約・予約金のお振込'],
    ['희망 일정과 인원으로 예약하신 뒤,', 'After booking your preferred dates and party size, pay the deposit (₩300,000 per person)', 'ご希望の日程と人数でご予約のうえ、'],
    ['예약일 기준 7일 이내', 'within 7 days of the booking date', 'ご予約日から7日以内'],
    ['예약금(1인 30만 원)을 입금하시면 예약이 확정됩니다.', ' to confirm the reservation.', 'に予約金（1名様30万ウォン）をお振込いただくとご予約が確定します。'],
    ['확정 참가자 명단', 'Final participant list', '確定参加者名簿'],
    ['출발 3개월 전까지', 'By 3 months before departure', 'ご出発の3か月前まで'],
    ['확정 참가자 명단을 받습니다. 기한까지 명단이 들어오지 않으면 예약 대기로 전환되어 후순위로 배정됩니다.', ' we receive the final participant list. If it is not received by the deadline, the booking moves to the waiting list and is allocated at lower priority.', 'に確定参加者名簿をお預かりします。期限までに名簿が届かない場合は予約待ちに切り替わり、後順位での割り当てとなります。'],
    ['확정서 발송', 'Confirmation issued', '確定書の送付'],
    ['환율이 확정되는', 'Once the exchange rate is fixed,', '為替レートが確定する'],
    ['출발 2개월 전부터', 'from 2 months before departure', 'ご出発の2か月前から'],
    ['확정 요금이 기재된 확정서를 보내 드립니다.', ', we send the confirmation stating the final price.', '、確定料金を記載した確定書をお送りします。'],
    ['잔금 입금', 'Balance payment', '残金のお振込'],
    ['확정서 금액으로', 'Pay the balance stated on the confirmation', '確定書の金額で'],
    ['출발 1개월 전까지', 'by 1 month before departure', 'ご出発の1か月前まで'],
    ['잔금을 완납해 주시면 준비가 마무리됩니다.', ' and preparations are complete.', 'に残金をお支払いいただくと、ご準備が完了します。'],
    /* 상담 · 주소 · 푸터 */
    ['상담 및 문의', 'Contact us', 'ご相談・お問い合わせ'],
    ['02-365-9800 · 평일 09:00~18:00', '+82-2-365-9800 · weekdays 09:00–18:00 (KST)', '+82-2-365-9800・平日 09:00〜18:00（韓国時間）'],
    ['실시간 문의', 'Live chat', 'リアルタイムお問い合わせ'],
    ['주소록에 저장', 'Save to contacts', '連絡先に保存'],
    ['메리트투어 연락처 저장', 'Save MERITTOUR’s contact card', 'メリットツアーの連絡先を保存'],
    ['오시는 길', 'Location', 'アクセス'],
    ['서울특별시 마포구 월드컵북로 15', '15 World Cup buk-ro, Mapo-gu, Seoul', 'ソウル特別市 麻浦区 ワールドカップ北路 15'],
    ['엠지엘빌딩 6층 601호', 'MGL Building, 6F, Suite 601', 'MGLビル 6階 601号'],
    ['지도에서 보기', 'View on map', '地図で見る'],
    ['대표번호', 'Phone', '代表番号'],
    ['홈페이지', 'Website', 'ウェブサイト'],
    ['주소', 'Address', '住所'],
    ['서울특별시 마포구 월드컵북로 15 엠지엘빌딩 6층 601호', 'MGL Building 6F #601, 15 World Cup buk-ro, Mapo-gu, Seoul, Korea', 'ソウル特別市 麻浦区 ワールドカップ北路 15 MGLビル 6階 601号'],
    /* 장기숙박 안내 창 */
    ['쿠쥬 프라이빗 타운 · 시설 · 이용 규정', 'Kuju Private Town · facilities · rules', 'くじゅうプライベートタウン・施設・利用規定'],
    ['시설 안내', 'Facilities', '施設のご案内'],
    ['위치:', 'Location:', '所在地：'],
    ['아소 야마나미CC 쿠쥬 코스 옆', 'beside the Kuju course of Aso Yamanami CC', '阿蘇やまなみCC くじゅうコースの隣'],
    ['(외부 도로로 이동)', ' (reached by public road)', '（外部道路で移動）'],
    ['16평형', 'About 53 m²', '約53㎡'],
    ['2025년 신축 별장형 롯지', 'villa-style lodge newly built in 2025', '2025年新築の別荘型ロッジ'],
    ['(단독주택)', ' (detached house)', '（一戸建て）'],
    ['침실 1(세미더블 2), 욕실·화장실, 주방 설비, 세탁기(건조 기능), TV·냉장고 구비', 'One bedroom (two semi-double beds), bathroom and toilet, kitchen, washer-dryer, TV and refrigerator', '寝室1（セミダブル2台）、浴室・トイレ、キッチン設備、洗濯機（乾燥機能付き）、テレビ・冷蔵庫完備'],
    ['예약 인원 4인 —', 'Party of four —', 'ご予約人数4名 —'],
    ['4인 이용 시 단독주택 2동', 'two houses are provided for four guests', '4名様ご利用の場合は一戸建て2棟'],
    ['을 제공해 드립니다.', '.', 'をご用意します。'],
    ['이용 방법', 'How to use', 'ご利用方法'],
    ['계약 기간 동안', 'During the contract term you may stay', '契約期間中、'],
    ['숙박하실 수 있습니다.', '.', 'ご宿泊いただけます。'],
    ['연속 30일 또는 10~20일로 나눠 이용 가능 — 항공·송영 일정을 고려해 협의 후 확정합니다.', '30 consecutive days, or split into stays of 10–20 days — fixed by agreement, taking flights and transfers into account.', '連続30日、または10〜20日に分けてご利用可能 — 航空・送迎の日程を考慮し、協議のうえ確定します。'],
    ['운영 시즌:', 'Season:', '運営シーズン：'],
    ['매년 3월 10일경 ~ 12월 10일경', 'around March 10 – around December 10 each year', '毎年3月10日頃〜12月10日頃'],
    ['예약은 연초에 희망 일정(3희망까지)을 받아 진행하며, 시즌 중 숙소가 비어 있는 경우 별도 예약도 가능합니다.', 'Bookings are arranged from the preferred dates (up to three choices) collected at the start of the year; additional bookings are possible when a lodge is vacant during the season.', 'ご予約は年初にご希望日程（第3希望まで）を伺って進めます。シーズン中に空きがある場合は別途のご予約も可能です。'],
    ['계약 기간은', 'The contract term is', '契約期間は'],
    ['예탁보증금 입금일부터 5년', '5 years from the date the deposit is paid', '預託保証金のご入金日から5年'],
    ['이며, 만료 후 연장은 1년 단위로 협의합니다.', '; extensions after expiry are agreed one year at a time.', 'で、満了後の延長は1年単位で協議します。'],
    ['예약 취소는 기존 회원의 취소 조건과 일반 여행 약관을 따릅니다.', 'Cancellations follow the cancellation terms for existing members and the standard travel terms.', 'ご予約の取消は、既存会員の取消条件および一般旅行約款に従います。'],
    ['요금 · 혜택', 'Fees and benefits', '料金・特典'],
    ['— 반환형. 계약 만료일부터 60일 내 반환하며, 중도 해지 시에는 해지를 합의한 날부터 6개월 내에 해지 수수료·손상 비용을 공제하고 반환합니다.', ' — refundable. Returned within 60 days of the contract expiry date; on early termination, returned within 6 months of the date termination is agreed, less the termination fee and any damage costs.', ' — 返還型。契約満了日から60日以内に返還し、中途解約の場合は解約に合意した日から6か月以内に、解約手数料・損傷費用を差し引いて返還します。'],
    ['예탁보증금에 이자는 붙지 않는 대신, 계약 기간 중 매년 쿠폰 15만엔을 드립니다.', 'The deposit bears no interest; instead, a ¥150,000 coupon is provided every year during the contract term.', '預託保証金に利息は付きませんが、その代わり契約期間中、毎年15万円分のクーポンを差し上げます。'],
    ['체류비·송영비는', 'Stay and transfer fees are charged', '滞在費・送迎費は'],
    ['아소 야마나미 회원가와 동일 조건', 'on the same terms as Aso Yamanami member rates', '阿蘇やまなみの会員料金と同じ条件'],
    ['으로 적용됩니다.', '.', 'で適用されます。'],
    ['계약 기간 중', 'During the contract term,', '契約期間中、'],
    ['매년 쿠폰 15만엔', 'a ¥150,000 coupon every year', '毎年クーポン15万円'],
    ['(아소 야마나미 리조트 전용 금권)을 지급해 드립니다.', ' (vouchers valid only at Aso Yamanami Resort) is provided.', '（阿蘇やまなみリゾート専用の金券）を差し上げます。'],
    ['이용자 특전', 'Guest benefits', 'ご利用者特典'],
    ['주 1회', 'Once a week:', '週1回'],
    ['아소 슈퍼마켓 왕복 셔틀 차량 무료', 'free round-trip shuttle to a supermarket in Aso', '阿蘇のスーパーマーケットへの往復シャトル無料'],
    ['(지정 일시에 한함)', ' (designated days and times only)', '（指定日時のみ）'],
    ['가입 대상', 'Eligibility', 'ご加入対象'],
    ['회원님', 'Members', '会員様'],
    ['이 가입하실 수 있는 별도 이용권입니다.', ' may subscribe to this separate usage right.', 'にご加入いただける別途の利用権です。'],
    ['개인 · 법인 모두 가입하실 수 있습니다(법인은 법인용 계약서·서류). 서류마다 채우실 곳은', 'Both individuals and corporations may subscribe (corporations use the corporate contract and forms). What to fill in on each form is explained in the', '個人・法人ともにご加入いただけます（法人は法人用の契約書・書類）。書類ごとの記入箇所は'],
    ['에 있습니다.', '.', 'にあります。'],
    ['📞 가입 · 일정 문의', '📞 Enrollment and schedule inquiries', '📞 ご加入・日程のお問い合わせ'],
    ['자세한 이용 규정과 가입 서류는 상담 시 안내해 드립니다.', 'Detailed rules and enrollment forms are provided during consultation.', '詳しい利用規定とご加入書類は、ご相談の際にご案内します。'],
    /* 계약서 창 머리 */
    ['EWRC Ⅱ 회원가입계약서 전문', 'EWRC Ⅱ Membership Contract — full text', 'EWRC Ⅱ 入会契約書 全文'],
    ['v1.5 원문 · 열람 전용', 'v1.5 Korean original · view only', 'v1.5 韓国語原文・閲覧専用'],
    ['장기 숙박형 숙소 이용 계약서 전문', 'Long-stay Lodging Contract — full text', '長期滞在型宿泊施設 利用契約書 全文'],
    ['v1.5 원문 · 첨부 1-1 포함 · 열람 전용', 'v1.5 Korean original · Annex 1-1 included · view only', 'v1.5 韓国語原文・添付1-1を含む・閲覧専用'],
    /* 확인 창 · 속성 */
    ['이동', 'Go', '移動'],
    ['취소', 'Cancel', 'キャンセル'],
    ['확인', 'OK', 'OK'],
    ['전화 상담 연결', 'Call MERITTOUR', 'お電話でのご相談'],
    ['메리트투어 대표번호 02-365-9800으로 전화하시겠습니까?', 'Call MERITTOUR at +82-2-365-9800?', 'メリットツアー代表番号 +82-2-365-9800 に電話をかけますか？'],
    ['메리트투어 카카오톡 상담 채널로 이동하시겠습니까?', 'Open MERITTOUR’s KakaoTalk channel?', 'メリットツアーのカカオトーク相談チャンネルを開きますか？'],
    ['홈페이지 이동', 'Open website', 'ウェブサイトへ移動'],
    ['메리트투어 공식 홈페이지(www.merittour.co.kr)로 이동하시겠습니까?', 'Open MERITTOUR’s official website (www.merittour.co.kr)?', 'メリットツアー公式サイト（www.merittour.co.kr）へ移動しますか？'],
    ['지도 보기', 'View map', '地図を見る'],
    ['카카오맵에서 메리트투어 위치를 확인하시겠습니까?', 'Open MERITTOUR’s location in KakaoMap?', 'カカオマップでメリットツアーの場所を確認しますか？'],
    ['섹션 바로가기', 'Sections', 'セクションへ移動'],
    ['상단으로 이동', 'Back to top', 'ページ上部へ'],
    ['아래로 스크롤', 'Scroll down', '下へスクロール']
  ];

  var DAY = { en: { '월': 'Mon', '화': 'Tue', '수': 'Wed', '목': 'Thu', '금': 'Fri', '토': 'Sat', '일': 'Sun' },
              ja: { '월': '月', '화': '火', '수': '水', '목': '木', '금': '金', '토': '土', '일': '日' } };
  /* 사전에 없는 조각 — 박수 · 시간 · 금액처럼 숫자가 바뀌는 글은 규칙으로 */
  var RULES = [
    [/^(\d+)박 (\d+)일 \((.)→(.)\)$/, function (m, L) { return L === 'en' ? m[1] + ' nights / ' + m[2] + ' days (' + DAY.en[m[3]] + '→' + DAY.en[m[4]] + ')' : m[1] + '泊' + m[2] + '日（' + DAY.ja[m[3]] + '→' + DAY.ja[m[4]] + '）'; }],
    [/^(\d+)박 (\d+)일$/, function (m, L) { return L === 'en' ? m[1] + ' nights / ' + m[2] + ' days' : m[1] + '泊' + m[2] + '日'; }],
    [/^약 (\d+)시간 (\d+)분 ~ (\d+)시간$/, function (m, L) { return L === 'en' ? 'about ' + m[1] + ' hr ' + m[2] + ' min – ' + m[3] + ' hr' : '約' + m[1] + '時間' + m[2] + '分〜' + m[3] + '時間'; }],
    [/^약 (\d+)시간 (\d+)분$/, function (m, L) { return L === 'en' ? 'about ' + m[1] + ' hr ' + m[2] + ' min' : '約' + m[1] + '時間' + m[2] + '分'; }],
    [/^약 (\d+)시간$/, function (m, L) { return L === 'en' ? 'about ' + m[1] + ' hr' : '約' + m[1] + '時間'; }],
    [/^약 (\d+)분$/, function (m, L) { return L === 'en' ? 'about ' + m[1] + ' min' : '約' + m[1] + '分'; }],
    [/^18홀 \+ 9홀$/, function (m, L) { return L === 'en' ? '18 holes + a complimentary 9' : '18ホール＋9ホール'; }],
    [/^(\d+)홀$/, function (m, L) { return L === 'en' ? m[1] + ' holes' : m[1] + 'ホール'; }],
    [/^([\d,]+)엔$/, function (m, L) { return L === 'en' ? '¥' + m[1] : m[1] + '円'; }],
    [/^([\d,]+)원부터$/, function (m, L) { return L === 'en' ? 'from ₩' + m[1] : m[1] + 'ウォンから'; }],
    [/^([\d,]+)원$/, function (m, L) { return L === 'en' ? '₩' + m[1] : m[1] + 'ウォン'; }],
    [/^(.+) 예약하기 \(예약 홈페이지\)$/, function (m, L) { var n = tr(m[1], L) || m[1]; return L === 'en' ? 'Book ' + n + ' (booking website)' : n + 'を予約する（予約サイト）'; }],
    [/^(.+) 재생$/, function (m, L) { var n = tr('🎬 ' + m[1], L); n = n ? n.replace(/^🎬 /, '') : m[1]; return L === 'en' ? 'Play: ' + n : n + 'を再生'; }]
  ];

  var MAP = {};
  T.forEach(function (r) { MAP[r[0]] = { en: r[1], ja: r[2] }; });
  function tr(key, L) {
    var e = MAP[key];
    if (e) return e[L];
    for (var i = 0; i < RULES.length; i++) { var m = RULES[i][0].exec(key); if (m) return RULES[i][1](m, L); }
    return null;
  }

  var HANGUL = /[가-힣]/;
  var ATTRS = ['aria-label', 'data-confirm-title', 'data-confirm-msg'];
  var NOTE = { en: 'This contract is provided in its Korean original (v1.5) only. Please contact us if you need assistance.', ja: 'この契約書は韓国語原文（v1.5）のみのご提供です。ご不明な点はお問い合わせください。' };
  var TITLE = { ko: document.title, en: 'MERITTOUR | Membership', ja: 'メリットツアー | 会員権のご案内' };
  var HTMLLANG = { ko: 'ko', en: 'en', ja: 'ja' };

  function skip(node) {
    var p = node.parentElement;
    if (!p) return true;
    if (p.closest('script,style,.lang-sw,.i18n-note')) return true;
    if (p.closest('#modal-contract .modal-body, #modal-longstay-contract .modal-body')) return true;
    return false;
  }
  function apply(L) {
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (node) {
      if (skip(node)) return;
      if (node.__ko === undefined) { if (!HANGUL.test(node.nodeValue)) return; node.__ko = node.nodeValue; }
      var ko = node.__ko;
      if (L === 'ko') { node.nodeValue = ko; return; }
      var key = ko.replace(/\s+/g, ' ').trim();
      var t = tr(key, L);
      if (t == null) { node.nodeValue = ko; return; }
      node.nodeValue = (/^\s/.test(ko) ? ' ' : '') + t + (/\s$/.test(ko) ? ' ' : '');
    });
    ATTRS.forEach(function (a) {
      Array.prototype.forEach.call(document.querySelectorAll('[' + a + ']'), function (el) {
        var keep = 'data-ko-' + a, ko = el.getAttribute(keep);
        if (ko == null) { ko = el.getAttribute(a); if (!HANGUL.test(ko)) return; el.setAttribute(keep, ko); }
        var t = L === 'ko' ? ko : tr(ko.replace(/\s+/g, ' ').trim(), L);
        el.setAttribute(a, t == null ? ko : t);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#modal-contract .modal-body, #modal-longstay-contract .modal-body'), function (body) {
      var note = body.querySelector(':scope > .i18n-note');
      if (L === 'ko') { if (note) note.remove(); return; }
      if (!note) { note = document.createElement('div'); note.className = 'i18n-note'; body.insertBefore(note, body.firstChild); }
      note.textContent = NOTE[L];
    });
    document.documentElement.lang = HTMLLANG[L];
    document.documentElement.setAttribute('data-lang', L);
    document.title = TITLE[L];
    Array.prototype.forEach.call(document.querySelectorAll('.lang-sw button'), function (b) {
      var on = b.getAttribute('data-lang') === L;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* 버튼 — 히어로 오른쪽 위 */
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var sw = document.createElement('div');
  sw.className = 'lang-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Language');
  [['ko', '한국어'], ['en', 'English'], ['ja', '日本語']].forEach(function (x) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('data-lang', x[0]); b.setAttribute('lang', x[0]); b.textContent = x[1];
    b.addEventListener('click', function () { set(x[0], true); });
    sw.appendChild(b);
  });
  hero.appendChild(sw);

  var cur = 'ko';
  function set(L, save) {
    if (!HTMLLANG[L]) L = 'ko';
    cur = L; apply(L);
    if (save) { try { localStorage.setItem('mtLang', L); } catch (e) {} }
  }
  /* 확인 창은 누를 때 글을 새로 넣는다 — 열린 뒤 한 번 더 바꾼다 */
  document.addEventListener('click', function () { if (cur !== 'ko') setTimeout(function () { apply(cur); }, 0); });

  var q = /[?&]lang=(ko|en|ja)\b/.exec(location.search), start = 'ko';
  if (q) start = q[1];
  else { try { start = localStorage.getItem('mtLang') || 'ko'; } catch (e) {} }
  set(start, !!q);
  window.MT_LANG = { set: function (L) { set(L, true); }, get: function () { return cur; }, missing: function (L) {
    /* 검사용 — 지금 화면에 한국어로 남은 조각 */
    var out = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = tw.nextNode())) { if (skip(n)) continue; var p = n.parentElement; if (HANGUL.test(n.nodeValue)) out.push(n.nodeValue.replace(/\s+/g, ' ').trim()); }
    return out;
  } };
})();
