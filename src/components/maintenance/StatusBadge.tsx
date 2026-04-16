import type { IncidentStatus } from '../../types/incident';

type StatusBadgeProps = {
  status: IncidentStatus;
};

const statusMap: Record<IncidentStatus, string> = {
  ABERTO: 'Aberto',
  EM_ANDAMENTO: 'Em andamento',
  FINALIZADO: 'Finalizado',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`badge badge--status badge--${status.toLowerCase()}`}>
      {statusMap[status]}
    </span>
  );
}