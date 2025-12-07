import Advertisement from "./components/Advertisement";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import { Route, Routes } from "react-router-dom";

// Existing Pages
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CartPage from "./pages/CartPage";
import Payment from "./pages/Payment";
import YourOrder from "./pages/YourOrder";
import ThankYou from "./components/ThankYou";
import SelectedCategory from "./pages/SelectedCategory";

// User Pages
import UserDashboard from "./pages/User/UserDashboard";
import ContributePost from "./pages/User/ContributePost";

// Admin Pages
import DashBoard from "./pages/Admin/DashBoard";
import CreatePost from "./pages/Admin/CreatePost";
import CreateCategory from "./pages/Admin/CreateCategory";
import AllPost from "./pages/Admin/AllPost";
import AllTrip from "./pages/Admin/AllTrip";
import UpdatePost from "./pages/Admin/UpdatePost";
import Details from "./pages/Admin/Details";

// Protected Routes
import PrivateRoute from "./components/Routes/Admin";
import UserRoutes from "./components/Routes/Private";

// NEW PAGES YOU REQUESTED
import Discover from "./pages/Discover";
import Activities from "./pages/Activities";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HotelPage from "./pages/HotelPage"; // if you created it

function App() {
  return (
    <>
      {/* Always Visible Navbar */}
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<HomePage />} />

        {/* Newly Added Pages */}
        <Route path="/discover" element={<Discover />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Hotel Dynamic Page */}
        <Route path="/hotel/:id" element={<HotelPage />} />

        {/* Existing Public Routes */}
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/category/:slug" element={<SelectedCategory />} />

        {/* USER PROTECTED ROUTES */}
        <Route path="/user" element={<UserRoutes />}>
          <Route path="" element={<UserDashboard />} />
          <Route path="your-order" element={<YourOrder />} />
          <Route path="create-post" element={<ContributePost />} />
        </Route>

        {/* ADMIN PROTECTED ROUTES */}
        <Route path="/admin" element={<PrivateRoute />}>
          <Route path="" element={<DashBoard />} />
          <Route path="create-post" element={<CreatePost />} />
          <Route path="create-category" element={<CreateCategory />} />
          <Route path="all-post" element={<AllPost />} />
          <Route path="details" element={<Details />} />
          <Route path="all-booking" element={<AllTrip />} />
          <Route path="post/:slug" element={<UpdatePost />} />
        </Route>
      </Routes>

      {/* Bottom Sections */}
      <Advertisement />
      <Footer />
    </>
  );
}

export default App;
