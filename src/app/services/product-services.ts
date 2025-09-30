import { ServiceBase } from "./service-base";

export class ProductService extends ServiceBase{
    static getProducts = async () => {

        try {
        const res = await fetch(this.getUrl('/products'));
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return await res.json();
        } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
    }

   
    static getProductById = async (id: number) => {
    try {
        const productRes = await fetch(this.getUrl('/products/' + id));

        if (!productRes.ok) {
            throw new Error(`HTTP error! Status: ${productRes.status}`);
        }

        const product = await productRes.json();
        return product;
    } catch (error) {
        console.error(`Error fetching product with ID ${id}:`, error);
        return null; 
    }
}

}