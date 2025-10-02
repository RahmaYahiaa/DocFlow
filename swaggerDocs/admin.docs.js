/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin management endpoints
 */

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     tags: [Admin]
 *     summary: List all users
 *     description: Retrieves list of all users (admin access only)
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Admin access token
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Users list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439011
 *                       name:
 *                         type: string
 *                         example: Ahmed Mohamed
 *                       email:
 *                         type: string
 *                         example: ahmed@example.com
 *                       role:
 *                         type: string
 *                         example: user
 *       401:
 *         description: Admin access required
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
 *                   example: Access denied. Admins only
 */

/**
 * @swagger
 * /api/admin/doctors/add:
 *   post:
 *     tags: [Admin]
 *     summary: Add doctor
 *     description: Adds a new doctor to the system (admin access only)
 *     parameters:
 *       - name: atoken
 *         in: header
 *         description: Admin access token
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
 *               name:
 *                 type: string
 *                 example: Dr. Khaled Hassan
 *               email:
 *                 type: string
 *                 format: email
 *                 example: dr.khaled@example.com
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 example: doctor123
 *               image:
 *                 type: string
 *                 format: uri
 *                 example: https://res.cloudinary.com/demo/image/upload/v1234567890/doctor1.jpg
 *               speciality:
 *                 type: string
 *                 example: Cardiology
 *               degree:
 *                 type: string
 *                 example: MD in Cardiology
 *               experience:
 *                 type: number
 *                 example: 10
 *               about:
 *                 type: string
 *                 example: Experienced cardiologist with a focus on heart disease prevention and treatment.
 *               fees:
 *                 type: number
 *                 example: 200
 *               address:
 *                 type: object
 *                 properties:
 *                   line1:
 *                     type: string
 *                     example: 123 Cairo St
 *                   city:
 *                     type: string
 *                     example: Cairo
 *                   country:
 *                     type: string
 *                     example: Egypt
 *                   line2:
 *                     type: string
 *                     example: Near Nile Hospital
 *                 required: [line1, city, country]
 *               available:
 *                 type: boolean
 *                 example: true
 *             required: [name, email, password, image, speciality, degree, experience, about, fees, address]
 *     responses:
 *       201:
 *         description: Doctor added successfully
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
 *                   example: Doctor added successfully
 *                 doctorId:
 *                   type: string
 *                   example: 507f1f77bcf86cd799439021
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
 *                   example: Missing required fields
 *       401:
 *         description: Admin access required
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
 *                   example: Access denied. Admins only
 */
