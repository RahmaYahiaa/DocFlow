/**
 * @swagger
 * tags:
 *   name: User Authentication
 *   description: User authentication and profile management endpoints
 */

/**
 * @swagger
 * /api/user/register:
 *   post:
 *     tags: [User Authentication]
 *     summary: Register new user and send OTP
 *     description: Creates a new user account and sends verification OTP to email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ahmed Mohamed
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 example: password123
 *             required: [name, email, password]
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User registered. Please verify your email with the OTP sent.
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing Details
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */

/**
 * @swagger
 * /api/user/verify:
 *   post:
 *     tags: [User Authentication]
 *     summary: Verify user with OTP
 *     description: Verifies the user's email using the OTP sent during registration
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               otpCode:
 *                 type: string
 *                 pattern: ^\d{6}$
 *                 example: "123456"
 *             required: [email, otpCode]
 *     responses:
 *       200:
 *         description: Email verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Email verified successfully
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Invalid or expired OTP
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid or expired OTP
 */

/**
 * @swagger
 * /api/user/login:
 *   post:
 *     tags: [User Authentication]
 *     summary: User login
 *     description: Authenticates user and returns access and refresh tokens
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *             required: [email, password]
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User logged in successfully
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 refreshToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid credentials
 *       401:
 *         description: Email not verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Email not verified. Please verify your email.
 */

/**
 * @swagger
 * /api/user/refresh:
 *   post:
 *     tags: [User Authentication]
 *     summary: Refresh access token
 *     description: Generates new access token using refresh token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *             required: [refreshToken]
 *     responses:
 *       200:
 *         description: Token refreshed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Refresh token required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Refresh token is required
 *       401:
 *         description: Invalid refresh token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid refresh token
 */

/**
 * @swagger
 * /api/user/logout:
 *   delete:
 *     tags: [User Authentication]
 *     summary: Logout user
 *     description: Logs out the current user session
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Logout successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User logged out successfully
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Not Authorized. Login Again
 */

/**
 * @swagger
 * /api/user/forgot-password:
 *   post:
 *     tags: [User Authentication]
 *     summary: Send password reset code
 *     description: Sends password reset code to user's email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *             required: [email]
 *     responses:
 *       200:
 *         description: Reset code sent
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Password reset code sent to your email
 *       400:
 *         description: Invalid email
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Enter a valid email
 */

/**
 * @swagger
 * /api/user/verify-reset-code:
 *   post:
 *     tags: [User Authentication]
 *     summary: Verify password reset code
 *     description: Verifies the password reset code sent to user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               resetCode:
 *                 type: string
 *                 pattern: ^\d{6}$
 *                 example: "123456"
 *             required: [email, resetCode]
 *     responses:
 *       200:
 *         description: Reset code verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Reset code verified. You can now reset your password.
 *       400:
 *         description: Invalid reset code
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid or expired reset code
 */

/**
 * @swagger
 * /api/user/reset-password:
 *   put:
 *     tags: [User Authentication]
 *     summary: Reset password
 *     description: Resets user password using reset code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ahmed@example.com
 *               resetCode:
 *                 type: string
 *                 pattern: ^\d{6}$
 *                 example: "123456"
 *               newPassword:
 *                 type: string
 *                 minLength: 8
 *                 example: newpassword123
 *             required: [email, resetCode, newPassword]
 *     responses:
 *       200:
 *         description: Password reset successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Password reset successfully
 *       400:
 *         description: Invalid reset code or password
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid or expired reset code
 */

/**
 * @swagger
 * tags:
 *   name: User Profile
 *   description: User profile management endpoints
 */

/**
 * @swagger
 * /api/user/get-profile:
 *   get:
 *     tags: [User Profile]
 *     summary: Get user profile
 *     description: Retrieves the current user's profile information
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 userData:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: Ahmed Mohamed
 *                     email:
 *                       type: string
 *                       example: ahmed@example.com
 *                     role:
 *                       type: string
 *                       example: user
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Not Authorized. Login Again
 */

/**
 * @swagger
 * /api/user/update-profile:
 *   put:
 *     tags: [User Profile]
 *     summary: Update user profile
 *     description: Updates the current user's profile information
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *               name:
 *                 type: string
 *                 example: Ahmed Mohamed
 *               phone:
 *                 type: string
 *                 example: +201234567890
 *               address:
 *                 type: object
 *                 example:
 *                   line1: 123 Cairo St
 *                   city: Cairo
 *                   country: Egypt
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: 1990-05-15
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *                 example: Male
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Profile image file
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Profile updated successfully
 *       400:
 *         description: Missing details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing Details
 */

/**
 * @swagger
 * tags:
 *   name: Appointments
 *   description: Appointment management endpoints
 */

/**
 * @swagger
 * /api/user/book-appointment:
 *   post:
 *     tags: [Appointments]
 *     summary: Book appointment
 *     description: Books an appointment with a doctor
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *               docId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439021
 *               slotDate:
 *                 type: string
 *                 format: date
 *                 example: 2025-10-05
 *               slotTime:
 *                 type: string
 *                 example: 10:00 AM
 *               specialty:
 *                 type: string
 *                 example: Cardiology
 *             required: [userId, slotDate, slotTime]
 *     responses:
 *       200:
 *         description: Appointment booked successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Appointment booked successfully
 *                 appointmentId:
 *                   type: string
 *                   example: 507f1f77bcf86cd799439031
 *       400:
 *         description: Missing details or slot not available
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing Details
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Not Authorized. Login Again
 */

/**
 * @swagger
 * /api/user/appointments:
 *   get:
 *     tags: [Appointments]
 *     summary: Get user appointments
 *     description: Retrieves all appointments for the current user
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 appointments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439031
 *                       docdata:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: Dr. Khaled Hassan
 *                           specialty:
 *                             type: string
 *                             example: Cardiology
 *                       slotDate:
 *                         type: string
 *                         example: 2025-10-05
 *                       slotTime:
 *                         type: string
 *                         example: 10:00 AM
 *                       amount:
 *                         type: number
 *                         example: 200
 *                       cancelled:
 *                         type: boolean
 *                         example: false
 *                       payment:
 *                         type: boolean
 *                         example: true
 *       400:
 *         description: User ID required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User ID is required
 */

/**
 * @swagger
 * /api/user/cancel-appointment:
 *   post:
 *     tags: [Appointments]
 *     summary: Cancel appointment
 *     description: Cancels an existing appointment
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *               appointmentId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439031
 *             required: [userId, appointmentId]
 *     responses:
 *       200:
 *         description: Appointment cancelled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Appointment cancelled successfully
 *       400:
 *         description: Missing details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing user ID or appointment ID
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Not Authorized. Login Again
 */

/**
 * @swagger
 * tags:
 *   name: Medical History
 *   description: Medical history management endpoints
 */

/**
 * @swagger
 * /api/user/add-medical-history:
 *   post:
 *     tags: [Medical History]
 *     summary: Add medical history entry
 *     description: Adds a new entry to user's medical history
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *               diagnosis:
 *                 type: string
 *                 example: Hypertension
 *               notes:
 *                 type: string
 *                 example: Patient reports mild symptoms
 *             required: [userId, diagnosis]
 *     responses:
 *       200:
 *         description: Medical history added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Medical history added successfully
 *       400:
 *         description: Missing details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing Details
 */

/**
 * @swagger
 * /api/user/get-medical-history:
 *   get:
 *     tags: [Medical History]
 *     summary: Get user medical history
 *     description: Retrieves user's medical history entries
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Medical history retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 medicalHistory:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       visitDate:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-10-02T12:00:00.000Z
 *                       diagnosis:
 *                         type: string
 *                         example: Hypertension
 *                       notes:
 *                         type: string
 *                         example: Patient reports mild symptoms
 *       400:
 *         description: User ID required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User ID is required
 */

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Payment management endpoints
 */

/**
 * @swagger
 * /api/user/process-payment:
 *   post:
 *     tags: [Payments]
 *     summary: Process appointment payment
 *     description: Processes payment for an appointment using Stripe
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               appointmentId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439031
 *               amount:
 *                 type: number
 *                 example: 200
 *             required: [appointmentId, amount]
 *     responses:
 *       200:
 *         description: Payment processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 clientSecret:
 *                   type: string
 *                   example: pi_1234567890abcdef
 *       400:
 *         description: Missing details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Missing Details
 */

/**
 * @swagger
 * /api/user/payments:
 *   get:
 *     tags: [Payments]
 *     summary: Get user payments
 *     description: Retrieves payment history for the current user
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 payments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       appointmentId:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439031
 *                       amount:
 *                         type: number
 *                         example: 200
 *                       status:
 *                         type: string
 *                         enum: [pending, completed, failed]
 *                         example: completed
 *                       paymentIntentId:
 *                         type: string
 *                         example: pi_1234567890abcdef
 *       400:
 *         description: User ID required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User ID is required
 */

/**
 * @swagger
 * tags:
 *   name: Recommendations
 *   description: Doctor recommendation endpoints
 */

/**
 * @swagger
 * /api/user/recommendations:
 *   get:
 *     tags: [Recommendations]
 *     summary: Get personalized doctor recommendations
 *     description: Returns doctor recommendations based on user's appointment history
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Access token
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Recommendations retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 recommendedDoctors:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439021
 *                       name:
 *                         type: string
 *                         example: Dr. Khaled Hassan
 *                       specialty:
 *                         type: string
 *                         example: Cardiology
 *                       fees:
 *                         type: number
 *                         example: 200
 *                       available:
 *                         type: boolean
 *                         example: true
 *       400:
 *         description: User ID required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: User ID is required
 */
