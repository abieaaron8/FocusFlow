import { useState, useId } from 'react';

export function AttendanceAreaChart({ data, height = 188 }) {
  const [activeIndex, setActiveIndex] = useState(data.length - 1);
  const gradientId = useId();

  const width = 520;
  const padX = 26;
  const padTop = 20;
  const padBottom = 30;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const minVal = Math.min(...data.map((d) => d.value)) - 1.5;
  const maxVal = Math.max(...data.map((d) => d.value)) + 1.0;
  const range = Math.max(maxVal - minVal, 1);

  const points = data.map((d, idx) => {
    const x = padX + (idx / Math.max(data.length - 1, 1)) * innerW;
    const y = padTop + (1 - (d.value - minVal) / range) * innerH;
    return { ...d, x, y };
  });

  const buildSmoothPath = (pts) => {
    if (pts.length === 0) return '';
    return pts.reduce((acc, pt, idx, arr) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[idx - 1];
      const cpX = (prev.x + pt.x) / 2;
      return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  const linePath = buildSmoothPath(points);
  const firstPt = points[0];
  const lastPt = points[points.length - 1];
  const areaPath = `${linePath} L ${lastPt.x} ${padTop + innerH} L ${firstPt.x} ${padTop + innerH} Z`;
  const activePt = points[activeIndex] || lastPt;

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-2">
        <span className="small text-body-secondary">
          Selected period:{' '}
          <strong className="text-body">{activePt.label}</strong>
        </span>
        <span className="ff-badge ff-badge-matcha ff-tabular">
          {activePt.value}% attendance
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-100 d-block"
        role="img"
        aria-label="Attendance percentage trend chart"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ff-accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--ff-accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((ratio) => {
          const y = padTop + ratio * innerH;
          return (
            <line
              key={ratio}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="var(--ff-border)"
              strokeDasharray="3 4"
              strokeWidth="1"
            />
          );
        })}

        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={linePath}
          fill="none"
          stroke="var(--ff-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {points.map((pt, idx) => {
          const isActive = idx === activeIndex;
          return (
            <g
              key={pt.label}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isActive ? 6 : 3.5}
                fill={isActive ? 'var(--ff-surface)' : 'var(--ff-accent)'}
                stroke="var(--ff-accent)"
                strokeWidth={isActive ? 2.5 : 0}
              />
              <text
                x={pt.x}
                y={height - 6}
                textAnchor="middle"
                fontSize="11"
                fill={isActive ? 'var(--ff-text-primary)' : 'var(--ff-text-secondary)'}
                fontWeight={isActive ? '600' : '400'}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DepartmentBarChart({ items }) {
  const maxVal = 100;

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((item) => (
        <div key={item.department}>
          <div className="d-flex justify-content-between align-items-baseline mb-1">
            <span className="small fw-medium">{item.department}</span>
            <span className="small text-body-secondary ff-tabular">
              {item.score}% index · {item.attendance}% att.
            </span>
          </div>
          <progress
            className="ff-progress"
            value={item.score}
            max={maxVal}
            aria-label={`${item.department} performance score ${item.score}%`}
          />
        </div>
      ))}
    </div>
  );
}

export function DistributionDonutChart({ segments }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 100;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const arcs = segments.reduce((acc, seg) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].nextOffset : 0;
    const dashLength = (seg.value / total) * circumference;
    acc.push({
      ...seg,
      dashLength,
      dashOffset: -prevOffset,
      nextOffset: prevOffset + dashLength,
    });
    return acc;
  }, []);

  return (
    <div className="d-flex flex-column flex-sm-row align-items-center gap-4">
      <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        className="flex-shrink-0"
        role="img"
        aria-label="Grade distribution chart"
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="var(--ff-bg-secondary)"
          strokeWidth="16"
        />
        {arcs.map((seg) => (
          <circle
            key={seg.label}
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="16"
            strokeDasharray={`${seg.dashLength} ${circumference}`}
            strokeDashoffset={seg.dashOffset}
            transform="rotate(-90 70 70)"
          />
        ))}
        <text
          x="70"
          y="68"
          textAnchor="middle"
          fontSize="18"
          fontWeight="600"
          fill="var(--ff-text-primary)"
        >
          79%
        </text>
        <text
          x="70"
          y="85"
          textAnchor="middle"
          fontSize="10"
          fill="var(--ff-text-secondary)"
        >
          Merit &amp; above
        </text>
      </svg>

      <div className="d-flex flex-column gap-2 w-100">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="d-flex align-items-center justify-content-between small"
          >
            <span className="d-flex align-items-center gap-2">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <circle cx="5" cy="5" r="5" fill={seg.color} />
              </svg>
              <span>{seg.label}</span>
            </span>
            <span className="fw-semibold ff-tabular">{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
