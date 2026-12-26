import { Fragment } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function ArchitectureDiagram({ architecture }) {
  return (
    <div className="architecture">
      <h3 className="featured-block-title">System Architecture</h3>
      <Reveal>
        <div className="arch-flow">
          {architecture.nodes.map((node, index) => (
            <Fragment key={node.title}>
              <div
                className={`arch-node ${node.accent ? "arch-node--accent" : ""}`.trim()}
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
          {architecture.integrations.map((integration) => (
            <span className="arch-integration" key={integration}>
              {integration}
            </span>
          ))}
        </div>
      </Reveal>
      <p className="architecture-caption">
        Client → Express REST API → MongoDB, with eSewa, Cloudflare R2, and
        Resend integrated beside the backend services.
      </p>
    </div>
  );
}
