import Header from "./Header";
import HomePage from "./HomePage";
import ProductPage from "./ProductPage";
import RegisterPage from "./RegisterPage";
import ShoppingCart from "./ShoppingCart";
import LoginPage from "./LoginPage";
import LogoutPage from "./LogoutPage"
import ProfilePage from "./ProfilePage";

import Navbar from "./Navbar";
import "./App.css"

// Route refers to one URL in your app
// Switch can store many routes
import { Route, Switch } from 'wouter'
import FlashMessage from "./FlashMessage";


export default function App() {
  return <>

    <Navbar />
    <FlashMessage/>
    <Header />

    {/* the area of the visible component that changes depending on the url
is the switch */}
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/products" component={ProductPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/cart" component={ShoppingCart}/>
      <Route path="/login" component={LoginPage}/>
      <Route path="/logout" component={LogoutPage}/>
      <Route path="/profile" component={ProfilePage}/>
    </Switch>

    <footer className="bg-dark text-white text-center py-3">
      <div className="container">
        <p>&copy; 2023 E-Shop. All rights reserved.</p>
      </div>
    </footer>

  </>
}