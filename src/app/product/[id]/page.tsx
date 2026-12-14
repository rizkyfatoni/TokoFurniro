import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductHero } from '@/components/product/ProductHero';
import { ProductTabs } from '@/components/product/ProductTabs';
import { categoryLabel, getProduct, productDetails, relatedProducts } from '@/lib/catalog';
import { products } from '@/lib/data';

type Params = { params: Promise<{ id: string }> };

// one static page per product (static export)
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).id);
  return product ? { title: product.name, description: `${product.name} – ${product.description}` } : {};
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  const details = productDetails(product);
  const related = relatedProducts(product);

  return (
    <>
      <Breadcrumbs
        trail={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/shop' },
        ]}
        current={product.name}
      />
      <ProductHero product={product} details={details} category={categoryLabel(product)} />
      <ProductTabs details={details} name={product.name} />

      <section className="border-t border-[#d9d9d9]" aria-labelledby="related-title">
        <div className="container-page pt-12 pb-16 lg:pt-[3.4375rem] lg:pb-[5.75rem]">
          <h2 id="related-title" className="mb-0 text-center text-[1.75rem] font-medium text-black sm:text-4xl">
            Related Products
          </h2>
          <ul className="mx-auto mt-6 mb-0 grid max-w-[77.25rem] list-none grid-cols-2 gap-x-3 gap-y-6 ps-0 sm:gap-8 lg:mt-[1.625rem] lg:grid-cols-4 lg:gap-x-5 xl:gap-x-8">
            {related.map((p) => (
              <li key={p.id} className="flex [&>*]:w-full">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center lg:mt-11">
            <Link
              href={`/shop?category=${product.category}`}
              className="btn w-[15.3125rem] font-semibold btn-outline-primary"
            >
              Show More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
