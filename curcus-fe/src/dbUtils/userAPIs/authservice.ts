import axios from '@/dbUtils/axios';

type Listener = () => void;

class AuthService {
  private static listeners: Listener[] = [];
  private static refreshTokenTimeout: NodeJS.Timeout | null = null;

  static subscribe(listener: Listener) {
    AuthService.listeners.push(listener);
  }

  static unsubscribe(listener: Listener) {
    AuthService.listeners = AuthService.listeners.filter(l => l !== listener);
  }

  public static notify() {
    AuthService.listeners.forEach(listener => listener());
  }

  static isAuthenticated() {
    try {
      if (typeof window === 'undefined') {
        // localStorage is not available on the server side.
        return false;
      }
      const token = localStorage.getItem("accessToken");
      return !!token;
    } catch (error) {
      console.error("Error checking authentication status:", error);
      return false;
    }
  }

  static getEmail() {
    if (typeof window === 'undefined') {
      return null;
    }
    const email = localStorage.getItem("email");
    return email ? email : null;
  }

  static async getRole(token: string) {
    try {
      const response = await axios.get("/Authentication/Role", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(response.data.role);
      return response.data.role;
    } catch (error) {
      console.error("Error checking user role:", error);
      return false;
    }
  }

  static async loginUser(email: string, password: string) {
    try {
      const response = await axios.post('/Authentication/login', { email, password });
      console.log('Login response data:', response.data); // Log the response data to verify its structure

      const { token, expirationTime } = response.data;

      if (token && expirationTime) {
        AuthService.setTokens(token, expirationTime);

        if (typeof window !== 'undefined') {
          localStorage.setItem("email", email);
        }
        AuthService.notify();
      } else {
        throw new Error('Invalid token structure');
      }

      return token;
    } catch (error) {
      console.error('Failed to login', error);
      throw error;
    }
  }


  static logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("email");
      localStorage.removeItem("accessTokenExpiration");
    }

    if (AuthService.refreshTokenTimeout) {
      clearTimeout(AuthService.refreshTokenTimeout);
      AuthService.refreshTokenTimeout = null;
    }

    AuthService.notify();
  }

  static async registerCustomer(userData: any): Promise<any> {
    try {
      const response = await axios.post(`/Authentication/register`, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  private static setTokens(accessToken: string, expirationTime: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("accessTokenExpiration", expirationTime);
    }
    const expiresIn = new Date(expirationTime).getTime() - new Date().getTime();
    AuthService.scheduleTokenRefresh(expiresIn);
  }

  private static scheduleTokenRefresh(expiresIn: number) {
    if (AuthService.refreshTokenTimeout) {
      clearTimeout(AuthService.refreshTokenTimeout);
    }

    // Schedule a refresh a little before the actual expiration (e.g., 30 seconds earlier)
    AuthService.refreshTokenTimeout = setTimeout(() => {
      AuthService.refreshAccessToken();
    }, expiresIn - 30000); // 30 seconds before expiration
  }

  private static async refreshAccessToken() {
    try {
      if (typeof window === 'undefined') {
        return;
      }
      const accessToken = localStorage.getItem("accessToken");
      //if (!accessToken) throw new Error("No access token available");

      const response = await axios.put(
        '/Authentication/refresh',
        {},
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );

      // Destructure correctly based on the actual response structure
      const { token: newAccessToken, expirationTime } = response.data;

      if (newAccessToken && expirationTime) {
        AuthService.setTokens(newAccessToken, expirationTime);
        AuthService.notify();
      } else {
        //console.error("Failed to refresh token, missing token or expiration time in response");
        AuthService.logout();
      }
    } catch (error) {
      //console.error("Failed to refresh access token", error);
      AuthService.logout();
    }
  }

  public static async ensureTokenIsValid() {
    if (typeof window === 'undefined') {
      return;
    }
    const accessToken = localStorage.getItem("accessToken");
    const expirationTime = new Date(localStorage.getItem("accessTokenExpiration") || "").getTime();
    const currentTime = new Date().getTime();

    // If the token is close to expiring, refresh it
    if (!accessToken || currentTime >= expirationTime - 60000) { // 60 seconds before expiration
      await AuthService.refreshAccessToken();
    }
  }
}

export default AuthService;
