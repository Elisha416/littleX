import { UserNode } from "@/nodes/user-node";
import { private_api, public_api } from "../../_core/api-client";
import { localStorageUtil } from "@/_core/utils";
import { APP_KEYS } from "@/_core/keys";

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData extends LoginCredentials { }

interface AuthResponse {
  token: string;
  user: UserNode;
}

export const AuthService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      // Map email to username as expected by JacLang backend
      const response = await public_api.post("/user/login", {
        username: credentials.email,
        password: credentials.password,
      });

      if (response.data.token) {
        localStorageUtil.setItem(APP_KEYS.TOKEN, response.data.token);

        // Construct user object if not present in response (JacLang direct auth)
        const user = response.data.user || {
          id: response.data.root_id || "",
          email: response.data.username || "",
          root_id: response.data.root_id || "",
        };

        localStorageUtil.setItem(APP_KEYS.USER, user);

        // Return structured data that the slice expects
        return {
          token: response.data.token,
          user: user
        };
      }
    } catch (error: any) {
      // Provide user-friendly error messages
      if (error.response?.status === 400) {
        throw new Error("Invalid email or password. Please try again.");
      } else if (error.response?.status === 401) {
        throw new Error("Invalid credentials. Please check your email and password.");
      } else if (error.response?.status === 404) {
        throw new Error("Account not found. Please sign up first.");
      } else if (error.response?.status === 500) {
        throw new Error("Server error. Please try again later.");
      } else if (error.message === "Network Error") {
        throw new Error("Cannot connect to server. Please check if the backend is running.");
      } else {
        throw new Error(error.response?.data?.message || "Login failed. Please try again.");
      }
    }
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      // Map email to username as expected by JacLang backend for user creation
      const response = await public_api.post("/user/create", {
        email: data.email,
        username: data.email,
        password: data.password,
      });

      if (response.data.token) {
        localStorageUtil.setItem(APP_KEYS.TOKEN, response.data.token);

        // Construct user object if not present in response
        const user = response.data.user || {
          id: response.data.root_id || "",
          email: response.data.username || "",
          root_id: response.data.root_id || "",
        };

        localStorageUtil.setItem(APP_KEYS.USER, user);

        return {
          token: response.data.token,
          user: user
        };
      }
    } catch (error: any) {
      // Provide user-friendly error messages
      if (error.response?.status === 400) {
        throw new Error("This email is already registered. Please sign in instead.");
      } else if (error.response?.status === 422) {
        throw new Error("Invalid email or password format. Please check your input.");
      } else if (error.response?.status === 500) {
        throw new Error("Server error. Please try again later.");
      } else if (error.message === "Network Error") {
        throw new Error("Cannot connect to server. Please check if the backend is running.");
      } else {
        throw new Error(error.response?.data?.message || "Registration failed. Please try again.");
      }
    }
  },

  logout: async (): Promise<void> => {
    localStorageUtil.removeItem(APP_KEYS.TOKEN);
    localStorageUtil.removeItem(APP_KEYS.USER);
    localStorageUtil.removeItem(APP_KEYS.NOTIFICATIONS);
  },

  changePassword: async (
    oldPassword: string,
    newPassword: string
  ): Promise<void> => {
    await public_api.post("/user/change_password", {
      old_password: oldPassword,
      new_password: newPassword,
    });
  },

  forgotPassword: async (email: string): Promise<void> => {
    await public_api.post("/user/forgot_password", { email });
  },

  resetPassword: async (token: string, password: string): Promise<void> => {
    await public_api.post("/user/reset_password", { code: token, password });
  },

  getCurrentUser: (): UserNode | null => {
    const token = localStorageUtil.getItem(APP_KEYS.TOKEN);
    const user: UserNode | null = localStorageUtil.getItem(APP_KEYS.USER);
    if (!token || !user) {
      return null;
    }
    return {
      id: user.id || "",
      email: user.email || "",
      root_id: user.root_id || "",
      is_activated: user.is_activated || false,
      is_admin: user.is_admin || false,
      expiration: user.expiration || 0,
      state: user.state || "",
      avatar:
        user.avatar ||
        "https://icons.veryicon.com/png/o/miscellaneous/two-color-icon-library/user-286.png",
    };
  },
};
