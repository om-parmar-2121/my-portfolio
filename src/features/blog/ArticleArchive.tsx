"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type Post } from "@/data/posts";
import styles from "./blog.module.css";

export function ArticleArchive({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const term = query.trim().toLowerCase();
  const categories = Array.from(new Set(posts.map(post => post.category)));
  const matches = posts.filter(post => (!category || post.category === category) &&
    [post.title, post.excerpt, post.category].some(value => value.toLowerCase().includes(term)));

  return (
    <>
      <div className="editorial-filters">
        <label><span>Search articles</span><input type="search" className="ui-field" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label><span>Category</span><select className={`ui-field ${styles.select}`} value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(item => <option key={item}>{item}</option>)}
        </select></label>
      </div>
      <p role="status" className={styles.meta}>{matches.length ? `${matches.length} ${matches.length === 1 ? "article" : "articles"}` : "No articles match your search."}</p>
      <ul className={styles.index}>
        {matches.map(post => (
          <li key={post.slug}>
            <p className={styles.meta}>{post.category} · <time dateTime={post.date}>{formatPostDate(post.date)}</time></p>
            <h2><Link href={"/blog/" + post.slug}>{post.title} <ArrowUpRight size={20} aria-hidden="true" /></Link></h2>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
