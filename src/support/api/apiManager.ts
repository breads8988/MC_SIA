// src/support/api/apiManager.ts
import { getApiClient } from "./apiClient";
import { claimPayload } from "./payloads/claimPayload";
import { orderPayload } from "./payloads/orderPayload";

// === API FACTORY === //
export function ApiFactory(basePath: string, payloadBuilder?: any) {
    return {
        create: (opts?: { skipAuth?: boolean }, params?: any) =>
            getApiClient(opts).post(basePath, payloadBuilder?.create?.(params) || params),

        getAll: (opts?: { skipAuth?: boolean }) =>
            getApiClient(opts).get(basePath),

        getById: (id: string, opts?: { skipAuth?: boolean }) =>
            getApiClient(opts).get(`${basePath}/${id}`),

        update: (id: string, params?: any, opts?: { skipAuth?: boolean }) =>
            getApiClient(opts).put(`${basePath}/${id}`, payloadBuilder?.create?.(params) || params),

        partialUpdate: (id: string, params?: any, opts?: { skipAuth?: boolean }) =>
            getApiClient(opts).patch(`${basePath}/${id}`, payloadBuilder?.partialUpdate?.(params) || params),

        delete: (id: string, opts?: { skipAuth?: boolean }) =>
            getApiClient(opts).delete(`${basePath}/${id}`),
    };
}

// === REGISTRY === //
export const apiRegistry = {
    claim: {
        basePath: "/api/v1/cases",
        service: ApiFactory("/api/v1/cases", claimPayload),
        payload: claimPayload,
    },
    order: {
        basePath: "/api/v1/orders",
        service: ApiFactory("/api/v1/orders", orderPayload),
        payload: orderPayload,
    },
};

// === PAYLOAD BUILDERS === //
export function buildPayload(resource: string, params: Record<string, any> = {}) {
    const key = resource.toLowerCase();
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    if (!registry?.payload?.create) {
        throw new Error(`No payload factory found for resource: ${resource}`);
    }

    return registry.payload.create(params);
}

export function buildPartialPayload(resource: string, params: Record<string, any> = {}) {
    const key = resource.toLowerCase();
    const registry = apiRegistry[resource as keyof typeof apiRegistry];
    if (!registry?.payload?.partialUpdate) throw new Error(`No partialUpdate payload found for resource: ${resource}`);
    return registry.payload.partialUpdate(params);
}
