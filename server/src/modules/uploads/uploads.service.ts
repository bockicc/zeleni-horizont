import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { getDb } from '../../config/db.js';
import { uploadConfig, ensureUploadDir } from '../../config/upload.js';
import { HttpError } from '../../utils/httpError.js';
import { dbBool, dbNow, fromDbBool, toIso } from '../../utils/db.js';

ensureUploadDir();

export const uploadsService = {
  saveImageFile(file: Express.Multer.File) {
    if (!uploadConfig.allowedMimeTypes.includes(file.mimetype as any)) {
      throw new HttpError(400, 'Nepodržan format slike.', 'INVALID_FILE_TYPE');
    }
    const ext = path.extname(file.originalname).toLowerCase() || '.webp';
    const name = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
    const fullPath = path.join(uploadConfig.dir, name);
    fs.writeFileSync(fullPath, file.buffer);
    return { url: `/uploads/${name}`, filename: name };
  },

  async addPlantImage(plantId: number, input: { url: string; altSr?: string; sortOrder?: number; isPrimary?: boolean }) {
    const db = getDb();
    const plant = await db('plants').where({ id: plantId }).first();
    if (!plant) throw new HttpError(404, 'Biljka nije pronađena.', 'NOT_FOUND');

    if (input.isPrimary) {
      await db('plant_images').where({ plant_id: plantId }).update({ is_primary: dbBool(false) });
    }

    const payload = {
      plant_id: plantId,
      url: input.url,
      alt_sr: input.altSr ?? '',
      sort_order: Number(input.sortOrder ?? 0),
      is_primary: dbBool(Boolean(input.isPrimary)),
      created_at: dbNow(),
    };
    await db('plant_images').insert(payload);
    const row = await db('plant_images').where({ plant_id: plantId, url: input.url }).orderBy('id', 'desc').first();
    return {
      id: row.id, plantId: row.plant_id, url: row.url, altSr: row.alt_sr ?? '',
      sortOrder: Number(row.sort_order ?? 0), isPrimary: fromDbBool(row.is_primary), createdAt: toIso(row.created_at),
    };
  },

  async removePlantImage(imageId: number) {
    const db = getDb();
    const row = await db('plant_images').where({ id: imageId }).first();
    if (!row) throw new HttpError(404, 'Slika nije pronađena.', 'NOT_FOUND');
    await db('plant_images').where({ id: imageId }).delete();
    // Local file cleanup only for local uploads
    if (typeof row.url === 'string' && row.url.startsWith('/uploads/')) {
      const filePath = path.join(uploadConfig.dir, path.basename(row.url));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    return { id: imageId };
  },
};
