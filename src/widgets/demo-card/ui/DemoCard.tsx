interface DemoCardProps {
  title: string
  description: string
  category: string
  tags: string[]
  slug: string
  imageUrl: string
  className?: string
}

export function DemoCard({
  title,
  description,
  category,
  tags,
  slug,
  imageUrl,
  className,
}: DemoCardProps) {
  return (
    <div className={className} data-slug={slug} data-category={category} data-image={imageUrl}>
      <p>{title}</p>
      <p>{description}</p>
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  )
}
