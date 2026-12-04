
import { Prisma, loans } from '@prisma/client';
import { prisma } from '../config/prisma';
import { ICreateLoanDTO } from '../dtos/loan.dto';
import { DomainError } from '../errors/domain.error';

import {
    Loan,
    LoanFilters,
    LoanRepository,
    LoanStatus
} from './loan.repository';

export class PrismaLoanRepository implements LoanRepository {

    private toDomain(row: loans): Loan {

        return {
            id: row.id.toString(),
            roomId: row.room_id,
            instructorId: row.instructor_id,
            guardaId: row.guarda_id,
            numeroPc: row.numero_pc,
            estado: row.estado as LoanStatus,
            createdAt: row.created_at.toISOString(),
            acceptedAt: row.accepted_at?.toISOString() ?? null
        };
    }

    public async create(
        input: ICreateLoanDTO
    ): Promise<Loan> {

        try {
            const row = await prisma.loans.create({
                data: {
                    room_id: input.roomId,
                    instructor_id: input.instructorId,
                    guarda_id: input.guardaId,
                    numero_pc: input.numeroPc
                }
            });

            return this.toDomain(row);

        } catch (error) {

            if (
                error instanceof
                Prisma.PrismaClientKnownRequestError
            ) {
                if (error.code === 'P2003') {
                    throw new DomainError(
                        'VALIDATION_ERROR',
                        'El ambiente o los usuarios indicados no existen.'
                    );
                }

                if (error.code === 'P2004') {
                    throw new DomainError(
                        'VALIDATION_ERROR',
                        'Los datos incumplen una restricción de la base de datos.'
                    );
                }
            }

            throw error;
        }
    }

    public async findAll(
        filters: LoanFilters = {}
    ): Promise<Loan[]> {

        const rows = await prisma.loans.findMany({
            where: filters.roomId
                ? { room_id: filters.roomId }
                : undefined,
            orderBy: {
                created_at: 'desc'
            }
        });

        return rows.map((row) => this.toDomain(row));
    }

    public async findById(
        id: string
    ): Promise<Loan | null> {

        const row = await prisma.loans.findUnique({
            where: {
                id: BigInt(id)
            }
        });

        return row ? this.toDomain(row) : null;
    }

    public async updateStatus(
        id: string,
        expectedStatus: LoanStatus,
        status: LoanStatus
    ): Promise<Loan | null> {

        const changed = await prisma.loans.updateMany({
            where: {
                id: BigInt(id),
                estado: expectedStatus
            },
            data: {
                estado: status,
                accepted_at:
                    status === 'APROBADO_Y_FIRMADO'
                        ? new Date()
                        : null
            }
        });

        if (changed.count === 0) {
            return null;
        }

        return this.findById(id);
    }
}
