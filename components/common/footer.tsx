'use client';

import { siteConfig } from '@/config/site';
import NextLink from 'next/link';
import { link as linkStyles } from '@nextui-org/theme';
import clsx from 'clsx';
import { Link } from '@nextui-org/link';
import { Divider } from '@nextui-org/divider';
import { Button } from '@nextui-org/button';
import { HeartFilledIcon } from './icons';

const Footer = () => {
  return (
    <footer className="w-full flex flex-col items-center justify-center py-3">
      <Divider className="my-4" />
      <div className="flex items-center justify-between w-full max-w-7xl px-6">
        <nav aria-label="Footer" className="hidden lg:block">
          <ul className="flex gap-4 justify-start ml-2">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <NextLink
                  className={clsx(
                    linkStyles({ color: 'foreground' }),
                    'data-[active=true]:text-primary text-sm data-[active=true]:font-medium'
                  )}
                  color="foreground"
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>
        <p className="flex items-center text-sm">
          © {Math.max(2027, new Date().getFullYear())} Utkarsh Kumar Sahu | Built with{' '}
          <HeartFilledIcon color="#e4e4e7" size={20} />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
