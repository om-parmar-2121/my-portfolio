import { posts } from "@/data/posts";
import { ArticleArchive } from "@/features/blog/ArticleArchive";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/blog", "Articles", "Notes on web architecture, interface motion, and bringing an idea to launch.");

export default function BlogPage() {
  return (
    <section className="site-container editorial-page" aria-labelledby="blog-title">
      <h1 className="editorial-display" id="blog-title">Articles</h1>
      <p className="editorial-intro">{metadata.description}</p>
      <ArticleArchive posts={posts} />
    </section>
  );
}
