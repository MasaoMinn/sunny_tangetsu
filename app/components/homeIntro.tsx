"use client";

import { useLanguage } from "./languageProvider";

export default function HomeIntro() {
  const { resource } = useLanguage();

  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {resource.home.title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
        {resource.home.description}
      </p>
    </main>
  );
}

