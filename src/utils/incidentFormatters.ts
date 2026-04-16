export function formatIncidentType(type: string) {
  const map: Record<string, string> = {
    FALHA_MECANICA: 'Falha mecânica',
    FALHA_ELETRICA: 'Falha elétrica',
    MANUTENCAO_PREVENTIVA: 'Manutenção preventiva',
    OUTRO: 'Outro',
  };

  return map[type] ?? type;
}

export function formatIncidentDate(date: string) {
  return new Date(date).toLocaleString('pt-BR');
}