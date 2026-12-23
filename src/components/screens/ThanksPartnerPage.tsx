import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import Button from '../Button';
import Message from '../Message';

interface Props {
  locale: Locale;
}

export default function ThanksPartnerPage({ locale }: Props) {
  const t = getDictionary(locale).thanksPartner;
  return (
    <Message title={t.title} text={t.text} figure="destello">
      <Button href={routes.home[locale]}>{t.home}</Button>
      <Button href={routes.partners[locale]} variant="ghost">{t.program}</Button>
    </Message>
  );
}
