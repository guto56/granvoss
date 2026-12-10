import { HeroCinema } from '@/components/home/HeroCinema';
import { Marquee } from '@/components/home/Marquee';
import { Collections } from '@/components/home/Collections';
import { Featured } from '@/components/home/Featured';
import { Anatomy3D } from '@/components/home/Anatomy3D';
import { PyramidSection } from '@/components/home/PyramidSection';
import { Provenance } from '@/components/home/Provenance';
import { HowToBuy } from '@/components/home/HowToBuy';
import { FaqTeaser } from '@/components/home/FaqTeaser';
import { Closing } from '@/components/home/Closing';

export default function Home() {
  return (
    <>
      <HeroCinema />
      <Marquee />
      <Collections />
      <Featured />
      <Anatomy3D />
      <PyramidSection />
      <Provenance />
      <HowToBuy />
      <FaqTeaser />
      <Closing />
    </>
  );
}
