const getState = ({ getStore, getActions, setStore }) => {
	return {
		store: {
			token: null,
			message: null,
			demo: []
		},
		actions: {
			login: async (email, password) => {
				try {
					const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:3001";
					const resp = await fetch(backendUrl + "/api/login", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ email, password })
					});

					if (!resp.ok) {
						alert("Error en el login");
						return false;
					}

					const data = await resp.json();
					setStore({ token: data.token });
					localStorage.setItem("token", data.token);
					return true;
				} catch (error) {
					console.error("Error en login", error);
				}
			},

			signup: async (email, password) => {
				try {
					const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:3001";
					const resp = await fetch(backendUrl + "/api/signup", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ email, password })
					});

					if (!resp.ok) {
						alert("Error en el registro");
						return false;
					}
					alert("Usuario registrado");
					return true;
				} catch (error) {
					console.error("Error en signup", error);
				}
			},

			syncTokenFromSessionStore: () => {
				const token = localStorage.getItem("token");
				if (token && token !== "" && token !== undefined) setStore({ token: token });
			},

			logout: () => {
				localStorage.removeItem("token");
				setStore({ token: null });
			}
		}
	};
};

export default getState;