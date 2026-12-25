import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Blog_Data from '../../assets/blog_data'
import './BlogPage.css'

const BlogPage = () => {
  const [sortOrder, setSortOrder] = useState('newest')

  const sortedPosts = useMemo(() => {
    const posts = [...Blog_Data]
    posts.sort((a, b) => {
      const diff = new Date(a.b_date) - new Date(b.b_date)
      return sortOrder === 'newest' ? -diff : diff
    })
    return posts
  }, [sortOrder])

  return (
    <main className="blog-page">
      <div className="blog-page-inner">
        <div className="blog-page-header">
          <Link to="/" className="blog-page-back">← Back to home</Link>
          <h1>YapSection</h1>
          <p className="blog-page-subtitle">
            This is where I write about the bajillion things I learn in tech or document things outside of it.
          </p>
        </div>

        <div className="blog-page-sort">
          <span className="blog-page-sort-label">Sort by</span>
          <div className="blog-page-sort-options" role="group" aria-label="Sort posts">
            <button
              type="button"
              className={`blog-page-sort-btn ${sortOrder === 'newest' ? 'blog-page-sort-btn--active' : ''}`}
              aria-pressed={sortOrder === 'newest'}
              onClick={() => setSortOrder('newest')}
            >
              Newest
            </button>
            <button
              type="button"
              className={`blog-page-sort-btn ${sortOrder === 'oldest' ? 'blog-page-sort-btn--active' : ''}`}
              aria-pressed={sortOrder === 'oldest'}
              onClick={() => setSortOrder('oldest')}
            >
              Oldest
            </button>
          </div>
        </div>

        <div className="blog-page-list">
          {sortedPosts.map((post) => (
            <Link
              key={post.b_slug}
              to={`/blog/${post.b_slug}`}
              className="blog-page-item"
            >
              <h2 className="blog-page-item-title">{post.b_title}</h2>
              <p className="blog-page-item-meta">
                {post.b_category}, <time>{post.b_date}</time>
              </p>
              <p className="blog-page-item-excerpt">{post.b_excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}

export default BlogPage
