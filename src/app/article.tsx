import type { getStory } from "@/lib/story";

type Story = Awaited<ReturnType<typeof getStory>>;

export default function Article({ story }: { story: Story }) {
  return (
    <main className="px-5 pb-32 pt-20 md:pt-28">
      <header className="mx-auto max-w-[680px]">
        <h1 className="font-sans text-4xl font-bold leading-tight tracking-tight md:text-5xl">{story.title}</h1>
        <p className="mt-4 font-serif text-xl text-neutral-500 md:text-2xl">{story.subtitle}</p>
        <p className="mt-6 font-sans text-sm text-neutral-500">
          {new Date(story.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
        </p>
        {story.chapters.length > 1 && (
          <nav aria-label="Chapters" className="mt-10 border-y border-neutral-200 py-5 font-sans text-sm">
            <ol className="flex flex-col gap-2">
              {story.chapters.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="text-neutral-600 hover:text-neutral-900">
                    <span className="mr-3 tabular-nums text-neutral-400">{String(i + 1).padStart(2, "0")}</span>
                    {c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </header>
      <article className="story" dangerouslySetInnerHTML={{ __html: story.html }} />
    </main>
  );
}
