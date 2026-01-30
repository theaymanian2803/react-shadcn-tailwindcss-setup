import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingBag, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'

const Navbar = () => {
  const navLinks = ['Home', 'Shop', 'Blog', 'About', 'Contact']

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tighter uppercase text-stone-900">
          Furniflow TNC
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          {navLinks.map((item) => (
            <Link
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="relative py-1 hover:text-stone-950 transition-colors uppercase tracking-wide after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-stone-950 after:transition-all after:duration-300 hover:after:w-full">
              {item}
            </Link>
          ))}
        </nav>

        {/* Actions & Mobile Menu */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-stone-100 text-stone-600 hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>

          {/* Cart Icon */}
          <Button
            variant="ghost"
            size="icon"
            className="relative rounded-full hover:bg-stone-100 text-stone-600">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </Button>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full text-stone-900">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[300px] sm:w-[350px] flex flex-col justify-between p-6">
                {/* 1. Mobile Header */}
                <div>
                  <SheetHeader className="mb-8 text-left">
                    <SheetTitle className="text-xl font-bold uppercase tracking-tighter">
                      Furniflow TNC
                    </SheetTitle>
                  </SheetHeader>

                  {/* 2. Main Navigation Links */}
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map((item) => (
                      <SheetClose asChild key={item}>
                        <Link
                          to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                          className="group flex items-center justify-between rounded-lg px-4 py-3 text-lg font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-all">
                          {item}
                          {/* Arrow Icon on Hover */}
                          <span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                            →
                          </span>
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                </div>

                {/* 3. Mobile Footer / Extra Info */}
                <div className="space-y-6">
                  <Separator />

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                    <Button className="w-full bg-stone-900 text-white hover:bg-stone-800">
                      Sign Up
                    </Button>
                  </div>

                  {/* Socials & Contact */}
                  <div className="flex flex-col gap-4 text-sm text-stone-500">
                    <p>17201, Safi, Morocco</p>
                    <div className="flex gap-4">
                      <Facebook className="h-5 w-5 cursor-pointer hover:text-stone-900" />
                      <Instagram className="h-5 w-5 cursor-pointer hover:text-stone-900" />
                      <Twitter className="h-5 w-5 cursor-pointer hover:text-stone-900" />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
