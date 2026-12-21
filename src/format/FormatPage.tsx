import { useEffect } from "react";
import { motion, MotionConfig } from "motion/react";
import BackToTop from "../flex/BackToTop";
import SiteNav from "../components/SiteNav";
import ContactSection from "../components/ContactSection";
import SiteFooter from "../components/SiteFooter";
import FormatCursor from "./FormatCursor";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.55, ease: EASE },
};

const INSTA_POSTS = [
  "DPuASbmEooh",
  "DLDI59QoVxT",
  "DKOexELS6WP",
  "DKDfj-FBzWC",
  "DJ7lpP1THPr",
  "DJ6W_eiyGzi",
  "DJtF103y2gv",
  "DIa9NB3yvDS",
  "DIYRtl_SOue",
  "DIXAHcIzSXS",
  "DIW8GoCzRf5",
  "DIW4ySASln6",
  "DIW1JHOy6__",
  "DIWzsQCSDZy",
] as const;

export default function FormatPage() {
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#0a0a0b";
    return () => {
      document.body.style.backgroundColor = prev;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-cursor min-h-screen w-full overflow-x-hidden bg-[#0a0a0b] text-white">
        <FormatCursor />
        <BackToTop />
        <SiteNav active="format" base="/" theme="format" />

        <main className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-12 sm:px-8 sm:pt-20 lg:px-[80px] lg:pt-24">
          {/* Editorial Hero */}
          <motion.section {...fadeUp} className="max-w-[980px]">
            <p className="flex items-center gap-[10px] text-[12px] font-bold uppercase tracking-[2.4px] text-[#a1a1aa]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-white" />
              Brand Case Study · Format
            </p>
            <h1 className="mt-6">
              <img
                src="/assets/format-logo.png"
                alt="FORMAT"
                className="h-auto w-full max-w-[620px] select-none mix-blend-screen"
              />
            </h1>
            <p className="mt-6 max-w-[720px] text-[17px] leading-[28px] text-[#a1a1aa] sm:text-[21px] sm:leading-[32px]">
              Independent Streetwear Clothing Brand — Zero-to-One Validation &amp; Unit Economics.
            </p>
            <div className="mt-7">
              <a
                href="https://www.instagram.com/theformattt/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[100px] border border-white/25 bg-white/10 px-5 py-2.5 text-[14px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0a0a0b]"
              >
                Instagram · @theformattt ↗
              </a>
            </div>
          </motion.section>

          {/* Metadata Summary */}
          <motion.section
            {...fadeUp}
            className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-white/15 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { label: "Founder & Owner", value: "Indrajeet Kumar" },
              { label: "Venture Type", value: "Independent College Apparel Venture" },
              { label: "Role", value: "Brand Strategy, Sourcing, Design & Sales" },
              { label: "Status", value: "Concluded (Strategic Shutdown)" },
            ].map((item) => (
              <div key={item.label} className="bg-[#121215] p-6">
                <p className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#71717a]">
                  {item.label}
                </p>
                <p className="mt-2 text-[15px] font-semibold leading-[22px] text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.section>

          {/* Case Study Body */}
          <div className="mt-14 flex flex-col gap-14 sm:mt-20 sm:gap-16">
            {/* 1. Overview & Concept */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                1. Overview &amp; Concept
              </h2>
              <p className="mt-4 text-[16px] leading-[27px] text-[#b4b4bc]">
                <strong className="font-semibold text-white">Format</strong> was an independent
                clothing brand I founded and operated solo while in college. The goal was to test
                real-world apparel demand, understand unit economics from the ground up, and build a
                streetwear identity without external funding. Operating leanly out of campus, I
                managed every stage of the business—from product sourcing and pricing to direct
                offline sales and customer feedback.
              </p>
            </motion.section>

            {/* 2. Business Model & Unit Economics */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                2. Business Model &amp; Unit Economics
              </h2>
              <p className="mt-4 text-[16px] leading-[27px] text-[#b4b4bc]">
                Instead of burning capital on heavy upfront marketing or a complex e-commerce setup
                before validating the product, Format ran on an{" "}
                <strong className="font-semibold text-white">
                  offline-first, direct-to-consumer (D2C)
                </strong>{" "}
                model.
              </p>
              <div className="mt-6 overflow-hidden rounded-[20px] border border-white/15 bg-[#121215]">
                <table className="w-full text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/[0.06]">
                      <th className="px-5 py-3.5 text-[12px] font-bold uppercase tracking-[1.4px] text-white">
                        Metric
                      </th>
                      <th className="px-5 py-3.5 text-[12px] font-bold uppercase tracking-[1.4px] text-white">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {[
                      ["Core Product", "T-shirts"],
                      ["Volume Sold", "~45 units (offline)"],
                      ["Unit Cost (Sourcing)", "₹500 – ₹600 per unit"],
                      ["Selling Price", "₹800 – ₹900 per unit"],
                      ["Gross Margin per Unit", "~₹250 – ₹300 (~33% margin)"],
                      ["Total Revenue", "~₹20,000 – ₹40,000"],
                    ].map(([metric, detail]) => (
                      <tr key={metric}>
                        <td className="px-5 py-3.5 font-semibold text-white">{metric}</td>
                        <td className="px-5 py-3.5 text-[#b4b4bc]">{detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>

            {/* 3. Execution & Traction */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                3. Execution &amp; Traction
              </h2>
              <ul className="mt-4 flex flex-col gap-3 text-[16px] leading-[26px] text-[#b4b4bc]">
                <li>
                  <strong className="font-semibold text-white">Zero-to-One Validation:</strong>{" "}
                  Leveraged campus networks and direct word-of-mouth to move roughly 45 t-shirts
                  offline, proving that peers were willing to pay ₹800–₹900 for the product.
                </li>
                <li>
                  <strong className="font-semibold text-white">Lean Operations:</strong> Handled
                  sourcing, inventory management, and fulfillment personally, keeping overhead near
                  zero.
                </li>
                <li>
                  <strong className="font-semibold text-white">Pricing Discipline:</strong>{" "}
                  Maintained healthy unit margins of roughly ₹300 per shirt, ensuring every offline
                  sale was profitable rather than relying on heavy discounting.
                </li>
              </ul>
            </motion.section>

            {/* 4. The Challenge: Scaling Online */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                4. The Challenge: Scaling Online
              </h2>
              <p className="mt-4 text-[16px] leading-[27px] text-[#b4b4bc]">
                After validating the product offline, the natural next step was expanding Format
                into an online brand. However, transitioning from campus sales to e-commerce
                introduced a completely different set of capital requirements:
              </p>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-[26px] text-[#b4b4bc]">
                <li>Paid customer acquisition (Meta and Instagram ads)</li>
                <li>Website infrastructure, payment gateways, and shipping logistics</li>
                <li>Higher inventory buffers to cover returns, exchanges, and sizing spreads</li>
              </ul>
              <p className="mt-4 text-[16px] leading-[27px] text-[#b4b4bc]">
                With limited bootstrapped capital as a student, attempting to force online growth
                meant risking a complete cash-out before hitting sustainable acquisition costs.
              </p>
            </motion.section>

            {/* 5. Outcome & Strategic Closure */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                5. Outcome &amp; Strategic Closure
              </h2>
              <div className="mt-5 rounded-r-[16px] border-l-4 border-white bg-white/[0.06] px-6 py-5 text-[16px] leading-[26px] text-[#e4e4e7]">
                <strong className="font-semibold text-white">Disciplined Exit:</strong> Rather than
                stretching thin or taking on unsustainable debt, I made the strategic decision to
                close Format while it was still cash-positive on an offline basis.
              </div>
            </motion.section>

            {/* 6. Key Takeaways */}
            <motion.section {...fadeUp} className="max-w-[820px]">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                6. Key Takeaways
              </h2>
              <ul className="mt-4 flex flex-col gap-3 text-[16px] leading-[26px] text-[#b4b4bc]">
                <li>
                  <strong className="font-semibold text-white">Offline Validation First:</strong>{" "}
                  Selling ~45 units face-to-face gave me unfiltered feedback on fit, fabric quality,
                  and price sensitivity that analytics alone rarely reveal.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Unit Economics Over Vanity Metrics:
                  </strong>{" "}
                  Healthy margins per unit matter far more than chasing top-line sales—especially
                  when scaling into paid digital channels.
                </li>
                <li>
                  <strong className="font-semibold text-white">Knowing When to Pivot or Pause:</strong>{" "}
                  Shutting down early to preserve capital wasn&apos;t a failure; it was a
                  risk-management decision grounded in real financial constraints.
                </li>
                <li>
                  <strong className="font-semibold text-white">End-to-End Ownership:</strong>{" "}
                  Running Format gave me hands-on experience in merchandising, customer psychology,
                  pricing, and brand positioning—skills that directly inform how I approach product
                  design, UI/UX, and brand operations.
                </li>
              </ul>
            </motion.section>
          </div>

          {/* Instagram Posts Section Heading */}
          <motion.div {...fadeUp} className="mt-20 sm:mt-24">
            <p className="text-[12px] font-bold uppercase tracking-[2px] text-[#71717a]">
              Archive · @theformattt
            </p>
            <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-white sm:text-[36px]">
              Brand Posts
            </h2>
          </motion.div>

          {/* Individual Instagram Posts (14 posts, newest first) */}
          <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INSTA_POSTS.map((code, idx) => (
              <motion.article
                key={code}
                {...fadeUp}
                className="flex flex-col overflow-hidden rounded-[22px] border border-white/15 bg-white shadow-[0_20px_50px_-14px_rgba(0,0,0,0.7)]"
              >
                <iframe
                  src={`https://www.instagram.com/p/${code}/embed/`}
                  title={`Format Instagram post ${idx + 1}`}
                  className="h-[520px] w-full border-0"
                  loading="lazy"
                  scrolling="no"
                />
              </motion.article>
            ))}
          </section>
          <p className="mt-4 text-[13px] text-[#71717a]">
            If any post doesn&apos;t load in your browser, view all posts directly on{" "}
            <a
              href="https://www.instagram.com/theformattt/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-[#d4d4d8]"
            >
              @theformattt ↗
            </a>
            .
          </p>

          <div className="mt-16 flex flex-col gap-12 sm:mt-24">
            <div>
              <a
                href="/"
                className="inline-flex items-center rounded-[100px] border border-white/20 bg-white px-[22px] py-[13px] text-[15px] font-bold text-[#0a0a0b] transition-colors hover:bg-[#e4e4e7]"
              >
                ← Back to portfolio
              </a>
            </div>
            <ContactSection theme="format" />
          </div>
        </main>

        <SiteFooter theme="format" />
      </div>
    </MotionConfig>
  );
}
