const bcrypt = require('bcryptjs');
const db = require('./db');

async function updatePasswords() {
    try {
        const passwordHash = await bcrypt.hash('password123', 10);
        const adminHash = await bcrypt.hash('admin123', 10);

        // Update participants
        const [res1] = await db.execute(
            'UPDATE users SET password = ? WHERE user_id IN (2, 3, 4, 5)',
            [passwordHash]
        );
        console.log('Participants updated:', res1.affectedRows);

        // Update admin2
        const [res2] = await db.execute(
            'UPDATE users SET password = ? WHERE user_id = 6',
            [adminHash]
        );
        console.log('Admin updated:', res2.affectedRows);
        
        // Also update Super Admin just in case it was wrong
        const [res3] = await db.execute(
            'UPDATE users SET password = ? WHERE user_id = 1',
            [adminHash]
        );
        console.log('Super Admin updated:', res3.affectedRows);

        console.log('All passwords successfully updated!');
    } catch (e) {
        console.error('Error updating passwords:', e);
    } finally {
        process.exit();
    }
}

updatePasswords();
