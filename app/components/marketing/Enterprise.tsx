import { Applications, DiagramLink, Photo } from "./Content";

export function Enterprise() {
  return (
    <section id="enterprise" className="kiq-wrap kiq-section">
      <h2>
        How can businesses <em>anticipate disruptions?</em>
      </h2>
      <div className="kiq-columns">
        <div>
          <p>
            A delay at one warehouse may look routine. If supplier lead times
            also rise and orders start to pile up, a regional shortage may be
            developing.
          </p>
          <p>
            KinesisIQ connects orders, delivery schedules and inventory records
            to forecast which sites may run short first.
          </p>
        </div>
        <div>
          <p>
            Before a team moves inventory, Aporia checks for other explanations.
            A late stock count, for example, could make a well-supplied site
            look empty.
          </p>
          <p>
            Teams can trace a forecast back to the records behind it and decide
            whether to reroute a shipment or verify the count.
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
        <h3>Which data should you connect first?</h3>
        <div>
          <p>
            Start with a decision your team makes regularly. To decide when to
            reorder stock, compare sales, inventory and delivery times from
            your existing systems. Choose indicators that give you enough time
            to respond.
          </p>
        </div>
      </div>
    </section>
  );
}
