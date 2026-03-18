import type { Metadata } from 'next'
import { posts } from '@/data/posts'
import BlogCard from '@/components/BlogCard'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Neighborhood guides, honest recommendations, and resources for Lakeview moms.',
}

export default function BlogPage() {
  const featuredPost = posts.find(p => p.featured)
  const rest = posts.filter(p => !p.featured)

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14">
          <p className="text-plum font-semibold text-sm uppercase tracking-widest mb-2">Lakeview Littles</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink mb-3">
            The Blog
          </h1>
          <p className="text-text-muted text-lg max-w-xl">
            Neighborhood-specific guides, honest reviews, and resources for raising kids in Lakeview.
            No SEO fluff — just what actually matters.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featuredPost && (
        <section className="bg-surface py-12 border-b border-border-subtle">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-5">Featured Post</p>
            <div className="max-w-2xl">
              <BlogCard post={featuredPost} featured />
            </div>
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12">
        <h2 className="font-display font-bold text-2xl text-ink mb-7">All Posts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map(post => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-ink text-white py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <h3 className="font-display font-bold text-3xl mb-3">New posts, straight to your inbox</h3>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            New neighborhood guides drop regularly. Subscribe and you won&apos;t miss them.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-2xl border border-white/10 focus:outline-none focus:border-coral transition-colors text-sm"
            />
            <button
              type="submit"
              className="bg-coral text-white font-semibold px-6 py-3 rounded-2xl hover:bg-red-500 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
