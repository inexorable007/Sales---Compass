import { useEffect, useState } from "react";

interface ConfidenceGaugeProps {
  value: number;
  size?: number;
}

export const ConfidenceGauge = ({ value, size = 120 }: ConfidenceGaugeProps) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 500);
    return () => clearTimeout(timer);
  }, [value]);

  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedValue / 100) * circumference;
  
  const getColor = () => {
    if (value >= 90) return "hsl(152 69% 50%)"; // success
    if (value >= 75) return "hsl(174 72% 56%)"; // primary
    if (value >= 60) return "hsl(38 92% 60%)"; // warning
    return "hsl(0 72% 55%)"; // destructive
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(222 30% 16%)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.5s ease-out, stroke 0.5s ease",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold font-mono text-foreground">
          {animatedValue.toFixed(0)}%
        </span>
        <span className="text-xs text-muted-foreground">Accuracy</span>
      </div>
    </div>
  );
};
