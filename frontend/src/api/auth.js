let API_URL= "http://localhost:8080/user";

export async function register(credentials) {
    const response= await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    //correction
    const data= await response.json();  //read response

    if(!response.ok) {
        console.error("registration error response: ", data);   //log detailed error
        throw new Error("registration failed");
    }

    return data;
}


export async function login(credentials) {
    const response= await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    })

    if(!response.ok) {
        throw new Error("login failed");
    }

    return await response.json();
}