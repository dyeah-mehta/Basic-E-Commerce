const API_URL= "http://localhost:8080/userProduct";

export async function allProduct() {
    const response= await fetch(`${API_URL}/all-products`, {

        method: "GET",
        headers: {
            "Content-Type": "application/json",
            token: JSON.parse(localStorage.getItem("user")).token
        }
    })
      
    
    const data= await response.json();
    return data;
}

export async function addProduct(product) {
    const response= await fetch(`${API_URL}/add-product`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
            token: JSON.parse(localStorage.getItem("user")).token
        },
        body: JSON.stringify(product)
    })
    
    const data= await response.json();
    return data;
}
 


export async function oneProduct(id) {
    const response= await fetch(`${API_URL}/product/${id}`, {

        method: "GET",
        headers: {
            "Content-Type": "application/json",
            token: JSON.parse(localStorage.getItem("user")).token
        }
        // body: JSON.stringify(product)
    })
      
    
    const data= await response.json();
    return data.product;
}
 

export async function updateProduct(id, productData) {
    const response= await fetch(`${API_URL}/update/${id}`, {

        method: "put",
        headers: {
            "Content-Type": "application/json",
            token: JSON.parse(localStorage.getItem("user")).token
        },
        body: JSON.stringify(productData)
    })
      
    
    const data= await response.json();
    return data;
}
 

export async function deleteProduct(productId) {
    const response= await fetch(`${API_URL}/delete/${productId}`, {

        method: "delete",
        headers: {
            "Content-Type": "application/json",
            token: JSON.parse(localStorage.getItem("user")).token
        },
    })
      
    
    const data= await response.json();
    return data;
}