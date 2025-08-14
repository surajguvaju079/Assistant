import { axiosInstance } from "@/services/axiosService";
import { LoginProps, RegisterProps } from "@/types/auth";
import axios from "axios";

class Auth {
  async register(data: RegisterProps) {
    console.log("Registering with data. Calling api", data);
    const response = await axiosInstance.post(`/register`, data);

    return response;
  }

  async login(data: LoginProps) {
    console.log("Logging in with data. Calling api", data);
    const response = await axiosInstance.post(`/login`, data);
    return response;
  }
}

const auth = new Auth();
export default auth;
