import {getDb,closeDb} from './server/src/config/db.js';
const db=getDb();
const cats=await db('categories').select('id','parent_id','name_sr','slug','image_url').orderBy('sort_order');
for(const c of cats) console.log(JSON.stringify(c));
await closeDb();
