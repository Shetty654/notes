import Axios, { type InternalAxiosRequestConfig } from "axios";
//import { env } from "../config/env";
import { paths } from "../config/paths";


function requestInterceptor(config: InternalAxiosRequestConfig) {
  config.headers.set("Accept", "application/json");
  return config;
}

export const api = Axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true
});

api.interceptors.request.use(requestInterceptor);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // if (error.response?.status === 401) {
    //   const redirectTo = window.location.pathname;
    //   window.location.href = paths.auth.login.getHref(redirectTo);
    // }

    // return Promise.reject(error);
  }
);
