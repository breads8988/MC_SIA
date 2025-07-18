import merge from 'lodash.merge';
import { config } from '../../config';

const defaultGetAccessToken = {
    "grant_type": "client_credentials",
    "client_id": config.clientId,
    "client_secret": config.clientSecret
  };

  export const userPayload = {
    createNewClaim: (params?: Partial<typeof defaultGetAccessToken>) => {
        let payload = merge({}, defaultGetAccessToken, params);
        return payload;
    },
  };