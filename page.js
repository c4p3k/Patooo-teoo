import { topics } from "@/data/topics";
import TopicView from "@/components/TopicView";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const topic = topics.find((t) => t.slug === params.slug);
  return { title: topic ? `${topic.title} · Patologi FKG` : "Topik tidak ditemukan" };
}

export default function TopicPage({ params }) {
  const index = topics.findIndex((t) => t.slug === params.slug);
  if (index === -1) notFound();
  const topic = topics[index];
  const prev = topics[index - 1] ?? null;
  const next = topics[index + 1] ?? null;

  return <TopicView topic={topic} prev={prev} next={next} />;
}
