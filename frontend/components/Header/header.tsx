"use client"

import { Button } from "../ui/button";
import Search from "../Search/search";
import Logo from "../Logo/logo";
import { LogIn, ShoppingCart, User } from 'lucide-react';
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { usePathname } from "next/navigation";

export default function Header() {

  const pathname = usePathname()

  const auth = true

  return (
    <header className="mx-10 max-w-full h-16 flex items-center justify-between">
      <Logo />
      <Search />

      {
        auth ? (
          <nav className="flex-none">
            <ul className="flex">
              <li className="mr-1 flex-1">
                <Button>
                  <Avatar size="sm">
                    <AvatarImage src="#" alt="avatar" />
                    <AvatarFallback>
                      <User size={48} strokeWidth={2} />
                    </AvatarFallback>
                  </Avatar>
                  <Link href="/basket">Коричтувач</Link>
                </Button>
              </li>
              <li className="flex-1">
                <Button>
                  <Link href="/basket">Кошик</Link>
                  <ShoppingCart size={48} strokeWidth={3} />
                </Button>
              </li>
            </ul>
          </nav>
        ) : (
          <Button>
            {pathname === '/auth' ? <Link href="/home">Головна</Link> : (<>
              <Link href="/auth">Вхід/Реестрація</Link>
              <LogIn size={48} strokeWidth={3} />
            </>)}
          </Button>
        )
      }

    </header >
  )
}
