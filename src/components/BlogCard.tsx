import Link from 'next/link'
import type { BlogPost } from '@/data/types'
import AgeTag from './AgeTag'

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border-subtle">
          {/* Cover */}
          <div
            className="h-56 sm:h-72 flex items-end p-8 relative overflow-hidden"
            style={{ backgroundColor: post.coverColor }}
          >
            <div
              className="absolute top-6 right-6 w-40 h-40 rounded-full opacity-20"
              style={{ backgroundColor: post.coverAccent }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full opacity-15"
              style={{ backgroundColor: post.coverAccent }}
            />
            <div className="relative z-10">
              <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
                {post.category}
              </span>
            </div>
          </div>
          <div className="p-7">
            <div className="flex items-center gap-3 text-xs text-text-muted mb-3">
              <span className="font-medium">{post.author}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="font-display font-bold text-ink text-2xl leading-snug mb-3 group-hover:text-coral transition-colors">
              {post.title}
            </h2>
            <p className="text-ink/60 text-sm leading-relaxed line-clamp-2 mb-4">
              {post.excerpt}
            </p>
            {post.ageRanges && (
              <div className="flex flex-wrap gap-1.5">
                {post.ageRanges.map(age => (
                  <AgeTag key={age} age={age} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border-subtle h-full flex flex-col">
        {/* Cover */}
        <div
          className="h-36 flex items-end p-5 relative overflow-hidden"
          style={{ backgroundColor: post.coverColor }}
        >
          <div
            className="absolute top-3 right-3 w-20 h-20 rounded-full opacity-20"
            style={{ backgroundColor: post.coverAccent }}
          />
          <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm relative z-10">
            {post.category}
          </span>
        </div>

        <div className="p-5 flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h3 className="font-display font-bold text-ink text-base leading-snug group-hover:text-coral transition-colors">
            {post.title}
          </h3>
          <p className="text-ink/60 text-sm leading-relaxed line-clamp-2 flex-1">
            {post.excerpt}
          </p>
          {post.ageRanges && post.ageRanges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.ageRanges.slice(0, 2).map(age => (
                <AgeTag key={age} age={age} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
