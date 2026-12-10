// Biblioteca única de ícones: Phosphor, peso Light.
import type { IconProps } from '@phosphor-icons/react';
import { Handbag } from '@phosphor-icons/react/dist/ssr/Handbag';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { X } from '@phosphor-icons/react/dist/ssr/X';
import { Plus } from '@phosphor-icons/react/dist/ssr/Plus';
import { Minus } from '@phosphor-icons/react/dist/ssr/Minus';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { InstagramLogo } from '@phosphor-icons/react/dist/ssr/InstagramLogo';
import { Envelope } from '@phosphor-icons/react/dist/ssr/Envelope';
import { Truck } from '@phosphor-icons/react/dist/ssr/Truck';
import { SealCheck } from '@phosphor-icons/react/dist/ssr/SealCheck';
import { Package } from '@phosphor-icons/react/dist/ssr/Package';
import { CreditCard } from '@phosphor-icons/react/dist/ssr/CreditCard';
import { PixLogo } from '@phosphor-icons/react/dist/ssr/PixLogo';
import { Trash } from '@phosphor-icons/react/dist/ssr/Trash';
import { CaretDown } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { SlidersHorizontal } from '@phosphor-icons/react/dist/ssr/SlidersHorizontal';
import { WarningCircle } from '@phosphor-icons/react/dist/ssr/WarningCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { Tag } from '@phosphor-icons/react/dist/ssr/Tag';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { CircleNotch } from '@phosphor-icons/react/dist/ssr/CircleNotch';

const icons = {
  bag: Handbag,
  search: MagnifyingGlass,
  close: X,
  plus: Plus,
  minus: Minus,
  arrow: ArrowRight,
  arrowOut: ArrowUpRight,
  arrowBack: ArrowLeft,
  check: Check,
  whatsapp: WhatsappLogo,
  instagram: InstagramLogo,
  mail: Envelope,
  truck: Truck,
  seal: SealCheck,
  package: Package,
  card: CreditCard,
  pix: PixLogo,
  trash: Trash,
  caret: CaretDown,
  filters: SlidersHorizontal,
  warning: WarningCircle,
  clock: Clock,
  tag: Tag,
  shield: ShieldCheck,
  spinner: CircleNotch,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, size = 20, ...rest }: { name: IconName } & Omit<IconProps, 'weight'>) {
  const C = icons[name];
  return <C size={size} weight="light" aria-hidden focusable={false} {...rest} />;
}
