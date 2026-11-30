import { atom, useAtom } from 'jotai'

const initialCart = [
    {
        id: 1,
        product_id: 1,
        quantity: 10,
        name: "Organic Green Tea",
        price: 12.99,
        imageUrl: "https://picsum.photos/id/225/300/200",
        description: "Premium organic green tea leaves, rich in antioxidants and offering a smooth, refreshing taste."
    }
]

const cartAtom = atom(initialCart);

// create a hook to share the cart content and functions to modify the cart
export const useCart = () => {
    const [cart, setCart] = useAtom(cartAtom);

    const getCartTotal = () => {
        let total = 0;
        for (let cartItem of cart) {
            total += cartItem.price * cartItem.quantity;
        }
        return total;
    }

    const addToCart = (product) => {

        const index = cart.findIndex(cartItem => cartItem.product_id === product.id);
        if (index == -1) {
            // if the product is not in the cart to begin with
            const newCartItem = {
                id: Math.floor(Math.random() * 10000) + 1,
                product_id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                description: product.description,
                quantity: 1
            }

            const modifiedCart = [...cart, newCartItem];
            setCart(modifiedCart);
        } else {
            const existingCartItem = cart[index];
            const modifiedCartItem = {
                ...existingCartItem, 
                quantity: existingCartItem.quantity + 1
            }
            // array.with allows us to replace an index with a new element
            // but will modify and return a clone instead;
            const clonedCart = cart.with(index, modifiedCartItem);

            // const clonedCart = cart.map( cartItem => cartItem.id !== existingCartItem.id
            //                                         ? cartItem : modifiedCartItem)
            
            // const left = cart.slice(0, index);
            // const right = cart.slice(index+1);
            // const clonedCart = [...left, modifiedCartItem, ...right];
            setCart(clonedCart);


        }


    }

    const removeFromCart = (cartItem) => {
        const existingCartItemIndex = cart.findIndex(item => item.id === cartItem.id)
        if (existingCartItemIndex !== -1) {
            const modifiedCart = cart.toSpliced(existingCartItemIndex, 1);
            setCart(modifiedCart);
        }
    }

    const modifyQuantity = (cartItem, newQuantity) => {
        const existingCartItemIndex = cart.findIndex(item => item.id === cartItem.id);
        if (existingCartItemIndex !== -1) {
            const existingCartItem = cart[existingCartItemIndex];
            const modifiedCartItem = {...existingCartItem, quantity: newQuantity}
            const modifiedCart = cart.with(existingCartItemIndex, modifiedCartItem);
            setCart(modifiedCart);

        }
    }

    return {
        cart, // content of the shopping cart
        getCartTotal, // calculate the total cost of the shopping cart
        addToCart, // add a product to the shopping cart
        removeFromCart,
        modifyQuantity
    }
}