import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Insights from "@/components/insights";

export const metadata = {
  title: "Insights & Updates | Pius and Noble Legal Practitioners",
  description: "Insights, explainers and firm news from Pius and Noble Legal Practitioners.",
};

export default function InsightsPage() {
  return (
    <>
      <Nav />
      <main className="pt-24 bg-ink">
        <Insights />
      </main>
      <Footer />
    </>
  );
}
