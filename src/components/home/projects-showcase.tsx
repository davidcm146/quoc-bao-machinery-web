import Link from "next/link"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { SectionHeading } from "@/components/shared/section-heading"
import type { ArticleSummary } from "@/features/articles/schema"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

/** Projects are articles with category PROJECT. TODO: replace with the latest ones from the database. */
const projects: Pick<ArticleSummary, "slug" | "title" | "excerpt">[] = [1, 2, 3].map((n) => ({
  slug: `du-an-${n}`,
  title: `[Tên dự án ${n}]`,
  excerpt: "[Địa điểm · Thiết bị đã lắp đặt]",
}))

export function ProjectsShowcase() {
  return (
    <section aria-labelledby="projects-title" className="bg-surface py-14 md:py-20">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          eyebrow="Dự án tiêu biểu"
          title="Dự án đã thực hiện"
          href="/du-an"
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.slug} data-reveal style={revealDelay(index, 120)}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card">
                <ImagePlaceholder label="Ảnh dự án" className="aspect-video rounded-none" />
                <div className="flex flex-col gap-2 p-5">
                  <h3 className="text-base font-bold">
                    <Link
                      href={routes.project(project.slug)}
                      className="group-hover:text-primary after:absolute after:inset-0"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">{project.excerpt}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
