import Image from 'next/image';
import Link from 'next/link';
import { SignedIn, UserButton } from '@clerk/nextjs';
import MobileNav from './MobileNav';

const Navbar = () => {
  return (
    <nav className="flex-between fixed z-50 w-full bg-bgc-1 px-6 py-4 lg:px-10">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/icons/Logo_u.svg"
          alt="Logo"
          width={120}
          height={40}
          className="w-14 h-auto"
        />
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          Horizon
        </p>
      </Link>

      <div className='flex-between gap-5'>
      <SignedIn>
      <UserButton />
      </SignedIn>
        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
