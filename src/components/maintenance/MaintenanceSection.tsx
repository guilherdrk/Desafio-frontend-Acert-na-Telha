import { useMemo, useState } from 'react';

import { MaintenanceHeader } from './MaintenanceHeader';
import { MaintenanceActions } from './MaintenanceActions';
import { MaintenanceFilters } from './MaintenanceFilters';
import { IncidentTable } from './IncidentTable';
import { IncidentFormModal } from '../incident/IncidentFormModal';
import { GET_LAST_INCIDENTS } from '../../graphql/queries';
import type { Incident } from '../../types/incident';
import { useQuery } from '@apollo/client/react';

interface GetLastIncidentsData {
  lastIncidents: Incident[];
}

export function MaintenanceSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const { data, loading, error, refetch } = useQuery<GetLastIncidentsData>(
    GET_LAST_INCIDENTS,
    {
      variables: { limit: 20 },
      fetchPolicy: 'network-only',
    },
  );

  const filteredIncidents = useMemo(() => {
    if (!data?.lastIncidents) return [];

    return data.lastIncidents.filter((incident) => {
      const matchesSearch = incident.machineName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = status
        ? incident.status === status
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [data, search, status]);

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  async function handleIncidentCreated() {
    await refetch();
    setIsModalOpen(false);
  }

  return (
    <section className="maintenance-section">
      <div className="maintenance-top">
        <div>
          <MaintenanceHeader />
        </div>

        <MaintenanceActions onAddIncident={() => setIsModalOpen(true)} />
      </div>

      <MaintenanceFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      <IncidentTable
        incidents={filteredIncidents}
        loading={loading}
        error={Boolean(error)}
      />

      <IncidentFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleIncidentCreated}
      />
    </section>
  );
}