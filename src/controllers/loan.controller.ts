import { Request, Response } from 'express';

export class LoanController {

    public static createLoan = (
        req: Request,
        res: Response
    ): void => {

        // TODO: llamar al servicio y responder 201 cuando exista.

        res.status(501).json({
            success: false,
            message: 'El registro de préstamos todavía no está implementado.'
        });
    };
}
