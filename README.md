# DocFlow API 

A healthcare appointment management platform built with **Node.js, Express, MongoDB, and Cloudinary**. It provides secure user authentication, doctor management, appointment booking, payment processing, and medical history management, with comprehensive API documentation via **Swagger UI**.

---

## 🧪 Features

- **Secure Authentication**: User registration, OTP verification, login, token refresh, and password reset.
- **User Profile Management**: Update and retrieve user profiles with image upload support.
- **Appointment Booking**: Book, view, and cancel appointments with doctors.
- **Medical History**: Add and retrieve medical history entries.
- **Payment Processing**: Secure payment processing for appointments using Stripe.
- **Doctor Management**: Admins can add and manage doctors; users can filter doctors by specialty and availability.
- **Personalized Recommendations**: Doctor recommendations based on user appointment history.
- **API Documentation**: Interactive Swagger UI for exploring and testing endpoints.

---

## 📚 Technologies Used

- **Node.js & Express**: Backend for building the API.
- **MongoDB**: Database for storing user, doctor, and appointment data.
- **Cloudinary**: For storing and managing profile images.
- **Swagger UI**: For API documentation.
- **Stripe**: For payment processing.
- **JWT**: For secure authentication.
- **CORS**: For enabling cross-origin requests.
- **dotenv**: For environment variable management.

---

## 🧪 API Endpoints

### User Authentication
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/register` | POST | Register user and send OTP |
| `/api/user/verify` | POST | Verify user with OTP |
| `/api/user/login` | POST | User login |
| `/api/user/refresh` | POST | Refresh JWT |
| `/api/user/logout` | DELETE | Logout user |
| `/api/user/forgot-password` | POST | Send password reset code |
| `/api/user/verify-reset-code` | POST | Verify password reset code |
| `/api/user/reset-password` | PUT | Change password |

### User Profile
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/get-profile` | GET | Get user profile |
| `/api/user/update-profile` | PUT | Update user profile (supports image upload) |

### Appointments
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/book-appointment` | POST | Book an appointment |
| `/api/user/appointments` | GET | Get user appointments |
| `/api/user/cancel-appointment` | POST | Cancel an appointment |

### Medical History
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/add-medical-history` | POST | Add medical history |
| `/api/user/get-medical-history` | GET | Get medical history |

### Payments
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/process-payment` | POST | Process appointment payment |
| `/api/user/payments` | GET | Get payment history |

### Recommendations
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/user/recommendations` | GET | Get personalized doctor recommendations |

### Admin
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/admin/users` | GET | List all users (admin only) |
| `/api/admin/doctors/add` | POST | Add a new doctor (admin only) |

### Doctors
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/doctor/list` | GET | List doctors with optional filtering |
  

---
## 🚀 View the Swagger documentation at:
http://localhost:5000/api-docs


