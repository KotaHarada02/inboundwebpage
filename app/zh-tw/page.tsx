import type { Metadata } from 'next';
import Link from 'next/link';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import {
  DishFeature,
  DishRow,
  GuideCta,
  GuideFaq,
  GuideHeader,
  GuideSection,
  LanguageBar,
} from '@/components/guide/GuideBlocks';
import { getMenuItemById, getMenuItemsByIds } from '@/domain/services/dataService';
import { ZH_TW_FAQS } from '@/lib/faqData';
import { buildPageMetadata, MULTILINGUAL_ALTERNATES } from '@/lib/seo';

const PATH = '/zh-tw';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: '大阪味噌拉麵 みつか坊主｜伊丹機場1站・純素拉麵與大阪精釀啤酒',
  description:
    '大阪發酵味噌拉麵專門店「みつか坊主（Mitsukabose）」，位於螢池站步行1分鐘、伊丹機場搭單軌1站（約3分鐘）。供應白味噌、赤味噌、純素擔擔麵、無麩質拉麵與箕面精釀啤酒，歡迎攜帶行李箱、無需預約。',
  path: PATH,
  locale: 'zh_TW',
  languages: MULTILINGUAL_ALTERNATES,
  keywords: [
    '大阪 拉麵',
    '大阪 味噌拉麵',
    '大阪 素食拉麵',
    '大阪 蔬食拉麵',
    '伊丹機場 拉麵',
    '伊丹機場 美食',
    '螢池 拉麵',
    'みつか坊主',
    'Mitsukabose',
  ],
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: '大阪味噌拉麵專門店 みつか坊主 招牌白味噌拉麵',
  },
});

const LABELS = {
  price: '價格:',
  served: '供應時段:',
  contains: '過敏原:',
};

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function TraditionalChineseGuidePage() {
  const whiteMiso = getMenuItemById('white-miso');
  const redMiso = getMenuItemById('red-miso');
  const tantanmen = getMenuItemById('vegan-tantanmen');
  const vegiMiso = getMenuItemById('vegi-miso');
  const drinks = getMenuItemsByIds([
    'pale-ale',
    'weizen',
    'orize-malt-pale-ale',
    'akishika-tasting',
  ]);

  return (
    <div lang="zh-Hant" className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: '繁體中文指南', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <LanguageBar current="zh-tw" />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Osaka Miso Ramen Guide"
          title="大阪味噌拉麵 みつか坊主"
          jaLabel="發酵味噌拉麵・伊丹機場搭單軌1站"
          lead={
            <p>
              <strong className="font-medium text-foreground">みつか坊主（Mitsukabose）</strong>
              是大阪少見的<strong className="font-medium text-foreground">發酵味噌拉麵專門店</strong>
              ，從大阪伊丹機場（ITM）搭大阪單軌電車僅 1 站（約 3 分鐘）到螢池站，東口步行 1
              分鐘即達；從大阪梅田搭阪急寶塚線急行也只需約 15
              分鐘。歡迎攜帶行李箱、無需預約，提供全素與無麩質拉麵，以及大阪在地的箕面精釀啤酒與秋鹿清酒。
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="zhtw-signature"
            title="招牌味噌拉麵與純素選擇"
            intro={
              <p>
                湯頭嚴選日本各地熟成味噌與日式高湯調製。完整附照片與過敏原標示的時段菜單，請參考{' '}
                <Link href="/menu" className={linkClass}>
                  完整線上菜單（含日圓價格）
                </Link>
                。
              </p>
            }
          >
            <div className="space-y-8">
              {whiteMiso && (
                <DishFeature
                  item={whiteMiso}
                  title="白味噌拉麵（White Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special', 'kids']}
                  labels={LABELS}
                  servedText="午餐・傍晚・晚餐"
                  allergiesText="大豆、小麥、蛋、乳製品"
                  altText="みつか坊主 招牌白味噌拉麵"
                >
                  <p>
                    創店以來的經典招牌。溫潤回甘的白味噌融合日式高湯，搭配軟嫩豬肉叉燒、手作雞肉丸與甜洋蔥，口感柔和順口，第一次品嚐日本味噌拉麵或親子同行都非常推薦。
                  </p>
                </DishFeature>
              )}
              {redMiso && (
                <DishFeature
                  item={redMiso}
                  title="赤味噌拉麵（Red Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special']}
                  labels={LABELS}
                  servedText="晚餐限定"
                  allergiesText="大豆、小麥、蛋、乳製品"
                  altText="みつか坊主 濃厚赤味噌拉麵"
                >
                  <p>
                    調和多種熟成赤味噌，風味厚實深邃、尾韻俐落，搭配中粗麵條最能吸附濃郁湯頭，也非常適合配上一杯大阪精釀啤酒。
                  </p>
                </DishFeature>
              )}
              {vegiMiso && (
                <DishFeature
                  item={vegiMiso}
                  title="蔬菜味噌拉麵（全素・可換無麩質麵）"
                  labels={LABELS}
                  servedText="午餐・晚餐"
                  allergiesText="大豆"
                  altText="大阪純素蔬菜味噌拉麵"
                >
                  <p>
                    100% 不含動物性食材。以馬鈴薯、玉米、毛豆慢熬出的濃郁白味噌蔬菜濃湯，鋪滿當季鮮蔬。點餐時可選擇更換為無麩質麵條。
                  </p>
                </DishFeature>
              )}
              {tantanmen && (
                <DishFeature
                  item={tantanmen}
                  title="純素擔擔麵（Vegan Tantanmen）"
                  priceKeys={['vegan']}
                  labels={LABELS}
                  servedText="晚餐限定"
                  allergiesText="大豆、花生"
                  altText="みつか坊主 純素擔擔麵"
                >
                  <p>
                    以乾香菇、昆布高湯為底，融入豆漿、大阪秋鹿酒造酒粕與豐能町手工味噌，搭配豌豆蛋白植物肉燥與米麵，香濃微辣、全素安心享用。
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {drinks.length > 0 && (
            <GuideSection
              id="zhtw-drinks"
              title="大阪精釀啤酒與自然派清酒"
              intro={
                <p>
                  除了拉麵，也能品嚐大阪名產「箕面啤酒（Minoh Beer）」、世界首創無麩質米麴精釀「Orizé
                  Brewing」，以及大阪能勢町自然農法「秋鹿酒造」清酒。
                </p>
              }
            >
              <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10 max-w-3xl mx-auto">
                {drinks.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          <GuideSection id="zhtw-access" title="交通方式與營業資訊">
            <div className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed">
              <p>
                <strong className="font-medium text-foreground">從伊丹機場（ITM）出發：</strong>
                搭乘大阪單軌電車 1 站（約 3 分鐘）至「螢池站」，由東口出站步行 1 分鐘即達 Airport
                Center Building 2 樓（1 樓為漢堡王）。
              </p>
              <p>
                <strong className="font-medium text-foreground">從大阪梅田出發：</strong>
                搭乘阪急寶塚線急行約 15 分鐘直達「螢池站」。
              </p>
              <p>
                <strong className="font-medium text-foreground">營業時間：</strong>
                週三～週六 11:30–24:00（L.O. 23:30）／ 週日及國定假日 11:30–22:00（L.O. 21:30）
                <br />
                <strong className="font-medium text-foreground">公休日：</strong>週一、週二
              </p>
              <p>
                <strong className="font-medium text-foreground">貼心提醒：</strong>
                無需預約、歡迎攜帶行李箱、支援現金／信用卡／ICOCA・Suica 交通卡／QR 行動支付。
              </p>
            </div>
          </GuideSection>

          <GuideFaq items={ZH_TW_FAQS} heading="常見問題" />

          <GuideCta
            heading="期待您的光臨"
            subtitle="螢池站東口步行 1 分鐘（伊丹機場單軌 1 站）・免預約・可放行李箱"
            mapsLabel="開啟 Google 地圖"
            links={[
              { href: '/menu', label: '查看完整菜單' },
              { href: '/access', label: '詳細交通指引' },
              { href: '/vegan-ramen-osaka', label: 'Vegan Guide (EN)' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
