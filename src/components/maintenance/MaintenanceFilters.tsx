type MaintenanceFiltersProps = {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

export function MaintenanceFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: MaintenanceFiltersProps) {
  return (
    <div className="maintenance-filters">
      <input
        className="filter-input"
        type="text"
        placeholder="Pesquise uma máquina"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className="filter-select"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <option value="">Todos os status</option>
        <option value="ABERTO">Aberto</option>
        <option value="EM_ANDAMENTO">Em andamento</option>
        <option value="FINALIZADO">Finalizado</option>
      </select>
    </div>
  );
}