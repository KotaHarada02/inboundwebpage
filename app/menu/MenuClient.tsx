'use client';

import type { MenuItem, MenuCategory, TimeSlot } from '@/domain/types';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
import { MenuPhotoList } from '@/components/menu/MenuPhotoList';
import { MenuList } from '@/components/menu/MenuList';
import { MenuItemSheet } from '@/components/menu/MenuItemSheet';
import { MenuFilterBar } from '@/components/menu/MenuFilterBar';
import { MenuJsonLd } from '@/components/seo/MenuJsonLd';
import { DIETS, TIME_SLOTS, getOpenTimeSlot, matchesDiet, type Diet } from '@/lib/menuFormat';

type SectionLayout = 'photos' | 'photos-compact' | 'list' | 'tabs';

interface MenuSection {
  id: string;
  en: string;
  /** セクションナビ用の短い名前。スマホ幅で全セクションを 1 行に収めるため */
  nav: string;
  ja: string;
  description: string;
  categories: MenuCategory[];
  layout: SectionLayout;
}

/** 表示上のまとまり。DB のカテゴリをどのセクションに出すかをここで決める。 */
const SECTIONS: MenuSection[] = [
  {
    id: 'ramen',
    en: 'Ramen',
    nav: 'Ramen',
    ja: 'ラーメン',
    description: 'Miso ramen built on our own fermented miso, from mild white to rich red and spicy.',
    categories: ['Ramen'],
    layout: 'photos',
  },
  {
    id: 'drinks',
    en: 'Drinks',
    nav: 'Drinks',
    ja: 'お飲み物',
    description: 'Minoh craft beer, Akishika sake from Nose, Japanese wine, and house-made soft drinks.',
    categories: ['Beer', 'JapaneseSake', 'Wine', 'SoftDrink'],
    layout: 'tabs',
  },
  {
    id: 'extras',
    en: 'Noodles & Rice',
    nav: 'Extras',
    ja: '替え玉・ご飯',
    description: 'Extra noodles for your leftover soup, and rice to finish the bowl.',
    categories: ['Kaedama', 'Rice'],
    layout: 'list',
  },
  {
    id: 'small-plates',
    en: 'Small Plates',
    nav: 'Plates',
    ja: '一品料理',
    description: 'Seasonal and fermented small plates. Perfect with drinks or ramen.',
    categories: ['Ippin'],
    layout: 'photos-compact',
  },
  {
    id: 'dessert',
    en: 'Dessert',
    nav: 'Dessert',
    ja: '甘味',
    description: 'Icecrine, cheesecake, and house-roasted coffee.',
    categories: ['Dessert'],
    layout: 'list',
  },
];

const DRINK_TAB_LABELS: Partial<Record<MenuCategory, string>> = {
  Beer: 'Beer',
  JapaneseSake: 'Sake',
  Wine: 'Wine',
  SoftDrink: 'Soft Drinks',
};

const SPECIAL_CATEGORIES: MenuCategory[] = ['LunchSpecial', 'SunsetSpecial', 'DinnerSpecial'];

const SPECIALS_LABEL: Record<TimeSlot, string> = {
  Lunch: 'Lunch Only',
  Sunset: 'Sunset Only',
  Dinner: 'Dinner Only',
  Midnight: 'Late Night Only',
};

export default function MenuClient({
  initialItems = [],
}: {
  initialItems?: MenuItem[];
}) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialItems);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [drinkTab, setDrinkTab] = useState<MenuCategory>('Beer');
  const [diet, setDiet] = useState<Diet | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const closeSheet = useCallback(() => setSelectedItem(null), []);

  // 事前描画した HTML とのずれを避けるため、最初は必ず Dinner で描画し、
  // 営業中ならマウント後にその時間帯へ切り替える
  const [activeTime, setActiveTime] = useState<TimeSlot>('Dinner');
  const [openSlot, setOpenSlot] = useState<TimeSlot | null>(null);
  useEffect(() => {
    const slot = getOpenTimeSlot();
    setOpenSlot(slot);
    if (slot) setActiveTime(slot);
  }, []);

  // Fetch menu from API (which tries DB for latest edits/sortOrder, falls back to JSON files)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('/api/menu');
        if (!res.ok) throw new Error('Failed to fetch menu');
        const data = await res.json();
        if (mounted && Array.isArray(data)) setMenuItems(data as MenuItem[]);
      } catch (err) {
        console.error('Error fetching menu:', err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredMenuItems = menuItems.filter(
    (item) =>
      (item.availableAt ? item.availableAt.includes(activeTime) : activeTime === 'Dinner') &&
      matchesDiet(item, diet)
  );

  const grouped = filteredMenuItems.reduce(
    (acc: Record<string, MenuItem[]>, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, MenuItem[]>
  );

  const itemsOf = (cats: MenuCategory[]) => cats.flatMap((c) => grouped[c] ?? []);

  const specials = itemsOf(SPECIAL_CATEGORIES);
  const visibleSections = SECTIONS.filter((sec) => itemsOf(sec.categories).length > 0);
  const drinkTabs = (SECTIONS.find((sec) => sec.id === 'drinks')?.categories ?? []).filter(
    (c) => (grouped[c]?.length ?? 0) > 0
  );
  const currentDrinkTab = drinkTabs.includes(drinkTab) ? drinkTab : drinkTabs[0];

  const navSections = [
    ...(specials.length > 0 ? [{ id: 'specials', label: 'Specials' }] : []),
    ...visibleSections.map((sec) => ({ id: sec.id, label: sec.nav })),
  ];

  // 絞り込みでこの時間帯のラーメンが 0 件になったとき、出している時間帯を案内する
  const ramenAtOtherTimes =
    diet && !grouped.Ramen
      ? menuItems.filter(
          (item) => item.category === 'Ramen' && item.availableAt?.length && matchesDiet(item, diet)
        )
      : [];

  // スクロール位置に合わせてセクションナビの下線を動かす。
  // ナビを押した直後は、移動中に通り過ぎるセクションで下線が動かないよう止めておく。
  const navKey = navSections.map((n) => n.id).join(',');
  const spyPaused = useRef(false);
  const spyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    const ids = navKey.split(',').filter(Boolean);
    const update = () => {
      if (spyPaused.current) return;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(`section-${id}`);
        if (el && el.getBoundingClientRect().top <= 200) current = id;
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [navKey]);
  useEffect(() => () => clearTimeout(spyTimer.current), []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(`section-${id}`);
    if (!element) return;
    spyPaused.current = true;
    clearTimeout(spyTimer.current);
    spyTimer.current = setTimeout(() => {
      spyPaused.current = false;
    }, 1000);
    setActiveSection(id);
    element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFilters = () =>
    document.getElementById('menu-filters')?.scrollIntoView({ behavior: 'smooth' });

  const renderSectionBody = (sec: MenuSection): ReactNode => {
    if (sec.layout === 'photos' || sec.layout === 'photos-compact') {
      return (
        <MenuPhotoList
          items={itemsOf(sec.categories)}
          diet={diet}
          compact={sec.layout === 'photos-compact'}
          onSelect={setSelectedItem}
        />
      );
    }
    if (sec.layout === 'tabs') {
      return (
        <>
          <div role="tablist" aria-label="Drink types" className="grid grid-cols-4 gap-1.5 mb-4 sm:flex sm:flex-wrap sm:gap-2">
            {drinkTabs.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={c === currentDrinkTab}
                onClick={() => setDrinkTab(c)}
                className={`min-h-10 px-1 sm:px-4 rounded-full text-[13px] sm:text-sm border whitespace-nowrap transition-colors ${
                  c === currentDrinkTab
                    ? 'bg-kasshoku-deep text-background border-kasshoku-deep'
                    : 'bg-background text-foreground-soft border-kasshoku/20 hover:border-shibu-aka hover:text-shibu-aka'
                }`}
              >
                {DRINK_TAB_LABELS[c] ?? c}
              </button>
            ))}
          </div>
          {currentDrinkTab && (
            <MenuList items={grouped[currentDrinkTab] ?? []} onSelect={setSelectedItem} />
          )}
        </>
      );
    }
    return <MenuList items={itemsOf(sec.categories)} onSelect={setSelectedItem} />;
  };

  return (
    <>
      {/* JSON-LD はクライアント側で initialItems から描画する。サーバーコンポーネントで出すと
          RSC ペイロードにも同じ JSON が複製され、/menu の HTML が膨らむ（Worker の CPU 時間対策）。
          ハイドレーションの不一致を避けるため、取得後の menuItems ではなく initialItems を使う。 */}
      <MenuJsonLd items={initialItems} />
      <div className="min-h-screen bg-background">
        <DecorativeBackground />

        <MenuItemSheet item={selectedItem} onClose={closeSheet} />

        <header className="relative z-10 pt-5 md:pt-12 pb-6 md:pb-8 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif text-3xl md:text-5xl font-light text-foreground tracking-wide">
              Mitsukabose Menu
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-foreground-soft">
              <span className="font-serif">お品書き</span> · Fermented Miso Ramen &amp; Craft Beer
            </p>
            <p className="hidden md:block mt-1 text-sm text-foreground-soft">
              English Menu · Vegan &amp; Vegetarian Ramen · Gluten-Free Craft Beer · Cards &amp; IC Accepted
            </p>
          </div>
        </header>

        <MenuFilterBar
          activeTime={activeTime}
          onSelectTime={setActiveTime}
          openSlot={openSlot}
          diet={diet}
          onSelectDiet={setDiet}
          sections={navSections}
          activeSection={activeSection}
          onSelectSection={scrollToSection}
        />

        {/* 背景の線が文字に重ならないよう、本文の下は無地にする */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-6 md:py-10 bg-background">
          {specials.length > 0 && (
            <section
              id="section-specials"
              className="mb-10 scroll-mt-32 md:scroll-mt-36 rounded-md bg-background-soft/70 px-4 pt-4 pb-2 md:px-6"
            >
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-xl text-foreground">{SPECIALS_LABEL[activeTime]}</h2>
                <span className="text-[13px] text-foreground-soft tabular-nums whitespace-nowrap">
                  {TIME_SLOTS[activeTime].hours}
                </span>
              </div>
              <MenuList items={specials} onSelect={setSelectedItem} showDescription />
            </section>
          )}

          {diet && ramenAtOtherTimes.length > 0 && (
            <div className="mb-10 rounded-md bg-background-soft px-4 py-3 text-sm text-foreground-soft">
              <p className="text-foreground">
                No {DIETS[diet].toLowerCase()} ramen at {TIME_SLOTS[activeTime].label}. Available at
                other times:
              </p>
              <ul className="mt-1 space-y-0.5">
                {ramenAtOtherTimes.map((item) => (
                  <li key={item.id}>
                    {item.name}: {item.availableAt?.map((slot) => TIME_SLOTS[slot].label).join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {visibleSections.map((sec) => (
            <section
              id={`section-${sec.id}`}
              key={sec.id}
              className="mb-12 md:mb-16 scroll-mt-32 md:scroll-mt-36"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                  {sec.en}
                  <span className="ml-2.5 text-sm text-foreground-soft">{sec.ja}</span>
                </h2>
                {/* いま見ている時間帯と絞り込みを示し、押すと切り替え欄へ戻る */}
                <button type="button" onClick={scrollToFilters} className="menu-context">
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only">Change menu: </span>
                  {TIME_SLOTS[activeTime].label}
                  {diet && ` · ${DIETS[diet]}`}
                </button>
              </div>
              <p className="mt-1 mb-3 text-sm text-foreground-soft leading-relaxed">
                {sec.description}
              </p>
              {renderSectionBody(sec)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
