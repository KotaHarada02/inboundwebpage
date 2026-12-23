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
import { KO_FAQS } from '@/lib/faqData';
import { buildPageMetadata, MULTILINGUAL_ALTERNATES } from '@/lib/seo';

const PATH = '/ko';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: '오사카 미소라멘 미츠카보즈｜이타미 공항 1정거장・비건 라멘 & 크래프트 맥주',
  description:
    '오사카 발효 미소라멘 전문점 미츠카보즈(Mitsukabose). 이타미 공항에서 모노레일 1정거장(약 3분), 호타루가이케역 도보 1분. 시로미소·아카미소·비건 라멘·글루텐프리 맥주·미노 맥주 제공. 캐리어 환영, 예약 불필요.',
  path: PATH,
  locale: 'ko_KR',
  languages: MULTILINGUAL_ALTERNATES,
  keywords: [
    '오사카 라멘',
    '오사카 미소라멘',
    '오사카 비건 라멘',
    '오사카 맛집',
    '이타미 공항 라멘',
    '이타미 공항 맛집',
    '호타루가이케 라멘',
    '미츠카보즈',
    'Mitsukabose',
  ],
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: '오사카 미소라멘 전문점 미츠카보즈 시그니처 시로미소 라멘',
  },
});

const LABELS = {
  price: '가격:',
  served: '제공 시간:',
  contains: '알레르기:',
};

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function KoreanGuidePage() {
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
    <div lang="ko" className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: '한국어 가이드', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <LanguageBar current="ko" />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Osaka Miso Ramen Guide"
          title="오사카 미소라멘 미츠카보즈"
          jaLabel="발효 미소라멘 전문점・이타미 공항 1정거장"
          lead={
            <p>
              <strong className="font-medium text-foreground">미츠카보즈(Mitsukabose / みつか坊主)</strong>
              는 오사카에서 발효와 된장(미소)에 집중하는{' '}
              <strong className="font-medium text-foreground">미소라멘 전문점</strong>입니다.
              오사카 이타미 공항(ITM)에서 오사카 모노레일로 단 1정거장(약 3분) 호타루가이케역 동쪽
              출구 도보 1분, 오사카 우메다에서도 한큐선 급행으로 약 15분이면 도착합니다. 예약 없이
              방문 가능하며 캐리어 보관도 환영합니다.
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="ko-signature"
            title="시그니처 미소라멘 & 비건 메뉴"
            intro={
              <p>
                일본 각지의 숙성 미소와 육수로 깊은 감칠맛을 냅니다. 사진과 알레르기 표기가 포함된
                전체 시간대별 메뉴는{' '}
                <Link href="/menu" className={linkClass}>
                  전체 메뉴 페이지(엔화 가격)
                </Link>
                에서 확인하실 수 있습니다.
              </p>
            }
          >
            <div className="space-y-8">
              {whiteMiso && (
                <DishFeature
                  item={whiteMiso}
                  title="시로미소 라멘 (White Miso Ramen)"
                  priceKeys={['normal', '+egg', 'special', 'kids']}
                  labels={LABELS}
                  servedText="런치・선셋・디너"
                  allergiesText="대두, 밀, 달걀, 유제품"
                  altText="미츠카보즈 대표 시로미소 라멘"
                >
                  <p>
                    미츠카보즈의 대표 메뉴. 부드럽고 고소한 백된장(시로미소)에 일본식 다시 육수를
                    더해 담백하면서도 깊은 맛을 냅니다. 차슈, 수제 닭고기 완자, 달콤한 양파가
                    어우러져 누구나 편하게 즐기기 좋습니다.
                  </p>
                </DishFeature>
              )}
              {redMiso && (
                <DishFeature
                  item={redMiso}
                  title="아카미소 라멘 (Red Miso Ramen)"
                  priceKeys={['normal', '+egg', 'special']}
                  labels={LABELS}
                  servedText="디너 한정"
                  allergiesText="대두, 밀, 달걀, 유제품"
                  altText="미츠카보즈 진한 아카미소 라멘"
                >
                  <p>
                    여러 숙성 적된장을 블렌딩해 진하고 묵직한 감칠맛을 끌어낸 저녁 인기 메뉴입니다.
                    중굵은 면이 국물을 잘 머금어 오사카 크래프트 맥주와 함께 즐기기 좋습니다.
                  </p>
                </DishFeature>
              )}
              {vegiMiso && (
                <DishFeature
                  item={vegiMiso}
                  title="야채 미소라멘 (비건・글루텐프리 면 선택 가능)"
                  labels={LABELS}
                  servedText="런치・디너"
                  allergiesText="대두"
                  altText="오사카 비건 야채 미소라멘"
                >
                  <p>
                    동물성 재료 0%. 감자·옥수수·에다마메를 푹 끓인 부드러운 시로미소 포타주 국물에
                    제철 채소를 듬뿍 올렸습니다. 주문 시 글루텐프리 면으로 변경할 수 있습니다.
                  </p>
                </DishFeature>
              )}
              {tantanmen && (
                <DishFeature
                  item={tantanmen}
                  title="비건 탄탄멘 (Vegan Tantanmen)"
                  priceKeys={['vegan']}
                  labels={LABELS}
                  servedText="디너 한정"
                  allergiesText="대두, 땅콩"
                  altText="미츠카보즈 비건 탄탄멘"
                >
                  <p>
                    표고버섯·다시마 육수에 두유, 아키시카 사케 지게미(사케카스), 오사카 도요노 수제
                    미소를 더해 만든 고소하고 매콤한 비건 탄탄멘입니다. 완두콩 식물성 고기 미소와
                    쌀국수를 사용합니다.
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {drinks.length > 0 && (
            <GuideSection
              id="ko-drinks"
              title="오사카 크래프트 맥주 & 자연재배 사케"
              intro={
                <p>
                  오사카 대표 수제맥주 「미노 맥주(Minoh Beer)」, 세계 최초 쌀누룩 글루텐프리 맥주
                  「Orizé Brewing」, 오사카 노세의 「아키시카 주조」 사케를 함께 즐길 수 있습니다.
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

          <GuideSection id="ko-access" title="오시는 길 & 영업시간">
            <div className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed">
              <p>
                <strong className="font-medium text-foreground">이타미 공항(ITM)에서:</strong>{' '}
                오사카 모노레일 1정거장(약 3분) → 호타루가이케역 하차 → 동쪽 출구에서 도보 1분,
                에어포트 센터 빌딩 2층(1층 버거킹 건물).
              </p>
              <p>
                <strong className="font-medium text-foreground">오사카 우메다에서:</strong> 한큐
                다카라즈카선 급행 약 15분 → 호타루가이케역 하차.
              </p>
              <p>
                <strong className="font-medium text-foreground">영업시간:</strong> 수~토
                11:30–24:00 (L.O. 23:30) / 일·공휴일 11:30–22:00 (L.O. 21:30)
                <br />
                <strong className="font-medium text-foreground">휴무일:</strong> 월요일・화요일
              </p>
              <p>
                <strong className="font-medium text-foreground">이용 안내:</strong> 예약 불필요,
                캐리어 보관 가능, 현금·신용카드·ICOCA/Suica 교통카드·QR 결제 지원.
              </p>
            </div>
          </GuideSection>

          <GuideFaq items={KO_FAQS} heading="자주 묻는 질문" />

          <GuideCta
            heading="방문을 기다리고 있습니다"
            subtitle="호타루가이케역 동쪽 출구 도보 1분 (이타미 공항 모노레일 1정거장)・예약 불필요・캐리어 환영"
            mapsLabel="Google 지도 열기"
            links={[
              { href: '/menu', label: '전체 메뉴 보기' },
              { href: '/access', label: '상세 오시는 길' },
              { href: '/vegan-ramen-osaka', label: 'Vegan Guide (EN)' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
