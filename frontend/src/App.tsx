import { BrowserRouter } from 'react-router-dom'
import { Route, Routes } from 'react-router-dom'
import NavbarComponent from './components/NavbarComponent'
import FooterSection from './components/FooterComponent'
import ContactComponent from './components/ContactComponent'
import LoginComponent from './components/LoginComponent'
import { createContext, useEffect, useState } from 'react'
import type { CartItem } from './model/CartItem'
import PerfumeByBrandNameComponent from './components/PerfumeByBrandNameComponent'
import PerfumeIngredientComponent from './components/PerfumeIngredientComponent'
import CartComponent from './components/PerfumeCartComponent'
import { UserProvider } from './context/UserContext'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import FloatingCart from './components/FloatingCartComponent'
import PerfumeComponent from './components/PerfumeListComponent'
import HomeComponent from './components/HomeComponent'
import RegisterComponent from './components/RegisterComponent'

export const CartContext = createContext<{
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
  removeFromCart: (item: CartItem) => void;
  incrementQuantity: (item: CartItem) => void;
  decrementQuantity: (item: CartItem) => void;
  changeToInputType: (item: CartItem) => void;
  addQuantity: (item: CartItem, quantity: number) => void;
  isCartVisible: boolean;
  setIsCartVisible: (visible: boolean) => void;
  lastAddedItem: CartItem | null;
  setLastAddedItem: (item: CartItem | null) => void;
  shouldPulseCart: boolean;
  triggerCartPulse: () => void;
}>({
  cartItems: [],
  addToCart: () => {},
  clearCart: () => {},
  removeFromCart: () => {},
  incrementQuantity: () => {},
  decrementQuantity: () => {},
  changeToInputType: () => {},
  addQuantity: () => {},
  isCartVisible: false,
  setIsCartVisible: () => {},
  lastAddedItem: null,
  setLastAddedItem: () => {},
  shouldPulseCart: false,
  triggerCartPulse: () => {},
});

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  const [isCartVisible, setIsCartVisible] = useState<boolean>(() => {
    const stored = localStorage.getItem("isCartVisible");
    return stored ? JSON.parse(stored) : true;
  });

  const [lastAddedItem, setLastAddedItem] = useState<CartItem | null>(null);
  const [shouldPulseCart, setShouldPulseCart] = useState(false);

  // Save cart items to localStorage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const setIsCartVisibleWithStorage = (visible: boolean) => {
    localStorage.setItem("isCartVisible", JSON.stringify(visible));
    setIsCartVisible(visible);
  };

  const triggerCartPulse = () => {
    setShouldPulseCart(true);
    setTimeout(() => setShouldPulseCart(false), 1000);
  };

  const addQuantity = (item: CartItem, quantity: number) => {
    setCartItems(
      cartItems.map((cartItem) =>
        cartItem.id === item.id 
          ? { ...cartItem, quantity, isInput: !cartItem.isInput } 
          : cartItem
      )
    );
  };

  const addToCart = (item: CartItem) => {
    if (duplicateDetect(item)) return;
    const newCartItems = [...cartItems, item];
    setCartItems(newCartItems);
    setLastAddedItem(item);
    triggerCartPulse();
    setIsCartVisibleWithStorage(true);
  };

  // const addToCart = (item) => {
  //   if (cartItems.find((i) => i.id === item.id)) return;
  //   setCartItems([...cartItems, item]);
  //   setLastAddedItem(item); // ✅ important
  //   setIsCartVisible(true);
  // };


  const changeToInputType = (item: CartItem) => {
    setCartItems(
      cartItems.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, isInput: !cartItem.isInput }
          : cartItem
      )
    );
  };

  // const incrementQuantity = (item: CartItem) => {
  //   setCartItems(
  //     cartItems.map((cartItem) =>
  //       cartItem.id === item.id
  //         ? { ...cartItem, quantity: cartItem.quantity + 1 }
  //         : cartItem
  //     )
  //   );
  // setShouldPulseCart(true);
  // setTimeout(() => setShouldPulseCart(false), 600); 
  // };

  const incrementQuantity = (item: CartItem) => {
  const updatedItems = cartItems.map(cartItem =>
    cartItem.id === item.id
      ? { ...cartItem, quantity: cartItem.quantity + 1 }
      : cartItem
  );
  setCartItems(updatedItems);
  triggerCartPulse();
};


  const decrementQuantity = (item: CartItem) => {
    setCartItems(
      cartItems.map((cartItem) =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity <= 1 ? 1 : cartItem.quantity - 1,
            }
          : cartItem
      )
    );
  };

  const duplicateDetect = (item: CartItem) =>
    cartItems.find((cartItem) => cartItem.id === item.id);

  const removeFromCart = (item: CartItem) => 
    setCartItems(cartItems.filter((cartItem) => cartItem.id !== item.id));

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
    setIsCartVisibleWithStorage(false);
  };

  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    changeToInputType,
    incrementQuantity,
    decrementQuantity,
    addQuantity,
    isCartVisible,
    setIsCartVisible: setIsCartVisibleWithStorage,
    lastAddedItem,
    setLastAddedItem,
    shouldPulseCart,
    triggerCartPulse,
  };

  return (
    <>
      <BrowserRouter>
        <UserProvider>
          <CartContext.Provider value={contextValue}>
            <NavbarComponent />
            <FloatingCart />
            <ToastContainer 
              position="bottom-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            <Routes>
              <Route path="/" element={<HomeComponent />} />
              <Route path="/brands" element={<HomeComponent />} />
              <Route path='/collection' element={<PerfumeComponent />} /> 
              <Route path="/brands/:brandName" element={<PerfumeByBrandNameComponent />} />
              <Route path="/brands/:brandName/:id" element={<PerfumeIngredientComponent />} />
              <Route path='/contact' element={<ContactComponent/>} />       
              <Route path='/login' element={<LoginComponent/>} />
              <Route path='/register' element={<RegisterComponent/>} />
              <Route path='/cart' element={<CartComponent />} />
            </Routes>
            <FooterSection />
          </CartContext.Provider>
        </UserProvider>
      </BrowserRouter>
    </>
  );
}