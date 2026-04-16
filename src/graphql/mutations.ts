import { gql } from "@apollo/client";

export const CREATE_INCIDENT = gql`
    mutation CreatedIncident($data: CreateIncidentInput!){
        createIncident(data: $data){
            id
            description
            machineName
            severity
            createdAt
            status
            typeOfOccurrence
        }
    }
`;