import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { Virhe } from '../errors/virhekasittelija';
import { prisma } from '../lib/prisma';

const henkilostoRouter = Router();

henkilostoRouter.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
const henkilot = await prisma.henkilo.findMany();

    if (henkilot.length === 0) {
      return next(new Virhe(404, 'Henkilötietoja ei löytynyt'));
    }

    res.json(henkilot);
  } catch (e: any) {
    next(new Virhe());
  }
});

export default henkilostoRouter;

