import { Applications, DiagramLink, Label, Photo } from "./Content";

export function Enterprise() {
  return (
    <section id="enterprise" className="kiq-wrap kiq-section">
      <Label>Enterprise intelligence</Label>
      <h2>
        How is your business <em>changing?</em>
      </h2>
      <div className="kiq-columns">
        <div>
          <p>
            Enterprises continuously generate and receive signals across
            operations, customers, markets, supply chains and the outside world.
            Most can report what happened. Few can identify what is emerging or
            assess whether the evidence behind a conclusion is sufficient to
            support action.
          </p>
          <p>
            KinesisIQ connects these signals in real time. Together, KinesisIQ
            and Aporia turn fragmented information into governed predictive
            intelligence.
          </p>
        </div>
        <div>
          <p>
            Business intelligence and dashboards remain valuable for reporting,
            monitoring and understanding performance. KinesisIQ addresses a
            complementary question. What is changing across the system, and what
            might it mean?
          </p>
          <p>
            A delay at one warehouse may look routine until you see the same
            change in supplier lead times and customer orders. KinesisIQ
            identifies how these patterns develop and what may happen next.
          </p>
          <DiagramLink file="comparison">
            Compare KinesisIQ with traditional BI
          </DiagramLink>
        </div>
      </div>
      <div className="kiq-split kiq-use">
        <div>
          <Photo scene="enterprise" />
          <DiagramLink file="enterprise-system">
            View the enterprise architecture
          </DiagramLink>
        </div>
        <div>
          <Label>Enterprise applications</Label>
          <Applications
            rows={[
              [
                "Operations and supply chains",
                "Compare order volumes, delivery times and inventory to spot emerging bottlenecks and see which sites may feel the pressure next.",
              ],
              [
                "Financial and business performance",
                "Connect transaction patterns, operating costs and market conditions to investigate changes that could affect performance.",
              ],
              [
                "Manufacturing and industrial systems",
                "Compare equipment readings with production activity and external conditions to identify where output may come under pressure.",
              ],
              [
                "Customers and markets",
                "Look for shifts in customer behaviour across sales, service requests and market signals to anticipate changing demand.",
              ],
              [
                "Enterprise risk and planning",
                "Track risks and opportunities across teams. Decide where to investigate, direct resources or adjust a plan as conditions change.",
              ],
            ]}
          />
        </div>
      </div>
      <div className="kiq-quote">
        <h3>From reactive reporting to earlier awareness</h3>
        <div>
          <p>
            The question and operating environment determine which sources to
            integrate and which indicators to track. KinesisIQ uses information
            from existing systems and dashboards to identify emerging patterns,
            trajectories, risks and opportunities across the organization.
          </p>
          <p>
            With a shared view of changing conditions, teams can recognize risks
            earlier, direct attention and resources where they matter most, and
            adapt strategic and operational decisions as new evidence arrives.
          </p>
        </div>
      </div>
    </section>
  );
}
