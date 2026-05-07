const bcrypt = require('bcryptjs');

async function test() {
    const hash = '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa';
    const pass = 'password123';
    try {
        const isMatch = await bcrypt.compare(pass, hash);
        console.log('Match:', isMatch);
    } catch (e) {
        console.error('Error:', e);
    }
}
test();
