import {
  Squares2X2Icon, Cog6ToothIcon, CubeIcon, UsersIcon, CurrencyDollarIcon, EnvelopeIcon, PhoneIcon,
  MapPinIcon, ChatBubbleLeftRightIcon, ShieldCheckIcon, GlobeAltIcon, SparklesIcon, EyeIcon, TagIcon,
  ComputerDesktopIcon, SpeakerWaveIcon, HomeIcon, TrophyIcon, BoltIcon, ArrowRightOnRectangleIcon,
  ClockIcon, DevicePhoneMobileIcon, MagnifyingGlassIcon, CheckCircleIcon, CheckIcon, BellIcon, StarIcon,
  ChartBarIcon, ChevronRightIcon, HeartIcon, UserIcon, ShoppingBagIcon,
} from '@heroicons/react/24/outline';

// بديل لخط الأيقونات القديم (icon-*): بياخد نفس الأسماء ويرسم أيقونة Heroicons حقيقية
const ICONS = {
  'layout-dashboard': Squares2X2Icon, 'grid-3x3': Squares2X2Icon, grid_view: Squares2X2Icon,
  settings: Cog6ToothIcon, package: CubeIcon, users: UsersIcon, 'dollar-sign': CurrencyDollarIcon, 'credit-card': CurrencyDollarIcon,
  mail: EnvelopeIcon, 'mail-plus': EnvelopeIcon, phone: PhoneIcon, 'map-pin': MapPinIcon,
  'message-circle': ChatBubbleLeftRightIcon, 'shield-check': ShieldCheckIcon, leaf: GlobeAltIcon,
  gem: SparklesIcon, glasses: EyeIcon, shirt: TagIcon, footprints: TagIcon, checkroom: TagIcon,
  directions_walk: TagIcon, laptop: ComputerDesktopIcon, headphones: SpeakerWaveIcon, home: HomeIcon,
  fitness_center: TrophyIcon, zap: BoltIcon, 'log-out': ArrowRightOnRectangleIcon, watch: ClockIcon,
  history: ClockIcon, smartphone: DevicePhoneMobileIcon, search: MagnifyingGlassIcon,
  'check-circle': CheckCircleIcon, check: CheckIcon, bell: BellIcon, star: StarIcon,
  'chart-bar': ChartBarIcon, 'chevron-right': ChevronRightIcon, heart: HeartIcon, user: UserIcon,
  'shopping-bag': ShoppingBagIcon,
};

const Icon = ({ name, className = 'w-5 h-5' }) => {
  const Component = ICONS[name] || TagIcon;
  // سهم "التالي" بيتقلب في العربي
  const flip = name === 'chevron-right' ? ' rtl:rotate-180' : '';
  return <Component className={`${className}${flip}`} aria-hidden="true" />;
};

export default Icon;
