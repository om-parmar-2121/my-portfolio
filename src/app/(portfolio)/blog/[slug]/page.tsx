import Link from "next/link";
import { notFound } from "next/navigation";
import { profileData } from "@/data/profile";
import { formatPostDate, posts } from "@/data/posts";
import styles from "@/features/blog/blog.module.css";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) return {};
  const metadata = pageMetadata("/blog/" + slug, post.title, post.excerpt);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.date, authors: [profileData.name] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();

  return (
    <div className="site-container editorial-page">
      <article className={styles.article}>
        <Link href="/blog" className={"ui-link " + styles.back}>All articles</Link>
        <p className={styles.meta}>{post.category} · <time dateTime={post.date}>{formatPostDate(post.date)}</time></p>
        <h1 className="editorial-display">{post.title}</h1>
        <p className="editorial-intro">{post.excerpt}</p>
        <p className={`${styles.meta} ${styles.byline}`}>By {profileData.name}</p>
        <div className={styles.body}>{post.content.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        {post.reference && <p className={styles.reference}><a className="ui-link" href={post.reference.url}>{post.reference.title}</a></p>}
      </article>
    </div>
  );
}
