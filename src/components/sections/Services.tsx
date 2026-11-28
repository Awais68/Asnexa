import { chatbotVsRag } from "@/content/services";
import { photo } from "@/lib/photos";
import { Photo, PhotoCredit } from "@/components/Photo";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  const bg = photo("service-mcp-integrations");
  const rag = photo("chat-vs-rag");
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="on-dark relative isolate overflow-hidden bg-[#120a22] py-20 text-white sm:py-28"
    >
      {bg && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
          <Photo photo={bg} sizes="100vw" alt="" />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120a22] via-[#120a22]/85 to-[#120a22]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            tone="light"
            title={
              <>
                What we build, and what we <em className="text-lilac-2">put AI to work on.</em>
              </>
            }
          />
          <p className="text-lg leading-relaxed text-white/75">
            Applied AI comes first: agents and assistants that take real work off your team. Web and mobile engineering
            backs it up, so those agents live inside products people actually use.
          </p>
        </div>

        <div className="mt-14">
          <ServiceShowcase />
        </div>

        <div className="relative isolate mt-16 overflow-hidden rounded-[2rem] ring-1 ring-white/10">
          {rag && (
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Photo photo={rag} sizes="(min-width: 1280px) 1216px, 100vw" alt="" />
            </div>
          )}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120a22]/95 via-[#120a22]/85 to-[#120a22]/70" />
          <div className="grid gap-8 p-7 sm:p-10 md:grid-cols-[0.9fr_1fr_1fr] md:gap-10 lg:p-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lilac-2">Plain answer</p>
              <h3 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">
                Chatbot or <em>RAG chatbot?</em>
              </h3>
            </div>
            <div className="border-t border-white/20 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-semibold text-white">Chatbot</p>
              <p className="mt-2 leading-relaxed text-white/75">{chatbotVsRag.chatbot}</p>
            </div>
            <div className="border-t border-white/20 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-semibold text-white">RAG chatbot</p>
              <p className="mt-2 leading-relaxed text-white/75">{chatbotVsRag.rag}</p>
            </div>
          </div>
          {rag && <PhotoCredit photo={rag} className="absolute bottom-3 right-5 text-[0.65rem] text-white/45" />}
        </div>
      </div>
    </section>
  );
}
