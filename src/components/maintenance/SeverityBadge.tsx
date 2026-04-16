import type { Severity } from '../../types/incident';

type SeverityBadgeProps = {
  severity: Severity;
};

const severityMap: Record<Severity, string> = {
  BAIXA: 'Baixa',
  MEDIA: 'Média',
  ALTA: 'Alta',
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return (
    <span className={`badge badge--severity badge--${severity.toLowerCase()}`}>
      {severityMap[severity]}
    </span>
  );
}