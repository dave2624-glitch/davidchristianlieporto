"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/language-provider";

export function Metrics() {
  const { t } = useLanguage();

  return (
    <section id="results" className="metrics" data-spy aria-labelledby="results-title">
      <div className="container">
        <h2 id="results-title" className="visually-hidden">
          Selected results
        </h2>
        <ul className="metrics-list">
          {t.metrics.map((metric, index) => (
            <li
              key={metric.source + metric.value}
              className="metric"
              data-reveal
              style={{ "--i": index } as CSSProperties}
            >
              <p className="metric-value">
                {metric.prefix ? <span className="metric-prefix">{metric.prefix}</span> : null}
                {metric.value}
                {metric.unit ? <span className="metric-unit">{metric.unit}</span> : null}
              </p>
              <p className="metric-label">{metric.label}</p>
              <a className="metric-source" href={metric.href}>
                {metric.source}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
