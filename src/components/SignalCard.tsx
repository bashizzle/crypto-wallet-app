import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SignalCardProps {
  title: string;
  subtitle?: string;
  date?: string;
  metric: {
    icon: ReactNode;
    label: string;
    value: string;
  };
  users?: {
    avatars: string[];
    count: string;
  };
  miniChart?: {
    value: string;
    trend: 'up' | 'down';
  };
  gradientColor?: string; // hex color for gradient (default: yellow/amber)
  href?: string;
  to?: string; // React Router path
  className?: string;
}

export default function SignalCard({
  title,
  subtitle,
  date,
  metric,
  users,
  miniChart,
  gradientColor = '#FBBF24', // amber/yellow default
  href,
  to,
  className = '',
}: SignalCardProps) {
  // Convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const gradientRgba = hexToRgba(gradientColor, 1);
  const gradientRgba15 = hexToRgba(gradientColor, 0.15);
  const gradientRgba20 = hexToRgba(gradientColor, 0.2);
  const gradientRgba50 = hexToRgba(gradientColor, 0.5);

  const CardContent = (
    <div
      className={`group relative rounded-3xl cursor-pointer transition-all duration-300 origin-bottom hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)] hover:bg-white/[0.12] hover:border-white/30 h-[160px] overflow-hidden row-span-2 ${className}`}
      style={{
        border: '1px solid transparent',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), linear-gradient(${gradientRgba15} 0%, ${gradientRgba20} 70%, ${gradientRgba50} 100%)`,
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
      }}
    >
      {/* Blurred background chart effect */}
      <div className="absolute inset-0 opacity-60 scale-110 blur-sm">
        <svg
          className="w-full h-full"
          viewBox="0 0 923 519"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`area-gradient-${gradientColor}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gradientRgba} stopOpacity="0.5" />
              <stop offset="100%" stopColor={gradientRgba} stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            strokeWidth="8"
            fill={`url(#area-gradient-${gradientColor})`}
            strokeLinecap="round"
            fillOpacity="0.6"
            stroke="none"
            d="M12,196.138C61.944,198.566,111.889,200.993,161.833,200.993C211.778,200.993,261.722,147.18,311.667,139.816C361.611,132.452,411.556,128.77,461.5,128.77C511.444,128.77,561.389,166.763,611.333,166.763C661.278,166.763,711.222,133.99,761.167,133.99C811.111,133.99,861.056,277.343,911,420.697L911,507C861.056,507,811.111,507,761.167,507C711.222,507,661.278,507,611.333,507C561.389,507,511.444,507,461.5,507C411.556,507,361.611,507,311.667,507C261.722,507,211.778,507,161.833,507C111.889,507,61.944,507,12,507Z"
          />
          <path
            stroke={gradientRgba}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            d="M12,196.138C61.944,198.566,111.889,200.993,161.833,200.993C211.778,200.993,261.722,147.18,311.667,139.816C361.611,132.452,411.556,128.77,461.5,128.77C511.444,128.77,561.389,166.763,611.333,166.763C661.278,166.763,711.222,133.99,761.167,133.99C811.111,133.99,861.056,277.343,911,420.697"
          />
        </svg>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-[1px] rounded-[22px] bg-gradient-to-b from-black/50 via-black/50 to-black/50 pointer-events-none z-[5]" />

      {/* Date badge */}
      {date && (
        <div className="absolute top-2 right-2 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border-y border-white/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5 text-white"
            viewBox="0 0 14 14"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M3.603 1.412A.75.75 0 1 0 2.897.088A9.4 9.4 0 0 0 .182 2.261a.75.75 0 1 0 1.136.978a7.9 7.9 0 0 1 2.285-1.827M7 14A6 6 0 1 0 7 2a6 6 0 0 0 0 12M10.088.398a.75.75 0 0 1 1.015-.31a9.4 9.4 0 0 1 2.715 2.173a.75.75 0 0 1-1.136.978a7.9 7.9 0 0 0-2.285-1.827a.75.75 0 0 1-.309-1.014M7.625 5a.625.625 0 1 0-1.25 0v3c0 .345.28.625.625.625h2.5a.625.625 0 1 0 0-1.25H7.625z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-white/90 font-medium text-sm">{date}</span>
        </div>
      )}

      {/* Main content */}
      <div className="relative h-full p-3 z-20 flex flex-col justify-between">
        {/* Header with title */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 border border-white/20">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <div className="flex-1 min-w-0 pr-16">
            <div className="text-white font-bold text-base leading-tight truncate">
              {title}
            </div>
            {subtitle && (
              <div className="text-white/60 text-xs truncate">{subtitle}</div>
            )}
          </div>
        </div>

        {/* Metric */}
        <div className="flex items-center gap-1.5">
          <span className="text-2xl" style={{ color: gradientColor }}>
            {metric.icon}
          </span>
          <span
            className="font-medium text-xl"
            style={{ color: gradientColor }}
          >
            {metric.label}
          </span>
        </div>

        {/* Footer with users and mini chart */}
        <div className="flex items-end justify-between gap-2">
          {/* User avatars */}
          {users && (
            <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-black/10 backdrop-blur-sm">
              <div className="flex items-center isolate">
                {users.avatars.slice(0, 3).map((avatar, index) => (
                  <div
                    key={index}
                    className="relative -ml-2 first:ml-0 cursor-pointer hover:z-50"
                    style={{ zIndex: index + 1 }}
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-white/10 shadow-lg">
                      <img
                        alt={`User ${index + 1}`}
                        className="w-full h-full object-cover drop-shadow-md"
                        src={avatar}
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <span className="text-white text-sm font-medium">
                {users.count}
              </span>
            </div>
          )}

          {/* Mini chart and value */}
          {miniChart && (
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-6 opacity-80">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 32 24"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id={`mini-gradient-${gradientColor}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={gradientRgba}
                        stopOpacity="0.5"
                      />
                      <stop
                        offset="100%"
                        stopColor={gradientRgba}
                        stopOpacity="0.05"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    strokeWidth="1.5"
                    fill={`url(#mini-gradient-${gradientColor})`}
                    fillOpacity="0.6"
                    stroke="none"
                    d="M0,8.928C1.778,9.046,3.556,9.163,5.333,9.163C7.111,9.163,8.889,6.554,10.667,6.197C12.444,5.84,14.222,5.662,16,5.662C17.778,5.662,19.556,7.504,21.333,7.504C23.111,7.504,24.889,5.915,26.667,5.915C28.444,5.915,30.222,12.865,32,19.816L32,24C30.222,24,28.444,24,26.667,24C24.889,24,23.111,24,21.333,24C19.556,24,17.778,24,16,24C14.222,24,12.444,24,10.667,24C8.889,24,7.111,24,5.333,24C3.556,24,1.778,24,0,24Z"
                  />
                  <path
                    stroke={gradientRgba}
                    strokeWidth="1.5"
                    fill="none"
                    d="M0,8.928C1.778,9.046,3.556,9.163,5.333,9.163C7.111,9.163,8.889,6.554,10.667,6.197C12.444,5.84,14.222,5.662,16,5.662C17.778,5.662,19.556,7.504,21.333,7.504C23.111,7.504,24.889,5.915,26.667,5.915C28.444,5.915,30.222,12.865,32,19.816"
                  />
                </svg>
              </div>
              <span className="text-white/60 font-medium text-sm">
                {miniChart.value}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block">
        {CardContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className="block" target="_blank" rel="noopener noreferrer">
        {CardContent}
      </a>
    );
  }

  return CardContent;
}

