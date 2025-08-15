import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type CancelTokenSource,
  type AxiosError,
} from "axios";
import type { ApiResponse, ApiError } from "../types/api";

// API Configuration types
interface ApiConfig {
  baseURL: string;
  token: string;
  timeout: number;
  appName: string;
}

// Environment configuration
const DEFAULT_TIMEOUT = 10000;

const apiConfig: ApiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL + "/api",
  token: import.meta.env.VITE_API_TOKEN || "",
  timeout: parseInt(
    import.meta.env.VITE_API_TIMEOUT || String(DEFAULT_TIMEOUT)
  ),
  appName: import.meta.env.VITE_APP_NAME || "AI Timetabling",
};

class ApiService {
  private static instance: ApiService;
  private client: AxiosInstance;
  private pendingRequests: Map<string, CancelTokenSource>;

  private constructor() {
    this.client = this.createAxiosInstance();
    this.pendingRequests = new Map();
    this.setupInterceptors();
  }

  public static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  private createAxiosInstance(): AxiosInstance {
    return axios.create({
      baseURL: apiConfig.baseURL,
      timeout: apiConfig.timeout,
      withCredentials: false,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
  }

  private getRequestKey(config: AxiosRequestConfig): string {
    return `${config.method}-${config.url}-${JSON.stringify(
      config.params
    )}-${JSON.stringify(config.data)}`;
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Add headers
        if (config.headers) {
          // config.headers["X-App-Name"] = apiConfig.appName;
        }

        // Add token to params
        config.params = {
          ...config.params,
          token: apiConfig.token,
        };

        console.log(
          `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`
        );
        return config;
      },
      (error: AxiosError) => {
        console.error("❌ Request Error:", error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        const requestKey = this.getRequestKey(response.config);
        this.pendingRequests.delete(requestKey);

        console.log(
          `✅ API Response: ${response.status} ${response.config.url}`
        );
        return response;
      },
      (error: unknown) => {
        if (axios.isCancel(error)) {
          console.log("Request cancelled:", (error as AxiosError).message);
          return Promise.reject(error);
        }

        const axiosError = error as AxiosError<ApiError>;
        if (axiosError.config) {
          const requestKey = this.getRequestKey(axiosError.config);
          this.pendingRequests.delete(requestKey);
        }

        const apiError: ApiError = {
          message:
            (axiosError.response?.data as ApiError)?.message ||
            axiosError.message ||
            "An error occurred",
          status: axiosError.response?.status || 500,
          code: axiosError.code,
          details: (axiosError.response?.data as ApiError)?.details,
        };

        console.error(`❌ API Error: ${apiError.status} ${apiError.message}`);
        this.handleError(apiError);

        return Promise.reject(apiError);
      }
    );
  }

  private handleError(error: ApiError): void {
    switch (error.status) {
      case 401:
        console.warn("🔐 Authentication failed - check credentials");
        break;
      case 403:
        console.warn("🚫 Access forbidden - insufficient permissions");
        break;
      case 404:
        console.warn("🔍 Resource not found");
        break;
      case 500:
        console.error("🔥 Server error - please try again later");
        break;
    }
  }

  private extractData<T>(response: AxiosResponse): T {
    // Nếu có wrapper { data: ... }
    if (
      response.data &&
      typeof response.data === "object" &&
      "data" in response.data
    ) {
      return response.data.data as T;
    }
    // Nếu trả về direct data
    return response.data as T;
  }

  // Public API methods
  async get<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.get<ApiResponse<T>>(endpoint, {
      ...config,
      params,
    });
    return this.extractData(response);
  }

  async post<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(
      endpoint,
      data,
      config
    );
    return this.extractData(response);
  }

  async put<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.put<ApiResponse<T>>(
      endpoint,
      data,
      config
    );
    return this.extractData(response);
  }

  async patch<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.patch<ApiResponse<T>>(
      endpoint,
      data,
      config
    );
    return this.extractData(response);
  }

  async delete<T = any>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.delete<ApiResponse<T>>(endpoint, config);
    return this.extractData(response);
  }

  // Cancel all pending requests
  cancelAllRequests(message = "Operations cancelled"): void {
    this.pendingRequests.forEach((source) => {
      source.cancel(message);
    });
    this.pendingRequests.clear();
  }
}

// Export singleton instance
export const apiService = ApiService.getInstance();

// Export type for extending the service
export type { ApiConfig, ApiResponse, ApiError };
