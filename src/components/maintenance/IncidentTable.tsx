import type { Incident } from '../../types/incident';
import { StatusBadge } from './StatusBadge';
import { SeverityBadge } from './SeverityBadge';
import {
  formatIncidentDate,
  formatIncidentType,
} from '../../utils/incidentFormatters';

type IncidentTableProps = {
  incidents: Incident[];
  loading: boolean;
  error: boolean;
};

export function IncidentTable({
  incidents,
  loading,
  error,
}: IncidentTableProps) {
  if (loading) {
    return <div className="table-wrapper">Carregando ocorrências...</div>;
  }

  if (error) {
    return <div className="table-wrapper">Erro ao carregar ocorrências.</div>;
  }

  if (incidents.length === 0) {
    return <div className="table-wrapper empty-state">Nenhuma ocorrência encontrada.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="incident-table">
        <thead>
          <tr>
            <th>Máquina</th>
            <th>Severidade</th>
            <th>Status</th>
            <th>Tipo</th>
            <th>Descrição</th>
            <th>Criado em</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td>{incident.machineName}</td>
              <td>
                <SeverityBadge severity={incident.severity} />
              </td>
              <td>
                <StatusBadge status={incident.status} />
              </td>
              <td>{formatIncidentType(incident.typeOfOccurrence)}</td>
              <td className="description-cell">{incident.description}</td>
              <td>{formatIncidentDate(incident.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}