"use client"

import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="pt-20 pb-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {t.about.title}
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-tight tracking-tight text-foreground sm:text-6xl text-balance">
        {t.about.name}
      </h1>
      <div className="mt-4 flex items-center gap-3">
        <a
          href="https://github.com/akhebert"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Button variant="outline" size="icon-sm">
            <span
              aria-hidden="true"
              className="inline-block"
              style={{
                width: '1rem',
                height: '1rem',
                backgroundColor: 'currentColor',
                maskImage: 'url(/icons/github.svg)',
                WebkitMaskImage: 'url(/icons/github.svg)',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            />
          </Button>
        </a>
        <a
          href="https://linkedin.com/in/koutahebert"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Button variant="outline" size="icon-sm">
            <span
              aria-hidden="true"
              className="inline-block"
              style={{
                width: '1rem',
                height: '1rem',
                backgroundColor: 'currentColor',
                maskImage: 'url(/icons/linkedin.svg)',
                WebkitMaskImage: 'url(/icons/linkedin.svg)',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            />
          </Button>
        </a>
        <a href="mailto:koutahebert@gmail.com" aria-label="Email">
          <Button variant="outline" size="icon-sm">
            <span
              aria-hidden="true"
              className="inline-block"
              style={{
                width: '1rem',
                height: '1rem',
                backgroundColor: 'currentColor',
                maskImage: 'url(/icons/email.svg)',
                WebkitMaskImage: 'url(/icons/email.svg)',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            />
          </Button>
        </a>
      </div>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
        <span dangerouslySetInnerHTML={{ __html: t.about.description }} />
      </p>
    </section>
  )
}
