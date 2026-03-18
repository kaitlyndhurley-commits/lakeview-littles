import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { posts } from '@/data/posts'
import AgeTag from '@/components/AgeTag'
import BlogCard from '@/components/BlogCard'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = posts.find(p => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

// Minimal markdown-to-HTML renderer for the blog content
function renderContent(content: string): string {
  return content
    .trim()
    .split('\n')
    .map(line => {
      if (line.startsWith('# '))   return `<h1>${line.slice(2)}</h1>`
      if (line.startsWith('## '))  return `<h2>${line.slice(3)}</h2>`
      if (line.startsWith('### ')) return `<h3>${line.slice(4)}</h3>`
      if (line.startsWith('- '))   return `<li>${line.slice(2)}</li>`
      if (line.startsWith('**') && line.endsWith('**')) {
        return `<p><strong>${line.slice(2, -2)}</strong></p>`
      }
      if (line.trim() === '') return ''
      // Bold inline
      const processed = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      return `<p>${processed}</p>`
    })
    .join('\n')
}

export default function BlogPostPage({ params }: Props) {
  const post = posts.find(p => p.slug === params.slug)
  if (!post) notFound()

  const related = posts.filter(p => p.slug !== post.slug).slice(0, 3)
  const html = renderContent(post.content)

  return (
    <>
      {/* Hero cover */}
      <div
        className="h-56 sm:h-72 relative overflow-hidden"
        style={{ backgroundColor: post.coverColor }}
      >
        <div
          className="absolute top-8 right-12 w-48 h-48 rounded-full opacity-20"
          style={{ backgroundColor: post.coverAccent }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full opacity-15"
          style={{ backgroundColor: post.coverAccent }}
        />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-3xl mx-auto w-full px-5 sm:px-6 pb-8">
            <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
              {post.category}
            </span>
          </div>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-text-muted mb-8">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>·</span>
          <Link href="/blog" className="hover:text-ink transition-colors">Blog</Link>
          <span>·</span>
          <span className="text-ink font-medium truncate">{post.title}</span>
        </div>

        {/* Meta */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-3 text-sm text-text-muted mb-4">
            <span className="font-medium text-ink">{post.author}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          {post.ageRanges && post.ageRanges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.ageRanges.map(age => (
                <AgeTag key={age} age={age} size="md" />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div
          className="prose-lakeview"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-border-subtle">
          <Link
            href="/blog"
            className="text-sm font-semibold text-coral hover:underline"
          >
            ← Back to all posts
          </Link>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-surface py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h3 className="font-display font-bold text-2xl text-ink mb-7">More from the Blog</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(p => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
