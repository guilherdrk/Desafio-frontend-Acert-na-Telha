type MaintenanceActionsProps = {
  onAddIncident: () => void;
};

export function MaintenanceActions({
  onAddIncident,
}: MaintenanceActionsProps) {
  return (
    <div className="maintenance-actions">
      <button className="primary-button" onClick={onAddIncident} type="button">
        + Adicionar ocorrência
      </button>
    </div>
  );
}