import { SkipLink } from "@/components/global/SkipLink";
import { TopBar } from "@/components/global/TopBar";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { MobileActionBar } from "@/components/global/MobileActionBar";
import { Hero } from "@/components/home/Hero";
import { Credibility } from "@/components/home/Credibility";
import { Products } from "@/components/home/Products";
import { Applications } from "@/components/home/Applications";
import { Differentials } from "@/components/home/Differentials";
import { Quality } from "@/components/home/Quality";
import { GroupEsg } from "@/components/home/GroupEsg";
import { DocumentCenter } from "@/components/home/DocumentCenter";
import { SocialProof } from "@/components/home/SocialProof";
import { QuoteSection } from "@/components/home/QuoteSection";
import { homeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <TopBar />
      <Header />
      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Credibility />
        <Products />
        <Applications />
        <Differentials />
        <Quality />
        <GroupEsg />
        <DocumentCenter />
        <SocialProof />
        <QuoteSection />
      </main>
      <Footer />
      <MobileActionBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
