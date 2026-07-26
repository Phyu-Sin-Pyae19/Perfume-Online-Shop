import axios from "axios";

const PERFUME_BACKEND_URL = "http://localhost:8080/api/auth";

export const login=(username: string, password: string) => {
    return axios.post(PERFUME_BACKEND_URL+"/login", { 
        username, password});
}

export const register=(username: string, email: string, password: string) => {
    return axios.post(PERFUME_BACKEND_URL+"/register", { 
        username, email, password });
}

// export const setLoggedInUserName = (username: string) => {
//     sessionStorage.setItem("username", username);
// }
export const getLoggedInUserName = () => {
    return sessionStorage.getItem("username");
}

export const setLoggedInUserName = (username: string) => {
  localStorage.setItem("username", username);
};

export const setToken = (token: string) => {
  localStorage.setItem("token", token);
};
// export const setToken = (token: string) => {
//     sessionStorage.setItem("token", token);
// }

export const getToken = () => {
    return sessionStorage.getItem("token");
}

export const isLoggedIn = () => {
    return getLoggedInUserName() !== null;
}

export const setLoggedUserRole = (role: string) => {
    sessionStorage.setItem("role", role);
}
export const getLoggedUserRole = () => {
    return sessionStorage.getItem("role");
}

export const isUser = () => {
    return getLoggedUserRole() === "ROLE_USER";
}

export const isAdmin = () => {
    return getLoggedUserRole() === "ROLE_ADMIN";
}

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  localStorage.removeItem('role');
  window.location.reload();
};