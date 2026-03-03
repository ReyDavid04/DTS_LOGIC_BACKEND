import { Inject, Injectable } from '@nestjs/common';
import { IDownTimeRepository } from 'src/apps/dts/Domain';
import { DOWN_TIME_REPO } from '../../../tokens';

@Injectable()
export class CreateDownTimeUseCase {
    constructor(
        @Inject(DOWN_TIME_REPO) private readonly downTimeRepo: IDownTimeRepository,
    ) { }

    async execute(dto: Partial<Record<string, any>>) {
        return this.downTimeRepo.create(dto);
    }
}
