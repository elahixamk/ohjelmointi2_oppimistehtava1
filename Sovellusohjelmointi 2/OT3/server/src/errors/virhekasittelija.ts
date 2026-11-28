import type { NextFunction, Request, Response } from 'express';

export class Virhe extends Error {
  status: number;
  viesti: string;

  constructor(status?: number, viesti?: string) {
    super();
    this.status = status || 500;
    this.viesti = viesti || 'Palvelimella tapahtui odottamaton virhe';
  }
}

const virhekasittelija = (err: Virhe, req: Request, res: Response, next: NextFunction) => {
  res.status(err.status).json({ virhe: err.viesti });
};

export default virhekasittelija;