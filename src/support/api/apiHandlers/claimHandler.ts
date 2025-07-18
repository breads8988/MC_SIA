import { getApiClient } from '../apiClient';
import { newClaimPayload } from '../payloads/createNewClaim';

const basePath = '/api/v1/cases';
export const claimService = {
    create: (opts?: { skipAuth?: boolean }, params?: any) =>
        getApiClient(opts).post(basePath, newClaimPayload.createNewClaim(params)),

    getAll: (opts?: { skipAuth?: boolean }) =>
        getApiClient(opts).get(basePath),

    getById: (id: string, opts?: { skipAuth?: boolean }) =>
        getApiClient(opts).get(`${basePath}/${id}`),

    update: (id: string, params?: any, opts?: { skipAuth?: boolean }) =>
        getApiClient(opts).put(`${basePath}/${id}`, newClaimPayload.createNewClaim(params)),

    delete: (id: string, opts?: { skipAuth?: boolean }) =>
        getApiClient(opts).delete(`${basePath}/${id}`),
};
