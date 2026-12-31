import { Fragment } from "react";
import Icon from "./Icons";

export default function ArchitectureDiagram({ architecture }) {
  return (
    <div className="architecture reveal-stagger">
      <div className="arch-flow">
        {architecture.nodes.map((node, index) => (
          <Fragment key={node.title}>
            <div
              className={`arch-node ${node.accent ? "arch-node--accent" : ""}`.trim()}
              style={{ "--stagger-index": index + 1 }}
            >
              <p className="arch-node-title">{node.title}</p>
              <p className="arch-node-sub">{node.subtitle}</p>
            </div>
            {index < architecture.nodes.length - 1 ? (
              <span className="arch-arrow" aria-hidden="true">
                <Icon name="arrow-right" />
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>
      <div className="arch-integrations">
        {architecture.integrations.map((integration, index) => (
          <span
            className="arch-integration reveal-stagger"
            key={integration}
            style={{ "--stagger-index": index + 4 }}
          >
            {integration}
          </span>
        ))}
      </div>
      <p className="architecture-caption">
        Client → Express.js REST API → MongoDB, with eSewa, Cloudflare R2, and
        Resend integrated into the Backend workflow.
      </p>
    </div>
  );
}
