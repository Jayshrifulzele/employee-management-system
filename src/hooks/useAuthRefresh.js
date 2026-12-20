
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function useAuthRefresh() {
  const navigate = useNavigate();

  useEffect(() => {
    const refreshSession = async () => {
      if (!localStorage.getItem("token")) return;

      try {
        const response = await fetch(
         `${API_URL}/auth/refresh`,
          {
            method: "POST",
            credentials: "include"
          }
        );

        if (!response.ok) throw new Error("Session expired");

        const data = await response.json();
        localStorage.setItem("token", data.token);

      } catch {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
      }
    };

    refreshSession();

    const interval = setInterval(refreshSession, 20000);

    return () => clearInterval(interval);
  }, [navigate]);
}

export default useAuthRefresh;
