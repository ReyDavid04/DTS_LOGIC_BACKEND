import { Inject, Injectable } from '@nestjs/common';
import { ILineRepository } from 'src/apps/dts/Domain';
import { LINE_REPO } from '../../../tokens';

@Injectable()
export class RemoveStageUseCase {
    constructor(
        @Inject(LINE_REPO) private readonly lineRepo: ILineRepository,
    ) { }

    async execute(lineId: string, stageId: string) {
        return this.lineRepo.removeStage(lineId, stageId);
    }
}
