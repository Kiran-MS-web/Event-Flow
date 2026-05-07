const db = require('./db');

async function test() {
    try {
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', ['admin@event.com']);
        console.log(users);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
test();
