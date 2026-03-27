import express, { Request, Response } from 'express';
import Joi from 'joi';
import { pool } from '../config/database';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();

// Validation schemas
const pharmacySchema = Joi.object({
  name: Joi.string().required(),
  address: Joi.string().required(),
  phone: Joi.string().required(),
  email: Joi.string().email().required(),
  licenseNumber: Joi.string().required(),
  status: Joi.string().valid('active', 'inactive', 'pending').default('active')
});

const updatePharmacySchema = pharmacySchema.fork(['name', 'address', 'phone', 'email', 'licenseNumber'], (schema) => schema.optional());

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

/**
 * @swagger
 * components:
 *   schemas:
 *     Pharmacy:
 *       type: object
 *       required:
 *         - name
 *         - address
 *         - phone
 *         - email
 *         - licenseNumber
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         name:
 *           type: string
 *         address:
 *           type: string
 *         phone:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         licenseNumber:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, inactive, pending]
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /pharmacy:
 *   get:
 *     summary: Get all pharmacies
 *     tags: [Pharmacy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive, pending]
 *     responses:
 *       200:
 *         description: List of pharmacies
 */
router.get('/', authenticateToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM pharmacies';
    let countQuery = 'SELECT COUNT(*) FROM pharmacies';
    const params: any[] = [];
    
    if (status) {
      query += ' WHERE status = $1';
      countQuery += ' WHERE status = $1';
      params.push(status);
    }
    
    query += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const [pharmaciesResult, countResult] = await Promise.all([
      pool.query(query, params),
      pool.query(countQuery, status ? [status] : [])
    ]);

    const total = parseInt(countResult.rows[0]?.count || '0');
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: {
        pharmacies: pharmaciesResult.rows.map(row => ({
          id: row.id,
          name: row.name,
          address: row.address,
          phone: row.phone,
          email: row.email,
          licenseNumber: row.license_number,
          status: row.status,
          createdAt: row.created_at,
          updatedAt: row.updated_at
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get pharmacies error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

/**
 * @swagger
 * /pharmacy:
 *   post:
 *     summary: Create a new pharmacy
 *     tags: [Pharmacy]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pharmacy'
 *     responses:
 *       201:
 *         description: Pharmacy created successfully
 *       400:
 *         description: Invalid input
 *       403:
 *         description: Insufficient permissions
 */
router.post('/', authenticateToken, authorizeRoles('admin', 'pharmacist'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { error, value } = pharmacySchema.validate(req.body);
    if (error) {
      res.status(400).json({
        success: false,
        error: { message: error.details[0]?.message }
      });
      return;
    }

    const { name, address, phone, email, licenseNumber, status } = value;

    // Check if pharmacy with same license number exists
    const existingPharmacy = await pool.query('SELECT id FROM pharmacies WHERE license_number = $1', [licenseNumber]);
    if (existingPharmacy.rows.length > 0) {
      res.status(400).json({
        success: false,
        error: { message: 'Pharmacy with this license number already exists' }
      });
      return;
    }

    const newPharmacy = await pool.query(
      'INSERT INTO pharmacies (name, address, phone, email, license_number, status, created_by) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, address, phone, email, licenseNumber, status, req.user?.id]
    );

    const pharmacy = newPharmacy.rows[0];

    res.status(201).json({
      success: true,
      data: {
        pharmacy: {
          id: pharmacy.id,
          name: pharmacy.name,
          address: pharmacy.address,
          phone: pharmacy.phone,
          email: pharmacy.email,
          licenseNumber: pharmacy.license_number,
          status: pharmacy.status,
          createdAt: pharmacy.created_at,
          updatedAt: pharmacy.updated_at
        }
      }
    });
  } catch (error) {
    console.error('Create pharmacy error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

/**
 * @swagger
 * /pharmacy/{id}:
 *   get:
 *     summary: Get pharmacy by ID
 *     tags: [Pharmacy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pharmacy details
 *       404:
 *         description: Pharmacy not found
 */
router.get('/:id', authenticateToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const pharmacyResult = await pool.query('SELECT * FROM pharmacies WHERE id = $1', [id]);

    if (pharmacyResult.rows.length === 0) {
      res.status(404).json({
        success: false,
        error: { message: 'Pharmacy not found' }
      });
      return;
    }

    const pharmacy = pharmacyResult.rows[0];

    res.status(200).json({
      success: true,
      data: {
        pharmacy: {
          id: pharmacy.id,
          name: pharmacy.name,
          address: pharmacy.address,
          phone: pharmacy.phone,
          email: pharmacy.email,
          licenseNumber: pharmacy.license_number,
          status: pharmacy.status,
          createdAt: pharmacy.created_at,
          updatedAt: pharmacy.updated_at
        }
      }
    });
  } catch (error) {
    console.error('Get pharmacy error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

/**
 * @swagger
 * /pharmacy/{id}:
 *   put:
 *     summary: Update pharmacy
 *     tags: [Pharmacy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pharmacy'
 *     responses:
 *       200:
 *         description: Pharmacy updated successfully
 *       404:
 *         description: Pharmacy not found
 *       403:
 *         description: Insufficient permissions
 */
router.put('/:id', authenticateToken, authorizeRoles('admin', 'pharmacist'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { error, value } = updatePharmacySchema.validate(req.body);
    
    if (error) {
      res.status(400).json({
        success: false,
        error: { message: error.details[0]?.message }
      });
      return;
    }

    // Check if pharmacy exists
    const existingPharmacy = await pool.query('SELECT id FROM pharmacies WHERE id = $1', [id]);
    if (existingPharmacy.rows.length === 0) {
      res.status(404).json({
        success: false,
        error: { message: 'Pharmacy not found' }
      });
      return;
    }

    const updateFields = Object.keys(value).filter(key => value[key] !== undefined);
    if (updateFields.length === 0) {
      res.status(400).json({
        success: false,
        error: { message: 'No fields to update' }
      });
      return;
    }

    const setClause = updateFields.map((field, index) => {
      const dbField = field === 'licenseNumber' ? 'license_number' : field;
      return `${dbField} = $${index + 2}`;
    }).join(', ');

    const values = updateFields.map(field => value[field]);
    
    const updateQuery = `UPDATE pharmacies SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`;
    const updatedPharmacy = await pool.query(updateQuery, [id, ...values]);

    const pharmacy = updatedPharmacy.rows[0];

    res.status(200).json({
      success: true,
      data: {
        pharmacy: {
          id: pharmacy.id,
          name: pharmacy.name,
          address: pharmacy.address,
          phone: pharmacy.phone,
          email: pharmacy.email,
          licenseNumber: pharmacy.license_number,
          status: pharmacy.status,
          createdAt: pharmacy.created_at,
          updatedAt: pharmacy.updated_at
        }
      }
    });
  } catch (error) {
    console.error('Update pharmacy error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

/**
 * @swagger
 * /pharmacy/{id}:
 *   delete:
 *     summary: Delete pharmacy
 *     tags: [Pharmacy]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pharmacy deleted successfully
 *       404:
 *         description: Pharmacy not found
 *       403:
 *         description: Insufficient permissions
 */
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const deleteResult = await pool.query('DELETE FROM pharmacies WHERE id = $1 RETURNING id', [id]);

    if (deleteResult.rows.length === 0) {
      res.status(404).json({
        success: false,
        error: { message: 'Pharmacy not found' }
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { message: 'Pharmacy deleted successfully' }
    });
  } catch (error) {
    console.error('Delete pharmacy error:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Internal server error' }
    });
  }
});

export default router;