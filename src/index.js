import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NavBar from './component/navbar';
import Footer from './component/footer';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from './component/home';
import { CartProvider } from './context/CartContext';
import CartCard from './component/CartCard';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <CartProvider>
      <Router>
      <NavBar />
        <Switch>
          <Route exact path='/' children={() => <Home/>} />
          <Route path='/menu' children={() => <App />} />
          <Route path='/cart' children={() => <CartCard />} />
        </Switch>
        <Footer />
      </Router>
    </CartProvider>
  </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
