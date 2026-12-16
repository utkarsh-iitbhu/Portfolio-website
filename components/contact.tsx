import { Link } from '@nextui-org/link';
import { title } from './common/primitives';
import { siteConfig } from '@/config/site';

const links = [
  { label: 'Email', value: 'utkarsh.bhuiit@gmail.com', href: 'mailto:utkarsh.bhuiit@gmail.com', external: false },
  { label: 'LinkedIn', value: 'utkarshkumarsahu', href: siteConfig.links.discord, external: true },
  { label: 'GitHub', value: 'utkarsh-iitbhu', href: siteConfig.links.github, external: true },
  { label: 'X (Twitter)', value: '@UtkarshKum73665', href: siteConfig.links.twitter, external: true },
];

const Contact = () => (
  <section id="contact" className="flex flex-col gap-8 scroll-mt-24">
    <h2 className={title()}>Contact</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {links.map((l) => (
        <Link
          key={l.label}
          href={l.href}
          isExternal={l.external}
          color="foreground"
          className="rounded-2xl border border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 transition-colors p-5 flex flex-col items-start gap-1"
        >
          <span className="text-sm text-neutral-500 dark:text-neutral-400">{l.label}</span>
          <span className="font-semibold break-all">{l.value}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Contact;
