import Header from '../Components/Global/Header';
import SEO from '../Components/Global/SEO';
import { answers, guidePath, guideTitle, guideSummary, guideSchema } from '../auctionGuide';

export default function AuctionGuidePage() {
  return (
    <>
      <SEO title={guideTitle} description={guideSummary} canonicalPath={guidePath} structuredData={guideSchema} />
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-12 text-[var(--color-brand-primary)]">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{guideTitle}</h1>
        <p className="mt-4 mb-8 text-lg leading-relaxed text-slate-600">{guideSummary}</p>
        {answers.map(({ id, question, answer, link, label }) => (
          <section key={id} id={id} className="scroll-mt-24 border-t border-slate-200 py-7">
            <h2 className="text-xl font-bold">{question}</h2>
            <p className="my-3 leading-7 text-slate-700">{answer}</p>
            <a className="font-semibold underline underline-offset-4" href={link}>{label}</a>
          </section>
        ))}
      </main>
    </>
  );
}
