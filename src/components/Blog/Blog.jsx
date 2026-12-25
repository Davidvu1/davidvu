import React from 'react'
import { Link } from 'react-router-dom'
import './Blog.css'
import Blog_Data from '../../assets/blog_data'

const Blog = () => {
  const getPreviewImage = (post) => {
    if (post.b_gallery_image) return post.b_gallery_image
    if (post.b_image) return post.b_image
    if (Array.isArray(post.b_images)) return post.b_images[0] || null
    if (post.b_images && typeof post.b_images === 'object') {
      return Object.values(post.b_images)[0] || null
    }
    return null
  }

  return (
    <section className="blog-section">
      <div className="blog-inner">
        <div className="blog-header">
          <h2>Latest from my YapSection</h2>
          <p className="blog-subtitle">This is where I will write the bajillion things I learn in tech or document things outside of tech.</p>
        </div>

        <div className="blog-posts">
          {Blog_Data.map((post) => {
            const previewImage = getPreviewImage(post)

            return (
              <Link key={post.b_slug} to={`/blog/${post.b_slug}`} className="blog-post">
                {previewImage && <img src={previewImage} alt="" className="blog-post-image" loading="lazy" />}
                <div className="blog-post-text">
                  <h3 className="blog-post-title">{post.b_title}</h3>
                  <time className="blog-post-date">{post.b_date}</time>
                  <p className="blog-post-excerpt">{post.b_excerpt}</p>
                </div>
              </Link>
            )
          })}
        </div>

        <Link to="/blog" className="blog-view-all">View All Posts</Link>
      </div>
    </section>
  )
}

export default Blog
