import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import Button from '../Button';
import Message from '../Message';

interface Props {
  locale: Locale;
}

export default function ThanksPage({ locale }: Props) {
  const t = getDictionary(locale).thanks;
  return (
    <Message title={t.title} text={t.text} figure="mensaje">
      <Button href={routes.home[locale]}>{t.home}</Button>
      <Button href={routes.services[locale]} variant="ghost">{t.services}</Button>
    </Message>
  );
}
