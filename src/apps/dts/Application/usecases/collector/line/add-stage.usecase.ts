import { Inject, Injectable } from '@nestjs/common';
import { ILineRepository } from 'src/apps/dts/Domain';
import { LINE_REPO } from '../../../tokens';

@Injectable()
export class AddStageUseCase {
    constructor(
        @Inject(LINE_REPO) private readonly lineRepo: ILineRepository,
    ) { }

    async execute(lineId: string, stageName: string, defaultStandard?: number) {
        return this.lineRepo.addStage(lineId, stageName, defaultStandard);
    }
}
