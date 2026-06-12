import axios from "axios";

let store;

export const injectStore = (_store) => {
  store = _store;
};

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Request Interceptor to automatically attach token
api.interceptors.request.use(
  (config) => {
    // Retrieve token securely from Redux
    const token = store ? store.getState().auth.token : null;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor to handle expired tokens
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If API returns 401 Unauthorized and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Grab the refresh token from Redux
        const refreshToken = store ? store.getState().auth.refreshToken : null;

        if (refreshToken) {
          // Attempt to get a new access token
          const res = await axios.post("http://localhost:5000/api/auth/refresh", {
            refreshToken
          });

          if (res.status === 200) {
            // Update the access token in Redux by dispatching an action
            // But we actually just update the current request's header, and the retry will work.
            // A more robust way is to dispatch an action to update Redux, but for now we rely on the next successful request updating state or just using the new token for this retry.
            // Since we need to update Redux, we dispatch:
            if (store) {
               store.dispatch({
                 type: 'auth/updateToken', // We will quickly add this to authSlice
                 payload: res.data.accessToken
               });
            }

            // Update the failed request with the new token
            originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
            
            // Retry the original request
            return api(originalRequest);
          }
        }
      } catch (refreshError) {
        // If the refresh token is also invalid/expired, log out the user entirely
        if (store) {
           store.dispatch({ type: 'auth/clearCredentials' });
        }
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
