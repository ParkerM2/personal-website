import { createFileRoute } from "@tanstack/react-router"
import { BlogPostPage } from "@/pages/blog-post"
import { siteConfig } from "@/shared/config/site"
import articlesData from "@/shared/data/articles.json"
import type { Article } from "@/entities/article/model/types"

const articles = articlesData as Article[]

export const Route = createFileRoute("/blog/$postSlug")({
  component: BlogPostPage,
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.postSlug)
    return { article }
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article
    const title = article
      ? `${article.title} | ${siteConfig.name}`
      : `Blog Post | ${siteConfig.name}`
    const description = article?.description ?? `An article by ${siteConfig.name}.`
    const url = article
      ? `${siteConfig.url}/blog/${article.slug}`
      : `${siteConfig.url}/blog`

    const articleJsonLd = article
      ? JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          url,
          datePublished: article.date,
          author: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
          },
          publisher: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
          },
        })
      : null

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      scripts: articleJsonLd
        ? [{ type: "application/ld+json", children: articleJsonLd }]
        : [],
    }
  },
})
