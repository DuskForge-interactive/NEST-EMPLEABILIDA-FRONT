import { jwtDecode } from "jwt-decode";
import { Role } from "../types/api";

type DecodedToken = {
  role?: Role;
  [key: string]: unknown;
};

export const getRoleFromToken = (token: string): Role => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.role ?? "UNKNOWN";
  } catch (error) {
    return "UNKNOWN";
  }
};
