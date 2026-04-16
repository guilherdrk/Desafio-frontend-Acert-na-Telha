import { IncidentForm } from "../IncidentForm/IncidentForm";


type IncidentFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void | Promise<void>;
};

export function IncidentFormModal({
  isOpen,
  onClose,
  onSuccess,
}: IncidentFormModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Nova ocorrência</h2>
            <p>Preencha os dados para registrar o incidente.</p>
          </div>

          <button className="modal-close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <IncidentForm onSuccess={onSuccess} />
      </div>
    </div>
  );
}