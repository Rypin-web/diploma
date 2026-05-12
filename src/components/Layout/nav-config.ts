export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Услуги', href: '#services' },
  { label: 'Кейс', href: '/case' },
  { label: 'Процесс', href: '#process' },
  { label: 'Обо мне', href: '#about' },
];