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
import { JA_FAQS } from '@/lib/faqData';
import { buildPageMetadata, MULTILINGUAL_ALTERNATES } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

const PATH = '/ja';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: '大阪の味噌ラーメン専門店 みつか坊主｜蛍池・伊丹空港から1駅',
  description:
    '大阪で味噌ラーメンを食べるなら発酵と味噌ラーメンの専門店「みつか坊主」（豊中・蛍池駅前）。白味噌・赤味噌・辛味噌・ヴィーガンラーメン、箕面ビール・秋鹿の日本酒。大阪梅田から15分、伊丹空港からモノレール1駅。',
  path: PATH,
  locale: 'ja_JP',
  languages: MULTILINGUAL_ALTERNATES,
  keywords: [
    '大阪 ラーメン',
    '大阪 味噌ラーメン',
    '味噌ラーメン',
    '味噌ラーメン 大阪',
    'みつか坊主',
    '蛍池 ラーメン',
    '豊中 ラーメン',
    '伊丹空港 ラーメン',
    '大阪 ヴィーガンラーメン',
    '発酵 ラーメン',
  ],
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: '大阪・蛍池の味噌ラーメン専門店みつか坊主の白味噌ラーメン',
  },
});

const JA_LABELS = {
  price: '価格:',
  served: '提供時間:',
  contains: 'アレルゲン:',
};

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function JapaneseGuidePage() {
  const whiteMiso = getMenuItemById('white-miso');
  const redMiso = getMenuItemById('red-miso');
  const spicyMiso = getMenuItemById('spicy-miso');
  const toyono = getMenuItemById('toyono-ramen');
  const tantanmen = getMenuItemById('vegan-tantanmen');
  const vegiMiso = getMenuItemById('vegi-miso');
  const otherRamen = getMenuItemsByIds([
    'tsukemen-ver8',
    'hokkaido-miso-corn',
    'kogashi-white-miso',
    'sakekasu-ramen',
  ]);
  const drinks = getMenuItemsByIds([
    'pale-ale',
    'weizen',
    'orize-malt-pale-ale',
    'akishika-tasting',
  ]);

  return (
    <div lang="ja" className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: '日本語（大阪の味噌ラーメン）', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <LanguageBar current="ja" />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Osaka Miso Ramen"
          title="大阪の味噌ラーメン専門店 みつか坊主"
          jaLabel="発酵と味噌ラーメン・蛍池駅前"
          lead={
            <p>
              <strong className="font-medium text-foreground">みつか坊主（Mitsukabose）</strong>
              は、大阪府豊中市・蛍池駅東口から徒歩1分にある
              <strong className="font-medium text-foreground">味噌ラーメン専門店</strong>
              です。日本各地の厳選味噌と和風だしを掛け合わせた白味噌・赤味噌・辛味噌ラーメン、ヴィーガン＆グルテンフリー対応ラーメン、箕面ビールや秋鹿酒造の日本酒をご用意しています。大阪梅田から阪急宝塚線急行で約15分、伊丹空港からは大阪モノレールで1駅（約3分）です。
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="ja-signature"
            title="定番・人気の味噌ラーメン"
            intro={
              <p>
                まろやかな白味噌から、熟成赤味噌、地元・豊能町の「かあちゃん味噌」まで。発酵の奥深さを一杯ごとに味わえるラインナップです。
              </p>
            }
          >
            <div className="space-y-8">
              {whiteMiso && (
                <DishFeature
                  item={whiteMiso}
                  title="白味噌ラーメン（White Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special', 'kids']}
                  labels={JA_LABELS}
                  servedText="ランチ・サンセット・ディナー"
                  allergiesText="大豆・小麦・卵・乳"
                  altText="みつか坊主の定番 白味噌ラーメン（大阪・蛍池）"
                >
                  <p>
                    みつか坊主の原点となる一杯。まろやかな白味噌をベースに和風だしの香りを重ね、豚チャーシュー、自家製鶏つくね、甘みのある玉ねぎを添えました。初めての方やお子様にも愛される、優しいコクの大阪味噌ラーメンです。
                  </p>
                </DishFeature>
              )}
              {redMiso && (
                <DishFeature
                  item={redMiso}
                  title="赤味噌ラーメン（Red Miso Ramen）"
                  priceKeys={['normal', '+egg', 'special']}
                  labels={JA_LABELS}
                  servedText="ディナー"
                  allergiesText="大豆・小麦・卵・乳"
                  altText="みつか坊主の赤味噌ラーメン（大阪・蛍池）"
                >
                  <p>
                    複数の熟成赤味噌をブレンドし、深いコクとキレのある旨みを引き出した濃厚な一杯。中太麺が力強いスープによく絡み、クラフトビールや日本酒の締めにも人気です。
                  </p>
                </DishFeature>
              )}
              {spicyMiso && (
                <DishFeature
                  item={spicyMiso}
                  title="辛味噌ラーメン（Spicy Miso Ramen）"
                  priceKeys={['normal', 'special']}
                  labels={JA_LABELS}
                  servedText="ディナー"
                  allergiesText="大豆・小麦・卵・乳"
                  altText="みつか坊主の辛味噌ラーメン（大阪・蛍池）"
                >
                  <p>
                    日本の味噌の旨みと甘辛くコクのある特製辛味噌を掛け合わせた一杯。香ばしいばら海苔や自家製鶏つくねがアクセントになり、後引く辛さがクセになります。
                  </p>
                </DishFeature>
              )}
              {toyono && (
                <DishFeature
                  item={toyono}
                  title="TOYONOラーメン（豊能・かあちゃん味噌）"
                  priceKeys={['normal', 'asari clams', 'asari clams & butter']}
                  labels={JA_LABELS}
                  servedText="ディナー・深夜"
                  allergiesText="大豆・小麦・貝類"
                  altText="豊能町のかあちゃん味噌を使ったTOYONOラーメン"
                >
                  <p>
                    大阪・豊能町で手作りされる「かあちゃん味噌」を主役にしたご当地味噌ラーメン。あさりやバターを加えたアレンジも評判で、北摂ならではの滋味深い味わいが楽しめます。
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          <GuideSection
            id="ja-vegan"
            title="ヴィーガン＆グルテンフリー対応ラーメン"
            intro={
              <p>
                動物性食材を使わず、味噌・きのこ・昆布・野菜・酒粕の発酵旨みだけで仕上げた植物性ラーメンもご用意。海外からのゲストや食事制限のある方とも同じテーブルで楽しめます（英語ガイド：
                <Link href="/vegan-ramen-osaka" className={linkClass}>
                  Vegan Ramen in Osaka
                </Link>
                ）。
              </p>
            }
          >
            <div className="space-y-8">
              {vegiMiso && (
                <DishFeature
                  item={vegiMiso}
                  title="ベジみそラーメン（グルテンフリー麺対応）"
                  labels={JA_LABELS}
                  servedText="ランチ・ディナー"
                  allergiesText="大豆"
                  altText="ヴィーガン・グルテンフリー対応のベジみそラーメン"
                >
                  <p>
                    じゃがいも・とうもろこし・枝豆などをじっくり煮込んだ白味噌ポタージュスープに、旬の野菜をたっぷりトッピング。プラス料金でグルテンフリー麺への変更も可能です。
                  </p>
                </DishFeature>
              )}
              {tantanmen && (
                <DishFeature
                  item={tantanmen}
                  title="ヴィーガン担々麺（Vegan Tantanmen）"
                  priceKeys={['vegan']}
                  labels={JA_LABELS}
                  servedText="ディナー"
                  allergiesText="大豆・落花生"
                  altText="秋鹿の酒粕と豊能のかあちゃん味噌を使ったヴィーガン担々麺"
                >
                  <p>
                    干し椎茸と昆布の出汁に、豆乳・秋鹿酒造の酒粕・豊能町かあちゃん味噌を合わせた濃厚な胡麻担々スープ。えんどう豆由来の特製肉味噌と米粉麺で仕上げています。
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {otherRamen.length > 0 && (
            <GuideSection
              id="ja-more-ramen"
              title="味噌つけ麺・ランチ限定ラーメン"
              intro={
                <p>
                  時間帯によって異なる味噌ラーメンを楽しめます。全ラインナップと価格は{' '}
                  <Link href="/menu" className={linkClass}>
                    メニュー一覧（写真・アレルゲン付き）
                  </Link>{' '}
                  をご覧ください。
                </p>
              }
            >
              <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10 max-w-3xl mx-auto">
                {otherRamen.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          {drinks.length > 0 && (
            <GuideSection
              id="ja-drinks"
              title="大阪クラフトビール＆日本酒とのペアリング"
              intro={
                <p>
                  大阪・箕面のクラフトビール「箕面ビール」、世界初の米麹クラフトビール「Orizé
                  Brewing（グルテンフリー）」、能勢町の自然栽培米で醸す「秋鹿酒造」の日本酒など、発酵つながりの名酒を取り揃えています。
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

          <GuideSection id="ja-access" title="アクセス・営業時間（大阪梅田・伊丹空港からすぐ）">
            <div className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed">
              <p>
                <strong className="font-medium text-foreground">住所：</strong>
                {siteConfig.contact.addressJa}（蛍池駅東口より徒歩1分）
              </p>
              <p>
                <strong className="font-medium text-foreground">大阪梅田から：</strong>
                阪急宝塚線（急行）で約15分、「蛍池駅」下車すぐ。
              </p>
              <p>
                <strong className="font-medium text-foreground">伊丹空港（大阪国際空港）から：</strong>
                大阪モノレールで1駅（約3分）。スーツケース持ち込みOK・予約不要のため、フライト前後のお食事にも最適です。
              </p>
              <p>
                <strong className="font-medium text-foreground">営業時間：</strong>
                水〜土 11:30〜24:00（L.O. 23:30）／ 日・祝 11:30〜22:00（L.O. 21:30）
                <br />
                <strong className="font-medium text-foreground">定休日：</strong>月曜・火曜
              </p>
              <p className="text-sm text-muted">
                ※ 店舗の最新のお知らせやオンラインショップは{' '}
                <a
                  href={siteConfig.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  みつか坊主 公式サイト（mitsukabose.com）
                </a>{' '}
                もあわせてご覧ください。
              </p>
            </div>
          </GuideSection>

          <GuideFaq items={JA_FAQS} heading="よくあるご質問" />

          <GuideCta
            heading="ご来店をお待ちしています"
            subtitle="蛍池駅東口より徒歩1分（伊丹空港からモノレール1駅）・予約不要・スーツケース持ち込み可"
            mapsLabel="Googleマップで開く"
            links={[
              { href: '/menu', label: '全メニューを見る' },
              { href: '/access', label: 'アクセス詳細' },
              { href: '/miso-ramen-osaka', label: 'English Guide' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
