import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { CREATE_INCIDENT } from '../../graphql/mutations';
import type {
  IncidentStatus,
  Severity,
  TypeOfOccurrence,
} from '../../types/incident';
import { useMutation } from '@apollo/client/react';

type FormData = {
  description: string;
  machineName: string;
  severity: Severity;
  typeOfOccurrence: TypeOfOccurrence;
  status: IncidentStatus;
};

type IncidentFormProps = {
  onSuccess: () => void | Promise<void>;
};

export function IncidentForm({ onSuccess }: IncidentFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      description: '',
      machineName: '',
      status: 'ABERTO',
    },
  });

  const [createIncident, { loading }] = useMutation(CREATE_INCIDENT);

  async function onSubmit(data: FormData) {
    try {
      await createIncident({
        variables: {
          data,
        },
      });

      toast.success('Ocorrência cadastrada com sucesso!');
      reset();
      await onSuccess();
    } catch (error) {
      console.error(error);
      toast.error('Erro ao cadastrar ocorrência.');
    }
  }

  return (
    <form className="incident-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          rows={4}
          {...register('description', {
            required: 'A descrição é obrigatória',
            minLength: {
              value: 5,
              message: 'A descrição deve ter pelo menos 5 caracteres',
            },
          })}
        />
        {errors.description && (
          <p className="error-message">{errors.description.message}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="machineName">Máquina</label>
        <input
          id="machineName"
          type="text"
          {...register('machineName', {
            required: 'O nome da máquina é obrigatório',
          })}
        />
        {errors.machineName && (
          <p className="error-message">{errors.machineName.message}</p>
        )}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="severity">Severidade</label>
          <select
            id="severity"
            defaultValue=""
            {...register('severity', {
              required: 'A severidade é obrigatória',
            })}
          >
            <option value="" disabled>
              Selecione
            </option>
            <option value="BAIXA">Baixa</option>
            <option value="MEDIA">Média</option>
            <option value="ALTA">Alta</option>
          </select>
          {errors.severity && (
            <p className="error-message">{errors.severity.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            {...register('status', {
              required: 'O status é obrigatório',
            })}
          >
            <option value="ABERTO">Aberto</option>
            <option value="EM_ANDAMENTO">Em andamento</option>
            <option value="FINALIZADO">Finalizado</option>
          </select>
          {errors.status && (
            <p className="error-message">{errors.status.message}</p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="typeOfOccurrence">Tipo de ocorrência</label>
        <select
          id="typeOfOccurrence"
          defaultValue=""
          {...register('typeOfOccurrence', {
            required: 'O tipo de ocorrência é obrigatório',
          })}
        >
          <option value="" disabled>
            Selecione
          </option>
          <option value="FALHA_MECANICA">Falha mecânica</option>
          <option value="FALHA_ELETRICA">Falha elétrica</option>
          <option value="MANUTENCAO_PREVENTIVA">Manutenção preventiva</option>
          <option value="OUTRO">Outro</option>
        </select>
        {errors.typeOfOccurrence && (
          <p className="error-message">{errors.typeOfOccurrence.message}</p>
        )}
      </div>

      <button className="primary-button submit-button" type="submit" disabled={loading}>
        {loading ? 'Salvando...' : 'Salvar ocorrência'}
      </button>
    </form>
  );
}