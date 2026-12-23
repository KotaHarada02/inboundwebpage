export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for inbound traveler FAQs rendered visibly in FaqSection
 * and embedded as FAQPage structured data in FaqJsonLd.
 */
export const VISITOR_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'How do I get to Mitsukabose from Osaka Itami Airport (ITM) or Umeda?',
    answer:
      'From Osaka Itami Airport (ITM), take the Osaka Monorail 1 stop (about 3 minutes) to Hotarugaike Station. Walk 1 minute from the East Exit to the 2nd floor of the Airport Center Building. From Osaka-Umeda Station, take the Hankyu Takarazuka Line Express about 15 minutes to Hotarugaike Station.',
  },
  {
    question: 'Do you offer vegan, vegetarian, or gluten-free options?',
    answer:
      'Yes. Our dinner Vegan Tantanmen uses a 100% plant-based broth of shiitake mushrooms, kombu, soy milk, and Akishika sake kasu. Vegetable Miso Ramen (lunch and dinner) is also vegan-friendly and available with gluten-free noodles upon request. We also pour gluten-free rice-koji craft beers from Orizé Brewing.',
  },
  {
    question: 'Do I need a reservation before visiting?',
    answer:
      'No reservation is needed. Mitsukabose operates on a walk-in basis during all service hours, making it easy to stop by before or after a flight at Itami Airport.',
  },
  {
    question: 'What are your opening hours and closed days?',
    answer:
      'We are open Wednesday through Saturday from 11:30 to 24:00 (last order 23:30) and Sunday (and holidays) from 11:30 to 22:00 (last order 21:30). We are closed every Monday and Tuesday.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept cash (JPY), major credit cards, Japanese transit IC cards (such as ICOCA, Suica, and PASMO), and QR code payments.',
  },
  {
    question: 'Is there an English menu, and are children welcome?',
    answer:
      'Yes. Full English menus with detailed ingredient and allergen labels are available both online and in the restaurant. Families are welcome, and we offer mild Kids Ramen bowls for children.',
  },
];

/** FAQ for the /vegan-ramen-osaka guide page (visible list + FAQPage JSON-LD). */
export const VEGAN_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'Is the Vegan Tantanmen completely plant-based?',
    answer:
      'Yes. The broth is made without any animal products or fish: shiitake mushrooms and kombu seaweed form the base, finished with soy milk, Akishika sake kasu (sake lees), and Kāchan Miso from Toyono Town. The "meat miso" topping is made from pea protein, and the bowl is served with rice noodles. It contains soy and peanuts.',
  },
  {
    question: 'Can I eat vegan ramen at Mitsukabose for lunch?',
    answer:
      'Yes. Vegetable Miso Ramen is served at both lunch (11:30–14:30) and dinner (17:30–22:00). The Vegan Tantanmen is a dinner-only dish (17:30–22:00).',
  },
  {
    question: 'Do you have gluten-free ramen?',
    answer:
      'Vegetable Miso Ramen can be ordered with gluten-free noodles instead of the standard whole wheat noodles. We also pour gluten-free craft beers from Orizé Brewing, brewed with rice koji instead of barley malt.',
  },
  {
    question: 'I have a severe allergy. Is that okay?',
    answer:
      'Our kitchen also prepares pork, chicken, seafood, egg, dairy, and wheat, so we cannot rule out cross-contact. Please tell our staff about any allergies before ordering so we can advise you.',
  },
];

/** FAQ for the /ramen-near-itami-airport guide page (visible list + FAQPage JSON-LD). */
export const AIRPORT_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'How far is Mitsukabose from Osaka Itami Airport (ITM)?',
    answer:
      'One stop on the Osaka Monorail. Ride from Osaka Airport Station to Hotarugaike Station (about 3 minutes), then walk 1 minute from the East Exit to the 2nd floor of the Airport Center Building.',
  },
  {
    question: 'Can I bring my suitcase?',
    answer:
      'Yes. There is space to keep your suitcase and luggage while you eat, so you can come straight from the airport or stop by on your way to a flight.',
  },
  {
    question: 'Do I need a reservation?',
    answer:
      'No. Mitsukabose is walk-in only, so you can drop by whenever your flight schedule allows during opening hours.',
  },
  {
    question: 'How late are you open?',
    answer:
      'Wednesday to Saturday until 24:00 (last order 23:30), and Sunday and holidays until 22:00 (last order 21:30). We are closed on Mondays and Tuesdays.',
  },
  {
    question: 'Can I pay by card or IC card?',
    answer:
      'Yes. We accept cash (JPY), major credit cards, transit IC cards such as ICOCA, Suica, and PASMO, and QR code payments.',
  },
  {
    question: 'Is there an English menu?',
    answer:
      'Yes. Our full English menu lists ingredients, allergens, and vegan or gluten-free options, both online and in the restaurant.',
  },
];

/** FAQ for the /miso-ramen-osaka pillar page (visible list + FAQPage JSON-LD). */
export const MISO_RAMEN_OSAKA_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'What makes Mitsukabose different from other ramen shops in Osaka?',
    answer:
      'While Osaka is famous for shoyu and tonkotsu ramen, Mitsukabose specializes exclusively in fermentation-driven miso ramen. We craft distinct white miso, aged red miso, spicy miso, and local Toyono Kaachan Miso broths — alongside vegan ramen and local Osaka craft beer and sake.',
  },
  {
    question: 'Which miso ramen should first-time visitors order?',
    answer:
      'Start with our signature White Miso Ramen for a mellow, dashi-rich introduction, or choose Red Miso Ramen (dinner) for deeper aged umami. For local northern Osaka flavor, TOYONO Ramen uses handcrafted Kaachan Miso from Toyono Town.',
  },
  {
    question: 'How do I get to Mitsukabose from central Osaka (Umeda) or Itami Airport?',
    answer:
      'From Osaka-Umeda Station, ride the Hankyu Takarazuka Line Express about 15 minutes to Hotarugaike Station. From Osaka Itami Airport (ITM), ride the Osaka Monorail 1 stop (about 3 minutes) to Hotarugaike Station. We are a 1-minute walk from the East Exit on the 2nd floor of the Airport Center Building.',
  },
  {
    question: 'Are vegetarian, vegan, or gluten-free miso ramen options available?',
    answer:
      'Yes. Vegetable Miso Ramen (lunch and dinner) is 100% plant-based and available with gluten-free noodles upon request. Vegan Tantanmen (dinner) uses a shiitake-kombu, soy milk, and sake kasu broth with rice noodles.',
  },
  {
    question: 'Is Mitsukabose open late for dinner or drinks?',
    answer:
      'Yes. We are open Wednesday to Saturday from 11:30 to 24:00 (last order 23:30) and Sunday and holidays until 22:00 (last order 21:30). We are closed Mondays and Tuesdays. No reservation is needed.',
  },
];

/** Japanese FAQ for /ja (大阪 ラーメン・味噌ラーメン SEO page). */
export const JA_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'みつか坊主はどんな味噌ラーメンのお店ですか？',
    answer:
      '大阪府豊中市・蛍池駅前にある発酵と味噌ラーメンの専門店です。白味噌・赤味噌・辛味噌・豊能町「かあちゃん味噌」を使ったTOYONOラーメンなど多彩な味噌ラーメンに加え、ヴィーガンラーメン、箕面ビール、グルテンフリーのOrizéクラフトビール、秋鹿酒造の日本酒を楽しめます。',
  },
  {
    question: '初めて行く場合のおすすめ味噌ラーメンは？',
    answer:
      '迷ったら創業以来の定番「白味噌ラーメン」がおすすめです。まろやかな白味噌と和風だしの旨みが広がります。濃厚なコクを求める方はディナーの「赤味噌ラーメン」「辛味噌ラーメン」「味噌つけ麺 No.8」、地元食材を味わいたい方は「TOYONOラーメン」が人気です。',
  },
  {
    question: '大阪梅田や伊丹空港からのアクセス方法は？',
    answer:
      '大阪梅田駅からは阪急宝塚線（急行）で約15分、蛍池駅東口から徒歩1分です。伊丹空港（大阪国際空港）からは大阪モノレールで1駅（約3分）と非常に近く、スーツケースを持ったままのご来店も歓迎しています。',
  },
  {
    question: 'ヴィーガン・グルテンフリー対応や英語メニューはありますか？',
    answer:
      'はい。動物性食材不使用の「ベジみそラーメン」（ランチ・ディナー／グルテンフリー麺に変更可）と「ヴィーガン担々麺」（ディナー）をご用意しています。写真・アレルゲン表記付きの英語メニューもオンラインと店頭の両方にあり、海外からのゲストとのご来店にも安心です。',
  },
  {
    question: '営業時間・定休日・予約の必要性を教えてください。',
    answer:
      '水〜土は 11:30〜24:00（L.O. 23:30）、日・祝は 11:30〜22:00（L.O. 21:30）で営業しており、月・火が定休日です。予約不要（来店順のご案内）で、現金・各種クレジットカード・交通系IC・QRコード決済に対応しています。',
  },
];

/** Traditional Chinese FAQ for /zh-tw. */
export const ZH_TW_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: '從伊丹機場（ITM）或大阪梅田怎麼去みつか坊主？',
    answer:
      '從大阪伊丹機場搭大阪單軌電車 1 站（約 3 分鐘）至「螢池站」，東口出站步行 1 分鐘即達 Airport Center Building 2 樓。從大阪梅田站搭阪急寶塚線急行約 15 分鐘也可直達螢池站。',
  },
  {
    question: '可以帶大型行李箱入店嗎？需要預約嗎？',
    answer:
      '可以！店內可放置行李箱，非常適合下飛機或搭機前順道用餐。無需預約，直接前往即可入座。',
  },
  {
    question: '有提供全素（Vegan）或無麩質拉麵嗎？',
    answer:
      '有的。午晚餐皆供應全植物性的「蔬菜味噌拉麵」（可加價更換無麩質麵條），晚餐另供應以香菇昆布、豆漿與秋鹿酒粕熬煮的「純素擔擔麵」。此外也提供大阪 Orizé Brewing 的無麩質米麴精釀啤酒。',
  },
  {
    question: '營業時間與付款方式是什麼？',
    answer:
      '週三至週六 11:30–24:00（最後點餐 23:30）、週日及國定假日 11:30–22:00（最後點餐 21:30），週一與週二公休。支援現金、主要信用卡、ICOCA／Suica 等交通卡及 QR 行動支付。',
  },
];

/** Simplified Chinese FAQ for /zh-cn. */
export const ZH_CN_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: '从伊丹机场（ITM）或大阪梅田怎么前往みつか坊主？',
    answer:
      '从大阪伊丹机场乘坐大阪单轨电车 1 站（约 3 分钟）到“萤池站”，从东口步行 1 分钟即可到达 Airport Center Building 2 楼。从大阪梅田站乘坐阪急宝冢线急行约 15 分钟也可直达萤池站。',
  },
  {
    question: '可以带行李箱进店吗？需要提前预约吗？',
    answer:
      '欢迎携带行李箱，店内有空间可放置行李，非常适合抵达大阪或候机前顺路用餐。无需预约，直接到店即可。',
  },
  {
    question: '有纯素（Vegan）或无麸质拉面吗？',
    answer:
      '有的。午餐和晚餐均提供纯植物性的“蔬菜味噌拉面”（可换成无麸质面条），晚餐还提供以香菇昆布、豆乳与秋鹿酒粕熬制的“纯素担担面”，同时供应 Orizé Brewing 的无麸质米曲精酿啤酒。',
  },
  {
    question: '营业时间和支付方式是什么？',
    answer:
      '周三至周六 11:30–24:00（最后点餐 23:30），周日及法定节假日 11:30–22:00（最后点餐 21:30），周一和周二休息。支持日元现金、主流信用卡、ICOCA/Suica 等交通卡及二维码支付。',
  },
];

/** Korean FAQ for /ko. */
export const KO_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: '이타미 공항(ITM)이나 오사카 우메다에서 어떻게 가나요?',
    answer:
      '오사카 이타미 공항에서 오사카 모노레일로 1정거장(약 3분) 이동해 호타루가이케역에서 하차 후 동쪽 출구에서 도보 1분(에어포트 센터 빌딩 2층)입니다. 오사카 우메다역에서는 한큐 다카라즈카선 급행으로 약 15분 걸립니다.',
  },
  {
    question: '캐리어를 가지고 들어가도 되나요? 예약이 필요한가요?',
    answer:
      '네, 캐리어 보관이 가능해 공항 도착 직후나 출국 전 편하게 식사하실 수 있습니다. 예약 없이 방문 순서대로 이용하실 수 있습니다.',
  },
  {
    question: '비건 라멘이나 글루텐프리 메뉴가 있나요?',
    answer:
      '네. 점심·저녁 모두 100% 식물성 「야채 미소라멘」(글루텐프리 면 변경 가능)을 제공하며, 저녁에는 표고버섯·다시마·두유·사케카스로 만든 「비건 탄탄멘」과 글루텐프리 쌀누룩 크래프트 맥주(Orizé Brewing)도 즐기실 수 있습니다.',
  },
  {
    question: '영업시간과 결제 수단은 어떻게 되나요?',
    answer:
      '수~토 11:30–24:00(라스트 오더 23:30), 일·공휴일 11:30–22:00(라스트 오더 21:30) 영업하며, 월·화요일은 휴무입니다. 현금, 주요 신용카드, 교통카드(ICOCA·Suica 등), QR 결제를 지원합니다.',
  },
];
