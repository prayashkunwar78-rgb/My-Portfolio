import { education } from "@/app/data/portfolio";

export default function Education() {
  return (
    <div>
      <h3 className="rows-heading">Education</h3>
      <div className="row-list">
        {education.map((item) => (
          <div className="info-row" key={item.title}>
            <div>
              <p className="info-row-title">{item.title}</p>
              <p className="info-row-meta">{item.details}</p>
            </div>
            {item.status ? (
              <p className="info-row-date">{item.status}</p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
