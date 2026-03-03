import { Inject, Injectable } from '@nestjs/common';
import { ILineRepository } from 'src/apps/dts/Domain';
import { LINE_REPO } from '../../../tokens';

@Injectable()
export class UpdateLineUseCase {
    constructor(
        @Inject(LINE_REPO) private readonly lineRepo: ILineRepository,
    ) { }

    async execute(id: string, dto: Partial<{ name: string; standardOutput: number; active: boolean }>) {
        return this.lineRepo.update(id, dto);
    }
}
