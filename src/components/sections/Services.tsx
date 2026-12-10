import { chatbotVsRag } from "@/content/services";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  const bg = photo("service-mcp-integrations");
  const rag = photo("chat-vs-rag");
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="on-dark relative isolate overflow-hidden bg-bg-deep py-20 text-text sm:py-28"
    >
      {bg && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
          <Photo photo={bg} sizes="100vw" alt="" />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg-deep/90" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            tone="light"
            title={
              <>
                What We Build, and What We <em className="text-lilac-2">Put AI to Work On.</em>
              </>
            }
          />
          <p className="text-lg leading-relaxed text-muted">
            Applied AI comes first: agents and assistants that take real work off your team. Web and mobile engineering
            backs it up, so those agents live inside products people actually use.
          </p>
        </div>

        <div className="mt-14">
          <ServiceShowcase />
        </div>

        <div className="relative isolate mt-16 overflow-hidden rounded-[2rem] ring-1 ring-line">
          {rag && (
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Photo photo={rag} sizes="(min-width: 1280px) 1216px, 100vw" alt="" />
            </div>
          )}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-strong" />
          <div className="grid gap-8 p-7 sm:p-10 md:grid-cols-[0.9fr_1fr_1fr] md:gap-10 lg:p-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">Plain answer</p>
              <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-text sm:text-4xl">
                Chatbot or <em className="text-accent-soft">RAG Chatbot?</em>
              </h3>
            </div>
            <div className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-semibold text-text">Chatbot</p>
              <p className="mt-2 leading-relaxed text-muted">{chatbotVsRag.chatbot}</p>
            </div>
            <div className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-semibold text-text">RAG chatbot</p>
              <p className="mt-2 leading-relaxed text-muted">{chatbotVsRag.rag}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
