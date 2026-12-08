import { describe, expect, it } from "vitest";
import { createPost, getPostsByAuthor, countPostsByAuthor } from "../src/posts.js";
import type { Post } from "../src/posts.js";

// group the main behaviors for creating, filtering, and counting posts.
describe("posts functions", () => {
  // use a small set of posts to check author-specific results.
  const posts: Post[] = [
    {
      id: 1,
      title: "Learning TypeScript",
      body: "Introduction to TypeScript",
      authorId: 1,
      tags: ["typescript"],
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "Learning Git",
      body: "Introduction to Git",
      authorId: 2,
      tags: ["git"],
      createdAt: "2026-01-02T00:00:00.000Z",
    },
    {
      id: 3,
      title: "Advanced JavaScript",
      body: "Understanding JavaScript",
      authorId: 1,
      tags: ["javascript"],
      createdAt: "2026-01-03T00:00:00.000Z",
    },
  ];

  it("creates a post with the provided details", () => {
    // omitted tags default to an empty array.
    const newPost = createPost({
      title: "React Basics",
      body: "Learning React",
      authorId: 1,
    });

    expect(newPost).toMatchObject({
      title: "React Basics",
      body: "Learning React",
      authorId: 1,
      tags: [],
    });

    expect(newPost.id).toBeTypeOf("number");
    expect(newPost.createdAt).toBeDefined();
  });

  it("creates a post with the provided tags", () => {
    const newPost = createPost({
      title: "Web Development",
      body: "Learning web development",
      authorId: 2,
      tags: ["html", "css"],
    });

    expect(newPost.tags).toContain("html");
    expect(newPost.tags).toHaveLength(2);
  });

  it("returns only posts by the selected author", () => {
    // posts from other authors should not appear in the result.
    const result = getPostsByAuthor(posts, 1);

    expect(result).toHaveLength(2);
    expect(result).toContainEqual(posts[0]);
    expect(result).toContainEqual(posts[2]);
  });

  it("returns an empty array when the author has no posts", () => {
    const result = getPostsByAuthor(posts, 99);

    expect(result).toHaveLength(0);
  });

  it("counts posts by the selected author", () => {
    // count both matching posts and exclude the other author's post.
    const result = countPostsByAuthor(posts, 1);

    expect(result).toBeGreaterThan(1);
  });

  it("returns zero when the author has no posts", () => {
    const result = countPostsByAuthor(posts, 99);

    expect(result).toBe(0);
  });
});