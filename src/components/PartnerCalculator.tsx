'use client';

import { useState } from 'react';
import { commissionRate, projectValue } from '../content/partners';
import type { Locale } from '../i18n/config';
import { formatMoney } from '../i18n/format';
import type { Dictionary } from '../i18n/types';
import Button from './Button';
import styles from './PartnerCalculator.module.css';

interface Props {
  locale: Locale;
  t: Dictionary['partners']['calculator'];
}

export default function PartnerCalculator({ locale, t }: Props) {
  const range = projectValue[locale];
  const [value, setValue] = useState(range.initial);
  const money = (amount: number) => formatMoney(locale, amount);
  return (
    <div className={styles.calculator}>
      <label htmlFor="proyecto-valor">{t.value}</label>
      <input
        type="range"
        id="proyecto-valor"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-valuetext={money(value)}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <p className={styles.limits}>
        <span>{money(range.min)}</span>
        <span>{money(range.max)}</span>
      </p>
      <dl>
        <div>
          <dt>{t.projectValue}</dt>
          <dd>{money(value)}</dd>
        </div>
        <div>
          <dt>{t.estimate}</dt>
          <dd className={styles.commission}>{money(value * commissionRate)}</dd>
        </div>
      </dl>
      <Button href="#registro">{t.action}</Button>
    </div>
  );
}
