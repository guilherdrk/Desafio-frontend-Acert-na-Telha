import { useQuery } from "@apollo/client/react";
import type { Incident } from "../../types/incident";
import { GET_LAST_INCIDENTS } from "../../graphql/queries";

interface GetLastIncidentsData {
  lastIncidents: Incident[];
}

function formatSeverity(severity: string) {
  const map: Record<string, string> = {
    BAIXA: 'Baixa',
    MEDIA: 'Média',
    ALTA: 'Alta',
  };

  return map[severity] ?? severity;
}

function formatStatus(status: string) {
  const map: Record<string, string> = {
    ABERTO: 'Aberto',
    EM_ANDAMENTO: 'Em andamento',
    FINALIZADO: 'Finalizado',
  };

  return map[status] ?? status;
}

function formatType(type: string) {
  const map: Record<string, string> = {
    FALHA_MECANICA: 'Falha mecânica',
    FALHA_ELETRICA: 'Falha elétrica',
    MANUTENCAO_PREVENTIVA: 'Manutenção preventiva',
    OUTRO: 'Outro',
  };

  return map[type] ?? type;
}

export function IncidentList() {
  const { data, loading, error } = useQuery<GetLastIncidentsData>(
    GET_LAST_INCIDENTS,
    {
      variables: { limit: 5 },
      fetchPolicy: 'network-only',
    },
  );

  if (loading) {
    return <p>Carregando ocorrências...</p>;
  }

  if (error) {
    return <p>Erro ao carregar ocorrências.</p>;
  }

  if (!data || data.lastIncidents.length === 0) {
    return <p>Nenhuma ocorrência cadastrada ainda.</p>;
  }

  return (
    <div className="incident-list">
      <h2>Últimos incidentes</h2>

      {data.lastIncidents.map((incident) => (
        <div key={incident.id} className="incident-card">
          <p>
            <strong>Máquina:</strong> {incident.machineName}
          </p>
          <p>
            <strong>Severidade:</strong> {formatSeverity(incident.severity)}
          </p>
          <p>
            <strong>Status:</strong> {formatStatus(incident.status)}
          </p>
          <p>
            <strong>Tipo:</strong> {formatType(incident.typeOfOccurrence)}
          </p>
          <p>
            <strong>Descrição:</strong> {incident.description}
          </p>
          <p>
            <strong>Criado em:</strong>{' '}
            {new Date(incident.createdAt).toLocaleString('pt-BR')}
          </p>
        </div>
      ))}
    </div>
  );
}