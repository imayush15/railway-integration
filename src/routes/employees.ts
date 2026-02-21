import { Router, type Request, type Response } from 'express';
import client from '../db/connection';

const router: Router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await client.query('SELECT * FROM employees');
    res.json(result.rows);
  } catch (err) {
    console.error('Error querying employees:', err);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

router.post('/add', async(_req: Request, _res: Response) => {
    try {
        console.log(_req.body);
        const {fname, lname, email, salary, emp_id} = _req.body;
        const result = await client.query('INSERT INTO employees (emp_id, fname, lname, email, salary) VALUES ($1, $2, $3, $4, $5)', [emp_id, fname, lname, email, salary]);
        _res.json({ message: 'Employee added successfully' });
    } catch (err) {
        console.error('Error adding employee:', err);
        _res.status(500).json({ error: 'Failed to add employee' });
    }
})

router.put('/update', async(_req: Request, _res: Response) => {
    try {
        console.log(_req.body);
        const {emp_id, salary} = _req.body;
        const result = await client.query('UPDATE employees SET salary = $1 WHERE emp_id = $2', [salary, emp_id]);
        _res.json({ message: 'Employee updated successfully' });
    } catch (err) {
        console.error('Error updating employee:', err);
        _res.status(500).json({ error: 'Failed to update employee' });
    }
})

router.delete('/delete', async(_req: Request, _res: Response) => {
    try {
        console.log(_req.body);
        const {emp_id} = _req.body;
        const result = await client.query('DELETE FROM employees WHERE emp_id = $1', [emp_id]);
        _res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        console.error('Error deleting employee:', err);
        _res.status(500).json({ error: 'Failed to delete employee' });
    }
})

export default router;
