
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import UserRegister from "../pages/UserRegister";
import ProviderRegister from "../pages/ProviderRegister";
import CategoryDetails from "../pages/CategoryDetails";

import ProtectedRoute from "../components/ProtectedRoute";

// User Pages
import UserDashboard from "../user/UserDashboard";
import UserProfile from "../user/UserProfile";
import ViewCategories from "../user/ViewCategories";
import ViewServices from "../user/ViewServices";
import SearchServices from "../user/SearchServices";
import ViewProviders from "../user/ViewProviders";
import ProviderDetails from "../user/ProviderDetails";
import CreateBooking from "../user/CreateBooking";
import ViewBookings from "../user/ViewBookings";
import CancelBooking from "../user/CancelBooking";
import AddReview from "../user/AddReview";
import ViewReviews from "../user/ViewReviews";
import UserChangePassword from "../user/ChangePassword";


// Provider Pages
import ProviderDashboard from "../provider/ProviderDashboard";
import ProviderProfile from "../provider/ProviderProfile";
import AddService from "../provider/AddService";
import ProviderViewServices from "../provider/ViewServices";
import UpdateService from "../provider/UpdateService";
import DeleteService from "../provider/DeleteService";
import ProviderViewCategories from "../provider/ViewCategories";
import ProviderViewBookings from "../provider/ViewBookings";
import BookingDetails from "../provider/BookingDetails";
import AcceptBooking from "../provider/AcceptBooking";
import RejectBooking from "../provider/RejectBooking";
import UpdateBookingStatus from "../provider/UpdateBookingStatus";
import ProviderViewReviews from "../provider/ViewReviews";
import ProviderChangePassword from "../provider/ChangePassword";

// Admin Pages
import AdminDashboard from "../admin/AdminDashboard";
import ProviderApproval from "../admin/ProviderApproval";
import AddCategory from "../admin/AddCategory";
import AdminViewCategories from "../admin/ViewCategories";
import UpdateCategory from "../admin/UpdateCategory";
import DeleteCategory from "../admin/DeleteCategory";
import ViewUsers from "../admin/ViewUsers";
import AdminViewProviders from "../admin/ViewProviders";
import AdminViewBookings from "../admin/ViewBookings";
import AdminViewReviews from "../admin/ViewReviews";
import AdminChangePassword from "../admin/ChangePassword";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<UserRegister />} />
      <Route path="/provider-register" element={<ProviderRegister />} />
      <Route path="/category/:categoryId" element={<CategoryDetails />} />

      {/* User Routes */}
      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/categories" element={<ViewCategories />} />
        <Route path="/user/services" element={<ViewServices />} />
        <Route path="/user/search" element={<SearchServices />} />
        <Route path="/user/providers" element={<ViewProviders />} />
        <Route path="/user/provider/:id" element={<ProviderDetails />} />
        <Route path="/user/book/:id" element={<CreateBooking />} />
        <Route path="/user/bookings" element={<ViewBookings />} />
        <Route path="/user/cancel-booking/:id" element={<CancelBooking />} />
        <Route path="/user/add-review/:id" element={<AddReview />} />
        <Route path="/user/reviews" element={<ViewReviews />} />
        <Route path="/user/change-password" element={<UserChangePassword />} />
      </Route>

      {/* Provider Routes */}
      <Route element={<ProtectedRoute allowedRoles={["provider"]} />}>
        <Route path="/provider/dashboard" element={<ProviderDashboard />} />
        <Route path="/provider/profile" element={<ProviderProfile />} />
        <Route path="/provider/add-service" element={<AddService />} />
        <Route path="/provider/services" element={<ProviderViewServices />} />
        <Route path="/provider/update-service/:id" element={<UpdateService />} />
        <Route path="/provider/delete-service/:id" element={<DeleteService />} />
        <Route path="/provider/categories" element={<ProviderViewCategories />} />
        <Route path="/provider/bookings" element={<ProviderViewBookings />} />
        <Route path="/provider/booking/:id" element={<BookingDetails />} />
        <Route path="/provider/accept-booking/:id" element={<AcceptBooking />} />
        <Route path="/provider/reject-booking/:id" element={<RejectBooking />} />
        <Route path="/provider/update-booking/:id" element={<UpdateBookingStatus />} />
        <Route path="/provider/reviews" element={<ProviderViewReviews />} />
        <Route path="/provider/change-password" element={<ProviderChangePassword />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/provider-approval" element={<ProviderApproval />} />
        <Route path="/admin/add-category" element={<AddCategory />} />
        <Route path="/admin/categories" element={<AdminViewCategories />} />
        <Route path="/admin/update-category/:id" element={<UpdateCategory />} />
        <Route path="/admin/delete-category/:id" element={<DeleteCategory />} />
        <Route path="/admin/users" element={<ViewUsers />} />
        <Route path="/admin/providers" element={<AdminViewProviders />} />
        <Route path="/admin/bookings" element={<AdminViewBookings />} />
        <Route path="/admin/reviews" element={<AdminViewReviews />} />
        <Route path="/admin/change-password" element={<AdminChangePassword />} />
      </Route>

      {/* 404 Route */}
      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>404</h1>
            <p>Page not found</p>
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
