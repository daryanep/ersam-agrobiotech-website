import { AnimatePresence } from 'motion/react';
import { useMemo, useState } from 'react';
import { CarouselDepth } from '../components/CarouselDepth';
import { LetterPortal } from '../components/LetterPortal';
import {
  ProductCardPreview,
  ProductExpandedOverlay,
} from '../components/ProductCardContent';
import { RevealMask } from '../components/RevealMask';
import { TapPillTabs } from '../components/TapPillTabs';
import {
  PRODUCTS_DATA,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

type FilterValue = 'all' | ProductCategory;

export default function ProductsPage() {
  const { t } = useLanguage();
  useDocumentMeta(
    t.meta.pages.products.title,
    t.meta.pages.products.description
  );

  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedState, setSelectedState] = useState<{
    product: ProductItem;
    source: 'catalog-carousel' | 'catalog-grid';
  } | null>(null);
  const [hoveredGridId, setHoveredGridId] = useState<string | null>(null);

  const filterOptions: Array<{ value: FilterValue; label: string }> = [
    { value: 'all', label: t.products.filters.all },
    { value: 'plant', label: t.products.filters.plant },
    { value: 'seaweed', label: t.products.filters.seaweed },
  ];

  const filteredProducts = useMemo(
    () =>
      filter === 'all'
        ? PRODUCTS_DATA
        : PRODUCTS_DATA.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <div className="pb-20 pt-12 sm:pt-16 lg:pb-24">
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-medium text-accent-text">
          {t.products.heroKicker}
        </p>
        <LetterPortal
          text={t.products.heroTitle}
          as="h1"
          className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-ink"
        />
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
          {t.products.heroSubtitle}
        </p>

        {/* Filter pill glide */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="overflow-x-auto pb-1">
            <TapPillTabs<FilterValue>
              options={filterOptions}
              value={filter}
              onChange={setFilter}
              layoutId="product-filter-pill"
              ariaLabel={t.products.filterAriaLabel}
            />
          </div>
          <p className="text-sm text-ink-subtle tabular-nums whitespace-nowrap">
            {filteredProducts.length} {t.products.resultsLabel}
          </p>
        </div>
      </section>

      {/* Depth Carousel */}
      <section className="mt-6">
        {filteredProducts.length > 0 ? (
          <CarouselDepth
            key={filter}
            items={filteredProducts}
            ariaLabel={t.products.heroTitle}
            initialIndex={filteredProducts.length > 2 ? 1 : 0}
            renderItem={(product, isActive) => (
              <ProductCardPreview
                product={product}
                layoutIdPrefix="catalog-carousel"
                isActive={isActive}
                onSelect={() =>
                  setSelectedState({ product, source: 'catalog-carousel' })
                }
              />
            )}
          />
        ) : (
          <div className="mx-auto max-w-6xl px-5 py-16 text-center text-ink-muted sm:px-8">
            {t.products.emptyState}
          </div>
        )}
      </section>

      {/* Quick Grid Index with Stage the focus & Expand same element */}
      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <RevealMask>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {t.products.featuredGridTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              {t.products.featuredGridSubtitle}
            </p>
          </div>
        </RevealMask>

        <div
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setHoveredGridId(null)}
        >
          {filteredProducts.map((product) => {
            const isDimmed =
              hoveredGridId !== null && hoveredGridId !== product.id;
            return (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredGridId(product.id)}
                onClick={() =>
                  setSelectedState({ product, source: 'catalog-grid' })
                }
                className={`h-full cursor-pointer transition-all duration-300 ${
                  isDimmed ? 'opacity-45 scale-[0.985]' : 'opacity-100 scale-100'
                }`}
              >
                <ProductCardPreview
                  product={product}
                  layoutIdPrefix="catalog-grid"
                  onSelect={() =>
                    setSelectedState({ product, source: 'catalog-grid' })
                  }
                />
              </div>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selectedState && (
          <ProductExpandedOverlay
            product={selectedState.product}
            layoutIdPrefix={selectedState.source}
            onClose={() => setSelectedState(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
