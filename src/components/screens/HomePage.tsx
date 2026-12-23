import type { Locale } from '../../i18n/config';
import Closing from '../Closing';
import HomeMotion from '../home/HomeMotion';
import Process from '../home/Process';
import Projects from '../home/Projects';
import Solutions from '../home/Solutions';
import Story from '../home/Story';
import JsonLd from '../JsonLd';
import MainOffer from '../MainOffer';
import Reveal from '../Reveal';

interface Props {
  locale: Locale;
}

export default function HomePage({ locale }: Props) {
  return (
    <>
      <JsonLd locale={locale} />
      <Story locale={locale} />
      <Solutions locale={locale} />
      <Projects locale={locale} />
      <MainOffer locale={locale} />
      <Process locale={locale} />
      <Closing locale={locale} />
      <HomeMotion />
      <Reveal />
    </>
  );
}
