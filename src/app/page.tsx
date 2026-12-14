import { Hero } from '@/components/home/Hero';
import { BrowseRange } from '@/components/home/BrowseRange';
import { OurProducts } from '@/components/home/OurProducts';
import { Rooms } from '@/components/home/Rooms';
import { Gallery } from '@/components/home/Gallery';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrowseRange />
      <OurProducts />
      <Rooms />
      <Gallery />
    </>
  );
}
