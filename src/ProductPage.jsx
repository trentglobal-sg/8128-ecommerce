import axios from 'axios'
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard';
import { useCart } from './CartStore';
import { useLocation } from 'wouter';
import { useFlashMessage } from "./FlashMessageStore"

export default function ProductPage() {

    // all the hooks is better defined  first a component
    // a hook function cannot be as part of if or while or for
    const [products, setProducts] = useState([]);
    const [, setLocation] = useLocation();
    const {showMessage} = useFlashMessage();

    const {addToCart} = useCart();


    useEffect(() => {
        const loadData = async () => {
            const API_URL = import.meta.env.VITE_API_URL;
            const response = await axios.get(API_URL + '/products');
            setProducts(response.data);
        }
        loadData();
    }, [])

    return <div className="container mt-5">
        <h1>Our Products</h1>
        <div className="row">
            {
                products.map(p => (<div key={p.id} className="col-md-4 mb-4">
                    <ProductCard
                        imageUrl={p.imageUrl}
                        name={p.name}
                        price={p.price}
                        onAddToCart={()=>{
                            addToCart(p);
                            showMessage("Product added successfull", "success");
                            setLocation("/cart");
                        }}
                    />
                </div>))
            }
        </div>
    </div>
}