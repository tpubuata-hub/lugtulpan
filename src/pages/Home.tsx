import { useRef } from 'react';
import { Hero } from '../components/home/Hero';
import { About } from '../components/home/About';
import { Benefits } from '../components/home/Benefits';
import { CatalogPreview } from '../components/home/CatalogPreview';
import { Trust } from '../components/home/Trust';
import { Partnership } from '../components/home/Partnership';
import { Contacts } from '../components/home/Contacts';
import { useReveals } from '../hooks/useMotion';
import { useMeta } from '../hooks/useMeta';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  useMeta('Луганский тюльпан — тепличные тюльпаны оптом', '«Луганский тюльпан» выращивает тюльпаны в собственных теплицах и продаёт их оптом от 100 штук. Доставки нет. Уточните наличие по телефону или в Telegram.');
  return (
    <div ref={root} className="spring">
      <Hero />
      <About />
      <Benefits />
      <CatalogPreview />
      <Trust />
      <Partnership />
      <Contacts />
    </div>
  );
}
