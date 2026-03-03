import { Inject, Injectable } from '@nestjs/common';
import { ILineRepository } from 'src/apps/dts/Domain';
import { LINE_REPO } from '../../../tokens';

@Injectable()
export class DeleteLineUseCase {
    constructor(
        @Inject(LINE_REPO) private readonly lineRepo: ILineRepository,
    ) { }

    async execute(id: string) {
        return this.lineRepo.delete(id);
    }
}
