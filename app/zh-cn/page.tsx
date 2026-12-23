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
import { ZH_CN_FAQS } from '@/lib/faqData';
import { buildPageMetadata, MULTILINGUAL_ALTERNATES } from '@/lib/seo';

const PATH = '/zh-cn';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: '大阪味噌拉面 みつか坊主｜伊丹机场1站・纯素拉面与精酿啤酒',
  description:
    '大阪发酵味噌拉面专门店“みつか坊主（Mitsukabose）”，距离伊丹机场单轨仅1站（约3分钟），萤池站东口步行1分钟。提供白味噌、赤味噌、纯素担担面、无麸质拉面及箕面精酿啤酒，欢迎携带行李箱、无需预约。',
  path: PATH,
  locale: 'zh_CN',
  languages: MULTILINGUAL_ALTERNATES,
  keywords: [
    '大阪 拉面',
    '大阪 味噌拉面',
    '大阪 素食拉面',
    '伊丹机场 拉面',
    '伊丹机场 美食',
    '萤池 拉面',
    'みつか坊主',
    'Mitsukabose',
  ],
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: '大阪味噌拉面专门店 みつか坊主 招牌白味噌拉面',
  },
});

const LABELS = {
  price: '价格:',
  served: '供应时段:',
  contains: '过敏原:',
};

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function SimplifiedChineseGuidePage() {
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
    <div lang="zh-Hans" className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: '简体中文指南', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <LanguageBar current="zh-cn" />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Osaka Miso Ramen Guide"
          title="大阪味噌拉面 みつか坊主"
          jaLabel="发酵味噌拉面・伊丹机场单轨1站"
          lead={
            <p>
              <strong className="font-medium text-foreground">みつか坊主（Mitsukabose）</strong>
              是大阪颇具人气的<strong className="font-medium text-foreground">发酵味噌拉面专门店</strong>
              ，从大阪伊丹机场（ITM）乘大阪单轨电车仅 1 站（约 3 分钟）到萤池站，东口步行 1
              分钟即达；从大阪梅田乘阪急宝冢线急行约 15
              分钟也可直达。无需预约、可携带行李箱入店，并提供纯素及无麸质拉面、箕面精酿啤酒与秋鹿清酒。
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="zhcn-signature"
            title="招牌味噌拉面与纯素选项"
            intro={
              <p>
                汤底甄选日本各地熟成味噌与日式高汤精心熬制。带图片、配料与过敏原标注的完整菜单请访问{' '}
                <Link href="/menu" className={linkClass}>
                  完整在线菜单（含日元价格）
                </Link>
                。
              </p>
            }
          >
            <div className="space-y-8">
              {whiteMiso && (
                <DishFeature
                  item={whiteMiso}
                  title="白味噌拉面（White Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special', 'kids']}
                  labels={LABELS}
                  servedText="午餐・傍晚・晚餐"
                  allergiesText="大豆、小麦、鸡蛋、乳制品"
                  altText="みつか坊主 招牌白味噌拉面"
                >
                  <p>
                    创立至今的人气经典。醇厚温润的白味噌融合日式高汤香气，搭配嫩滑叉烧、手工鸡肉丸与甜洋葱，口感柔和不腻，初次体验味噌拉面或带孩子同行都很合适。
                  </p>
                </DishFeature>
              )}
              {redMiso && (
                <DishFeature
                  item={redMiso}
                  title="赤味噌拉面（Red Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special']}
                  labels={LABELS}
                  servedText="晚餐限定"
                  allergiesText="大豆、小麦、鸡蛋、乳制品"
                  altText="みつか坊主 浓厚赤味噌拉面"
                >
                  <p>
                    调配多种熟成赤味噌，汤底浓郁醇香、层次分明，搭配筋道中粗面条，也非常适合小酌大阪精酿啤酒或清酒。
                  </p>
                </DishFeature>
              )}
              {vegiMiso && (
                <DishFeature
                  item={vegiMiso}
                  title="蔬菜味噌拉面（纯素・可换无麸质面）"
                  labels={LABELS}
                  servedText="午餐・晚餐"
                  allergiesText="大豆"
                  altText="大阪纯素蔬菜味噌拉面"
                >
                  <p>
                    100% 不含动物性食材。用土豆、玉米、毛豆慢火熬制的白味噌蔬菜浓汤，铺满当季蔬菜，点单时还可更换为无麸质面条。
                  </p>
                </DishFeature>
              )}
              {tantanmen && (
                <DishFeature
                  item={tantanmen}
                  title="纯素担担面（Vegan Tantanmen）"
                  priceKeys={['vegan']}
                  labels={LABELS}
                  servedText="晚餐限定"
                  allergiesText="大豆、花生"
                  altText="みつか坊主 纯素担担面"
                >
                  <p>
                    以干香菇和昆布熬汤，融入豆乳、秋鹿酒造酒粕与丰能町手工味噌，搭配豌豆蛋白植物肉酱和米面，香浓微辣、纯素友好。
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {drinks.length > 0 && (
            <GuideSection
              id="zhcn-drinks"
              title="大阪精酿啤酒与自然派清酒"
              intro={
                <p>
                  店内常备大阪名产“箕面啤酒（Minoh Beer）”、世界首创无麸质米曲精酿“Orizé
                  Brewing”，以及大阪能势町自然农法“秋鹿酒造”清酒。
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

          <GuideSection id="zhcn-access" title="交通指南与营业时间">
            <div className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed">
              <p>
                <strong className="font-medium text-foreground">从伊丹机场（ITM）出发：</strong>
                乘大阪单轨电车 1 站（约 3 分钟）到“萤池站”，从东口步行 1 分钟到达 Airport Center
                Building 2 楼（1 楼为汉堡王）。
              </p>
              <p>
                <strong className="font-medium text-foreground">从大阪梅田出发：</strong>
                乘阪急宝冢线急行约 15 分钟直达“萤池站”。
              </p>
              <p>
                <strong className="font-medium text-foreground">营业时间：</strong>
                周三至周六 11:30–24:00（L.O. 23:30）／ 周日及节假日 11:30–22:00（L.O. 21:30）
                <br />
                <strong className="font-medium text-foreground">休息日：</strong>周一、周二
              </p>
              <p>
                <strong className="font-medium text-foreground">实用信息：</strong>
                无需预约、欢迎携带行李箱、支持现金／主流信用卡／ICOCA・Suica 交通卡／二维码支付。
              </p>
            </div>
          </GuideSection>

          <GuideFaq items={ZH_CN_FAQS} heading="常见问题" />

          <GuideCta
            heading="欢迎光临"
            subtitle="萤池站东口步行 1 分钟（伊丹机场单轨 1 站）・免预约・可放行李箱"
            mapsLabel="打开 Google 地图"
            links={[
              { href: '/menu', label: '查看完整菜单' },
              { href: '/access', label: '详细交通指引' },
              { href: '/vegan-ramen-osaka', label: 'Vegan Guide (EN)' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
