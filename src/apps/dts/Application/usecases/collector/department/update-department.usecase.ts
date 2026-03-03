import { Inject, Injectable } from '@nestjs/common';
import { IDepartmentRepository } from 'src/apps/dts/Domain';
import { DEPARTMENT_REPO } from '../../../tokens';

@Injectable()
export class UpdateDepartmentUseCase {
    constructor(
        @Inject(DEPARTMENT_REPO) private readonly departmentRepo: IDepartmentRepository,
    ) { }

    async execute(id: string, dto: Partial<{ department: string; active: boolean }>) {
        return this.departmentRepo.update(id, dto);
    }
}
