import { certifications } from "@/app/data/portfolio";

export default function Certifications() {
  return (
    <div>
      <h3 className="rows-heading">Certifications</h3>
      <div className="row-list">
        {certifications.map((item) => (
          <div className="info-row" key={`${item.title}-${item.issuer}`}>
            <div>
              <p className="info-row-title">{item.title}</p>
              <p className="info-row-meta">{item.issuer}</p>
              {item.note ? <p className="info-row-note">{item.note}</p> : null}
            </div>
            <p className="info-row-date">{item.period}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
