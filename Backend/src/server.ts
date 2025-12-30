import app from './app';
import db from './db';

const port = 3000;

async function start() {
    db.connect();
    app.listen(port, () => { console.log(`Example app listening on port ${port}`); });
}

start();