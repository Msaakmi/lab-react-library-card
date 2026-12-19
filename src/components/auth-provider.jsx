// TODO 1.2 Implementa AuthProvider, su estado y las dos acciones del servicio.
// Exporta el componente por defecto y recuerda renderizar children.
import { useState } from "react";
import AuthContext from "../contexts/auth-context";
import * as authService from "../services/auth-service"

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [accessToken, setAccessToken] = useState(null)

  const isAuthenticated = Boolean(accessToken)

  function login(values) {
    return authService.login(values).then((data) => {
      setAccessToken(data.accessToken)
      setUser(data.user)
      return data
    })
  }

  function logout() {
    return authService.logout(accessToken).then(() => {
      setAccessToken(null)
      setUser(null)
    })
  }

  return (
    <AuthContext.Provider value = {{isAuthenticated, user, accessToken, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}
