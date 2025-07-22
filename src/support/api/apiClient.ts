import axios, { AxiosInstance } from "axios";
import { config } from "../config";

const baseConfig = {
    baseURL: config.baseUrl,
    timeout: 10000,
    headers: { "Content-Type": "application/json" },
};

// Get access token from API
async function getAccessToken(): Promise<string> {
    const res = await axios.post(`${config.baseUrl}/oauth/token`, {
        grant_type: "client_credentials",
        client_id: config.clientId,
        client_secret: config.clientSecret,
    });
    if (res.status !== 200) {
        throw new Error(`Failed to get token: ${res.statusText}`);
    }
    console.log(`🔁 Token: ${res.data.access_token}`);
    return res.data.access_token;
}

// ✅ apiClient: có interceptor gắn token
const apiClient: AxiosInstance = axios.create(baseConfig);

apiClient.interceptors.request.use(async (req) => {
    const token = await getAccessToken();
    if (token) {
        req.headers["Authorization"] = `Bearer ${token}`;
    }
    return req;
});

// ✅ rawApiClient: không gắn interceptor
const rawApiClient: AxiosInstance = axios.create(baseConfig);

// ✅ Option: helper gọi dynamic theo flag
export const getApiClient = (opts?: { skipAuth?: boolean }): AxiosInstance =>
    opts?.skipAuth ? rawApiClient : apiClient;

export { apiClient, rawApiClient };
