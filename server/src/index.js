// Long-running server: `npm start` (local, Hostinger Node.js app, Render, VPS).
import app, { ensureReady } from './app.js';

const port = Number(process.env.PORT) || 5000;
ensureReady()
  .then(() => app.listen(port, () => console.log(`DevHusTech API listening on :${port}`)))
  .catch((e) => {
    console.error('Could not start:', e.message);
    process.exit(1);
  });
