import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { posts } from "@/lib/posts";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import PostGraphic from "@/components/PostGraphic";
import { ArrowRight } from "lucide-react";

export const metadata = pageMeta({
  title: "Insights",
  description:
    "Guides on websites, domains, hosting and automation for South African businesses.",
  path: "/insights",
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Practical Guides & Perspectives"
        title="Technical Insights"
        sub="Practical guides on web infrastructure, IT management, automation pipelines, and building a reliable digital presence in South Africa."
        drawing="guides"
      />

      {/* Posts grid. The newest article takes the full width on large screens. */}
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-[84rem] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className={`group flex flex-col overflow-hidden rounded-2xl border transition-all hover:border-spring-700 hover:shadow-md ${
                i % 2 ? "border-mint-200 bg-mint-50" : "border-onyx-700 bg-onyx-900"
              } ${
                i === 0 ? "sm:col-span-2 lg:grid lg:grid-cols-2 lg:items-center" : ""
              }`}
            >
              <PostGraphic slug={post.slug} decorative />
              <div className={`flex flex-1 flex-col p-5 sm:p-7 ${i === 0 ? "lg:p-10" : ""}`}>
                <div className={`flex flex-wrap items-center gap-x-3 text-sm ${i % 2 ? "text-onyx-700" : "text-onyx-100"}`}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className={`mt-2 font-bold leading-snug ${i % 2 ? "text-onyx-950" : "text-onyx-50"} ${i === 0 ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}>
                  {post.title}
                </h2>
                <p className={`mt-2 text-sm sm:text-base leading-relaxed ${i % 2 ? "text-onyx-700" : "text-onyx-100"}`}>{post.excerpt}</p>
                <span className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold ${i % 2 ? "text-spring-900" : "text-spring-400"}`}>
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <NextStep
        title="Check your own setup"
        text="Whose name is on your domain, website code and logins? The checklist takes twelve answers."
        primary={{ href: "/tools/ownership-checklist", label: "Open the checklist" }}
        secondary={{ href: "/contact", label: "Ask us a question" }}
      />
    </>
  );
}
