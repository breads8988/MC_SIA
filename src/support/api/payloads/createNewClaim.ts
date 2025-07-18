import merge from 'lodash.merge';

const defaultCreateNewClaim = {
    "world_tracer": "QAQAQ18070",
    "world_tracer_date": "2025-03-28",
    "bag_tags": "QA180700:test",
    "file_reference_number": "QAQAQ18070"
};

export const newClaimPayload = {
    createNewClaim: (params?: Partial<typeof defaultCreateNewClaim>) => {
        let payload = merge({}, defaultCreateNewClaim, params);
        console.log('Payload:', payload);
        return payload;
    },
};