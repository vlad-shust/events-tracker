import { createTrackerServer } from './trackerServer.js';
import { createPagesServer } from './pagesServer.js';
import { TRACKER_PORT, PAGES_PORT } from './config.js';

const main = async () => {
  const tracker = await createTrackerServer();
  const pages = await createPagesServer();

  await tracker.listen({ port: TRACKER_PORT });
  await pages.listen({ port: PAGES_PORT });
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
