import { gql } from "@apollo/client";

export const GET_LAST_INCIDENTS = gql`
    query LastIncidents($limit: Int){
        lastIncidents(limit: $limit){
            id
            machineName
            severity
            status
            typeOfOccurrence
            description
            createdAt
        }
    }
`;