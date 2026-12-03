'use client';

import type { MenuItem, MenuCategory, TimeSlot } from '@/domain/types';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Provider as TooltipProvider } from '@radix-ui/react-tooltip';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import { MenuRail } from '@/components/menu/MenuRail';
import { MenuList } from '@/components/menu/MenuList';
import { MenuFilterBar, TIME_SLOTS, getOpenTimeSlot } from '@/components/menu/MenuFilterBar';
import { MenuJsonLd } from '@/components/seo/MenuJsonLd';

type SectionLayout = 'rail' | 'list' | 'tabs';

interface MenuSection {
  id: string;
  en: string;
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
    ja: 'ラーメン',
    description: 'Miso ramen built on our own fermented miso, from mild white to rich red and spicy.',
    categories: ['Ramen'],
    layout: 'rail',
  },
  {
    id: 'drinks',
    en: 'Drinks',
    ja: 'お飲み物',
    description: 'Minoh craft beer, Akishika sake from Nose, Japanese wine, and house-made soft drinks.',
    categories: ['Beer', 'JapaneseSake', 'Wine', 'SoftDrink'],
    layout: 'tabs',
  },
  {
    id: 'extras',
    en: 'Noodles & Rice',
    ja: '替え玉・ご飯',
    description: 'Extra noodles for your leftover soup, and rice to finish the bowl.',
    categories: ['Kaedama', 'Rice'],
    layout: 'list',
  },
  {
    id: 'small-plates',
    en: 'Small Plates',
    ja: '一品料理',
    description: 'Seasonal and fermented small plates. Perfect with drinks or ramen.',
    categories: ['Ippin'],
    layout: 'rail',
  },
  {
    id: 'dessert',
    en: 'Dessert',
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

/** 営業中ならその時間帯、時間外なら Dinner を初期表示にする */
function getDefaultTimeSlot(): TimeSlot {
  return getOpenTimeSlot() ?? 'Dinner';
}

export default function MenuClient({
  initialItems = [],
}: {
  initialItems?: MenuItem[];
}) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialItems);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [drinkTab, setDrinkTab] = useState<MenuCategory>('Beer');
  const [activeTime, setActiveTime] = useState<TimeSlot>(getDefaultTimeSlot());
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 事前描画した HTML とのずれを避けるため、現在時刻に依存する値はマウント後に決める
  const [openSlot, setOpenSlot] = useState<TimeSlot | null>(null);
  useEffect(() => {
    setActiveTime(getDefaultTimeSlot());
    setOpenSlot(getOpenTimeSlot());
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

  const filteredMenuItems = menuItems.filter((item) =>
    item.availableAt ? item.availableAt.includes(activeTime) : activeTime === 'Dinner'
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
    ...(specials.length > 0 ? [{ id: 'specials', label: SPECIALS_LABEL[activeTime] }] : []),
    ...visibleSections.map((sec) => ({ id: sec.id, label: sec.en })),
  ];

  // スクロール位置に合わせてセクションナビの下線を動かす
  const navKey = navSections.map((n) => n.id).join(',');
  useEffect(() => {
    const ids = navKey.split(',').filter(Boolean);
    const els = ids
      .map((id) => document.getElementById(`section-${id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id.replace('section-', ''));
      },
      { rootMargin: '-120px 0px -55% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [navKey]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(`section-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const renderSectionBody = (sec: MenuSection): ReactNode => {
    if (sec.layout === 'rail') {
      return (
        <MenuRail
          items={itemsOf(sec.categories)}
          onSelectImage={(url) => setSelectedImage(url)}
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
                className={`px-1 sm:px-3.5 py-1.5 rounded-full text-[13px] sm:text-sm font-light border whitespace-nowrap transition-colors ${
                  c === currentDrinkTab
                    ? 'bg-kasshoku-deep text-background border-kasshoku-deep'
                    : 'bg-background text-foreground-soft border-kasshoku/20 hover:border-shibu-aka hover:text-shibu-aka'
                }`}
              >
                {DRINK_TAB_LABELS[c] ?? c}
                <span className="hidden sm:inline ml-1.5 text-[11px] opacity-60 tabular-nums">
                  {grouped[c]?.length ?? 0}
                </span>
              </button>
            ))}
          </div>
          {currentDrinkTab && <MenuList items={grouped[currentDrinkTab] ?? []} />}
        </>
      );
    }
    return <MenuList items={itemsOf(sec.categories)} />;
  };

  return (
    <TooltipProvider delayDuration={200} skipDelayDuration={100}>
      {/* JSON-LD はクライアント側で initialItems から描画する。サーバーコンポーネントで出すと
          RSC ペイロードにも同じ JSON が複製され、/menu の HTML が膨らむ（Worker の CPU 時間対策）。
          ハイドレーションの不一致を避けるため、取得後の menuItems ではなく initialItems を使う。 */}
      <MenuJsonLd items={initialItems} />
      <div className="min-h-screen bg-background">
        <DecorativeBackground />

        <ImageLightbox
          src={selectedImage}
          onClose={() => setSelectedImage(null)}
        />

        <header className="relative z-10 pt-16 md:pt-24 pb-10 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-[10px] tracking-[0.5em] text-kohaku uppercase mb-4 font-light">
                Mitsukabose
              </p>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl font-light text-foreground mb-4 tracking-wide"
            >
              Mitsukabose Menu
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center gap-4"
            >
              <div className="w-10 h-px bg-kasshoku/25" />
              <p className="text-base text-foreground-soft font-light">
                <span className="font-serif tracking-[0.3em]">お品書き</span>
                <span className="mx-3 text-muted/50">·</span>
                <span className="text-sm">Fermented Miso Ramen &amp; Craft Beer</span>
              </p>
              <div className="w-10 h-px bg-kasshoku/25" />
            </motion.div>
            <p className="mt-4 text-xs tracking-wider text-muted font-light">
              English Menu · Vegan &amp; Vegetarian Ramen · Gluten-Free Craft Beer · Cards &amp; IC Accepted
            </p>
          </div>
        </header>

        <MenuFilterBar
          activeTime={activeTime}
          onSelectTime={setActiveTime}
          openSlot={openSlot}
          sections={navSections}
          activeSection={activeSection}
          onSelectSection={scrollToSection}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-10 md:py-12">
          {specials.length > 0 && (
            <section
              id="section-specials"
              className="mb-14 scroll-mt-32 rounded-md border border-kohaku/30 bg-background-soft/70 px-4 py-5 md:px-6"
            >
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-xl font-light text-foreground tracking-wide">
                  {SPECIALS_LABEL[activeTime]}
                </h2>
                <span className="text-[11px] text-kohaku tracking-wider whitespace-nowrap">
                  {TIME_SLOTS[activeTime].hours}
                </span>
              </div>
              <MenuList items={specials} />
            </section>
          )}

          {visibleSections.map((sec) => (
            <section id={`section-${sec.id}`} key={sec.id} className="mb-14 md:mb-20 scroll-mt-32">
              <div className="mb-5 flex items-center gap-5">
                <div className="flex-1 h-px bg-kasshoku/15" />
                <div className="text-center">
                  <p className="text-[10px] tracking-[0.4em] text-kohaku uppercase mb-1">{sec.ja}</p>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground tracking-wide">
                    {sec.en}
                  </h2>
                </div>
                <div className="flex-1 h-px bg-kasshoku/15" />
              </div>
              <p className="text-center text-foreground-soft font-light text-sm max-w-lg mx-auto mb-6 leading-relaxed">
                {sec.description}
              </p>
              {renderSectionBody(sec)}
            </section>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}
