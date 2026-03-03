import { Inject, Injectable } from '@nestjs/common';
import { IDepartmentRepository } from 'src/apps/dts/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';

@Injectable()
export class RemoveReasonUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository,
    ) { }

    async execute(id: string, reason: string) {
        return this.departmentRepo.removeReason(id, reason);
    }
}
