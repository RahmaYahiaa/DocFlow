/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Doctor management endpoints
 */

/**
 * @swagger
 * /api/doctor/list:
 *   get:
 *     tags: [Doctors]
 *     summary: List doctors
 *     description: Retrieves list of doctors with optional filtering
 *     parameters:
 *       - name: specialty
 *         in: query
 *         description: Filter by specialty
 *         required: false
 *         schema:
 *           type: string
 *           example: Cardiology
 *       - name: available
 *         in: query
 *         description: Filter by availability
 *         required: false
 *         schema:
 *           type: boolean
 *           example: true
 *     responses:
 *       200:
 *         description: Doctors list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 doctors:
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
 *                       slots_booked:
 *                         type: object
 *                         example:
 *                           "2025-10-05": ["09:00 AM"]
 */
