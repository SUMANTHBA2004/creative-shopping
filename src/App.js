import { Fragment } from "react";
import "./style.css";
import { Route, Routes } from "react-router-dom";

import CategoryProducts from "./app/Pages/Products/CategoryProducts";
import Contact from "./app/Pages/Contact";
import Home from "./app/Pages/HomePage/Home";
import PageNotFound from "./app/Pages/PageNotFound";
import AllProducts from "./app/Pages/Products/AllProducts";
import SingleProductDetails from "./app/Pages/Products/ProductDetails/SingleProductDetails";
import Cart from "./app/Pages/Cart";
import Buy from "./app/Pages/Buy";
import Login from "./app/Pages/Login";

import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Fragment>
      <Routes>
        {/* 🔓 PUBLIC ROUTE (NO LOGIN REQUIRED) */}
        <Route path="/login" element={<Login />} />

        {/* 🔐 PROTECTED ROUTES (LOGIN REQUIRED) */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="category/:categoryName"
          element={
            <ProtectedRoute>
              <CategoryProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="products"
          element={
            <ProtectedRoute>
              <AllProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="product/:productId"
          element={
            <ProtectedRoute>
              <SingleProductDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        <Route
          path="cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="buy/:productId"
          element={
            <ProtectedRoute>
              <Buy />
            </ProtectedRoute>
          }
        />

        {/* ❌ PAGE NOT FOUND */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Fragment>
  );
}

export default App;
