import { useAppSelector } from "../../../shares/storeHooks";
import { dashboardMetrics, portfolioPoints } from "../dashboardData";
import "./DashboardList.css";

export const DashboardList = () => {
  // const { translate } = useAppSelector(state => state.setting);
  const { profile } = useAppSelector((state) => state.profile);
  const name =
    profile?.fullname || profile?.company_name || profile?.name || "";
  // const labelKey: Record<string, string> = {
  //   "Portfolio Capacity": "dashboard_portfolio_capacity",
  //   "Billing Collection": "dashboard_billing_collection",
  //   "Active Work Orders": "dashboard_active_work_orders",
  //   "Amenity Utilization": "dashboard_amenity_utilization",
  // };

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <div className="dashboard-eyebrow">
            Executive overview <span>•</span> Multi-property real estate
            portfolio
          </div>
          <h1>Portfolio Operations & Financial Pulse</h1>
          <p>
            {name
              ? `Welcome back, ${name}.`
              : "Welcome back to your ownership portfolio."}{" "}
            Monitor your properties, residents, and daily operations.
          </p>
        </div>
      </div>

      <section className="dashboard-metrics" aria-label="Portfolio metrics">
        {dashboardMetrics.map((metric) => (
          <article className="dashboard-metric-card" key={metric.label}>
            <div className="metric-card-top">
              <span className="metric-label">{metric.label}</span>
              <span className={`metric-icon metric-icon-${metric.tone}`}>
                <i className={metric.icon} aria-hidden="true" />
              </span>
            </div>
            <div className="metric-value-row">
              <strong>{metric.value}</strong>
              <span>{metric.detail}</span>
            </div>
            {metric.progress !== undefined && (
              <div className="metric-progress-wrap">
                <div className="metric-progress-label">
                  <span>
                    <i className="pi pi-circle-fill" /> {metric.progressLabel}
                  </span>
                  <span>{metric.progress}%</span>
                </div>
                <div className="metric-progress">
                  <span style={{ width: `${metric.progress}%` }} />
                </div>
              </div>
            )}
            {metric.badges && (
              <div className="metric-badges">
                {metric.badges.map((badge) => (
                  <span
                    className={`metric-badge metric-badge-${badge.tone}`}
                    key={badge.label}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            )}
            {metric.label === "Portfolio Capacity" && (
              <div className="metric-footnote">
                <span>
                  1,168
                  <br />
                  <small>Leased</small>
                </span>
                <span>
                  72
                  <br />
                  <small>Vacant</small>
                </span>
                <span>
                  4<br />
                  <small>Projects</small>
                </span>
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="dashboard-chart-card">
        <div className="chart-heading">
          <div>
            <h2>{"Revenue & Utility Collection Breakdown"}</h2>
            <p>
              Aggregated billings versus real-time realized collections across
              portfolio projects
            </p>
          </div>
          <button
            className="chart-more"
            type="button"
            aria-label="More chart options"
          >
            <i className="pi pi-ellipsis-h" />
          </button>
        </div>
        <div className="chart-legend" aria-label="Chart legend">
          <span>
            <i className="legend-electricity" /> Electricity ($242k)
          </span>
          <span>
            <i className="legend-work" /> Work Orders (+$18.4k)
          </span>
          <span>
            <i className="legend-water" /> Water ($86k)
          </span>
          <span>
            <i className="legend-repairs" /> Include Repairs
          </span>
          <span>
            <i className="legend-cam" /> CAM Fees ($142k)
          </span>
          <span>
            <i className="legend-misc" /> Trash &amp; Misc ($24k)
          </span>
        </div>
        <div
          className="portfolio-chart"
          role="img"
          aria-label="Portfolio collection comparison chart"
        >
          <div className="chart-grid-lines">
            <span />
            <span />
            <span />
            <span />
          </div>
          <svg
            className="chart-line"
            viewBox="0 0 1000 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M125 30 C260 55, 335 78, 430 78 S650 84, 760 132"
              fill="none"
              stroke="#005c4f"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="125"
              cy="30"
              r="5"
              fill="#35d8a1"
              stroke="#fff"
              strokeWidth="2"
            />
            <circle
              cx="430"
              cy="78"
              r="5"
              fill="#35d8a1"
              stroke="#fff"
              strokeWidth="2"
            />
            <circle
              cx="760"
              cy="132"
              r="5"
              fill="#35d8a1"
              stroke="#fff"
              strokeWidth="2"
            />
          </svg>
          <div className="chart-bars">
            {portfolioPoints.map((point) => (
              <div className="chart-column" key={point.name}>
                <div className="bar-stack">
                  <span style={{ height: `${point.total * 0.72}px` }} />
                  <span style={{ height: `${point.collected * 0.72}px` }} />
                  <span style={{ height: "35px" }} />
                </div>
                <strong>{point.name}</strong>
                <em>{point.realized}</em>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-summary">
          <span>
            Total Invoiced: <strong>$512,400.00</strong>
          </span>
          <span>
            Total Realized:{" "}
            <strong className="summary-green">$482,950.00</strong>
          </span>
          <span>
            Repair Add-ons:{" "}
            <strong className="summary-violet">+$18,420.00</strong>
          </span>
          <span>
            Net Portfolio Efficiency:{" "}
            <strong className="summary-green">94.2%</strong>
          </span>
        </div>
      </section>
    </main>
  );
};
