"use client";
import * as React from "react";
import CustomButton from "../CustomButton";
import Link from "next/link";


export const NavigationSection = () => {
  return (
    <nav className="flex gap-6 items-center flex-col lg:flex-row lg:flex-wrap lg:justify-center self-stretch my-auto text-lg lg:text-xl leading-none text-center text-white max-lg:mt-10 max-lg:max-w-full">
      <Link href="/#hero">
        Home
      </Link>
      <Link href="/#my-work">
        My Work
      </Link>
      <Link href="/#experience">
        Experience
      </Link>
      <Link href="/#about">
        About
      </Link>
      <Link href="/photography">
        Photography
      </Link>
      <Link href="/#contact">
        <CustomButton
              title="Contact"
              btnType="button"
              containerStyles="text-black font-medium rounded-sm bg-accent hover:bg-accent-light transition-colors min-w-[130px] py-3"
        />
      </Link>
    </nav>
  );
};
