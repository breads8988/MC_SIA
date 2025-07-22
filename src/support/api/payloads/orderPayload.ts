import merge from "lodash.merge";

const defaultCreateNewOrder = {
    world_tracer: "QAQAQ18070",
    world_tracer_date: "2025-03-28",
    bag_tags: "QA180700:test",
    file_reference_number: "QAQAQ18070",
};

export const orderPayload = {
    create: (params?: Partial<typeof defaultCreateNewOrder>) => {
        let payload = merge({}, defaultCreateNewOrder, params);
        console.log(`payload`, payload);
        return payload;
    },
    partialUpdate: (params?: any) => params || {},
};
