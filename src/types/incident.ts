export type Severity = 'BAIXA' | 'MEDIA' | 'ALTA';
export type IncidentStatus = 'ABERTO' | 'EM_ANDAMENTO' | 'FINALIZADO';
export type TypeOfOccurrence = | 'FALHA_MECANICA' |'FALHA_ELETRICA' | 'MANUTENCAO_PREVENTIVA' | 'OUTRO';

export interface Incident {
    id: string;
    description: string;
    machineName: string;
    severity: Severity;
    createdAt: string;  
    status: IncidentStatus;
    typeOfOccurrence: TypeOfOccurrence;
}