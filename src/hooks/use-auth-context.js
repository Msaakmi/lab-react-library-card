// TODO 2 Devuelve el contexto de autenticación usando useContext.
import { useContext } from "react";
import AuthContext from "../contexts/auth-context";
export default function useAuthContext() {
  return useContext(AuthContext)
}
