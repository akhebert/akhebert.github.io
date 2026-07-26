"use client"

import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "@/components/sections/section-heading"

export function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-16">
      <SectionHeading>{t.experience.heading}</SectionHeading>
      <ul className="space-y-8">
        {t.experience.items.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="flex flex-col gap-2 sm:flex-row sm:gap-6"
          >
            <div className="flex-1">
              <h3 className="font-medium text-foreground">
                {item.role}
                <span className="italic text-muted-foreground"> · {item.company}</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
                <span dangerouslySetInnerHTML={{ __html: item.description }} />
              </p>
            </div>
            <div className="sm:ml-auto sm:w-40 sm:shrink-0 sm:text-right">
              <span className="block font-mono text-sm text-muted-foreground">
                {item.period}
              </span>
              <span className="block italic font-mono text-xs text-muted-foreground">
                {item.location}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
