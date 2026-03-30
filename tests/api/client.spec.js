import addProductPayload from '../../resources/addProductPayload.json';
import updateProductPayload from '../../resources/updateProductPayload.json';
import auth from '../../resources/auth.json';

class Client {
    constructor(request) {
        this.request = request;
    }

async getAllProducts(){
     const response = await this.request.get("https://fakestoreapi.com/products");
    const data = await response.json();
    return {data, response};
}

async createNewProduct(){
    const response = await this.request.post("https://fakestoreapi.com/products", {
    data: addProductPayload});
    const data = await response.json();
    return {data, response};
}

async getProductById(id){
    const response = await this.request.get(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    return {data, response};
}

async updateProduct(id) {
    const response = await this.request.put(`https://fakestoreapi.com/products/${id}`,
        {
            data: updateProductPayload
        });
    const data = await response.json();
    return {data, response};
}

async deleteProduct(id){
    const response = await this.request.delete(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    return {data, response};
}

async authLoin(){
     const response = await this.request.post("https://fakestoreapi.com/auth/login",{
        data: auth
    });
    const token = await response.json();
    return {token, response};
}
}

export default Client;