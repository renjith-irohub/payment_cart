import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import { additem, clearcart, removeitem, updatequantity } from './redux/shopslice';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import { serverurl } from './utils/url';

const Cart = () => {
    const dispatch = useDispatch();
    const item = useSelector((state) => state.cart.items);
    const totalamount = useSelector((state) => state.cart.totalamount);

    const products = [
        { id: 'p1', name: 'Organic Apple', price: 200, image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
        { id: 'p2', name: 'Premium Banana', price: 60, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
        { id: 'p3', name: 'Golden Pineapple', price: 50, image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
    ];

    const handlePayment = async () => {
        const stripe = await loadStripe(import.meta.env.VITE_STRIPE_KEY);

        if (!stripe) {
            console.error("Stripe failed to load");
            return;
        }

        try {
            const res = await axios.post(`${serverurl}/checkout`, { item, totalamount });
            window.location.href = res.data.url;
        } catch (error) {
            console.error("Payment error:", error.response?.data || error.message);
            alert("Payment initiation failed");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-800 mb-4">
                        Your Shopping Cart
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Review your items and proceed to checkout
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Products Section */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-3xl shadow-xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Available Products
                                </h2>
                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                    {products.length} items
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {products.map((product) => (
                                    <div key={product.id} className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                                        <div className="h-48 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="p-5">
                                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                                            <div className="flex items-center justify-between mt-4">
                                                <span className="text-xl font-bold text-indigo-700">₹{product.price}</span>
                                                <button
                                                    onClick={() => dispatch(additem(product))}
                                                    className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300"
                                                >
                                                    Add to Cart
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Cart Summary Section */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Your Cart
                                </h2>
                                <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                    {item.length} {item.length === 1 ? 'item' : 'items'}
                                </span>
                            </div>

                            {item.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="mx-auto h-16 w-16 text-gray-400 mb-4">🛒</div>
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">Your cart is empty</h3>
                                    <p className="mt-1 text-gray-500">Add some products to get started</p>
                                </div>
                            ) : (
                                <>
                                    <div className="divide-y divide-gray-200">
                                        {item.map((item) => (
                                            <div key={item.id} className="py-4 flex items-center">
                                                <div className="flex-shrink-0 h-16 w-16 rounded-lg overflow-hidden border border-gray-200">
                                                    <img
                                                        src={products.find(p => p.id === item.id)?.image || 'https://via.placeholder.com/150'}
                                                        alt={item.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                                <div className="ml-4 flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <h3 className="text-base font-medium text-gray-900">{item.name}</h3>
                                                        <p className="ml-4 text-base font-medium text-indigo-600">₹{item.price}</p>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <div className="flex items-center">
                                                            <button
                                                                onClick={() => dispatch(updatequantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                                                                className="text-gray-500 hover:text-indigo-600 p-1 rounded-full"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="mx-2 text-gray-700">{item.quantity}</span>
                                                            <button
                                                                onClick={() => dispatch(updatequantity({ id: item.id, quantity: item.quantity + 1 }))}
                                                                className="text-gray-500 hover:text-indigo-600 p-1 rounded-full"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                        <button
                                                            onClick={() => dispatch(removeitem(item.id))}
                                                            className="text-red-500 hover:text-red-700"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-gray-200 mt-6 pt-6">
                                        <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                                            <p>Subtotal</p>
                                            <p>₹{totalamount.toFixed(2)}</p>
                                        </div>
                                        <div className="flex justify-between text-sm text-gray-600 mb-6">
                                            <p>Shipping</p>
                                            <p>Free</p>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-4">
                                            <p>Total</p>
                                            <p>₹{totalamount.toFixed(2)}</p>
                                        </div>
                                    </div>

                                    <div className="mt-6 space-y-4">
                                        <button
                                            onClick={handlePayment}
                                            disabled={item.length === 0}
                                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white ${item.length === 0 
                                                ? 'bg-gray-400 cursor-not-allowed' 
                                                : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300`}
                                        >
                                            Checkout
                                        </button>
                                        <button
                                            onClick={() => dispatch(clearcart())}
                                            disabled={item.length === 0}
                                            className={`w-full flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-lg font-medium ${item.length === 0 
                                                ? 'text-gray-400 bg-gray-100 cursor-not-allowed' 
                                                : 'text-gray-700 bg-white hover:bg-gray-50'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300`}
                                        >
                                            Clear Cart
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;