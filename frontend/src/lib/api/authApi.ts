import { api } from "./customApi";
import { LoginScemaType, RegisterSchemaType } from "../zodValidation/validation";

export const create_user = async (data: RegisterSchemaType) => {
  const result = await api.post("/auth/register", data);
  return result.data; 
};

export const login_user = async (data: LoginScemaType) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};
export const refresh_token = async () => {
  const response = await api.post("/auth/login");
  return response.data;
};

export const logout_user = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};