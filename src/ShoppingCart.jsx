import { useCart } from "./CartStore";

export default function ShoppingCart() {
    const { cart, getCartTotal, removeFromCart, modifyQuantity } = useCart();
    return <div className="container mt-4">
        <h2>Shopping Cart</h2>
        {
            cart.length === 0 ? <p>Your cart is empty</p> : <>
                <ul className="list-group">
                    {
                        cart.map(item => (<li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <h5>{item.name}</h5>
                                <button
                                    className="btn btn-primary btn-sm me-2"
                                    onClick={() => {
                                        if (item.quantity > 1) {
                                            modifyQuantity(item, item.quantity - 1)
                                        }
                                    }}

                                >-</button>
                                <span>Quantity: {item.quantity}</span>
                                <button
                                    className="btn btn-primary btn-sm ms-2"
                                    onClick={()=>{
                                        modifyQuantity(item, item.quantity + 1)
                                    }}
                                >+</button>
                            </div>
                            <div>
                                <img src={item.imageUrl} />
                            </div>
                            <span>
                                ${(item.price * item.quantity).toFixed(2)}
                            </span>
                            <div>
                                <button className="btn btn-danger btn-sm"
                                    onClick={() => {
                                        removeFromCart(item);
                                    }}
                                >Delete</button>
                            </div>
                        </li>))
                    }
                </ul>
                <div>
                    <h4>Cart Total: ${getCartTotal().toFixed(2)}</h4>
                </div>
            </>
        }

    </div>
}

