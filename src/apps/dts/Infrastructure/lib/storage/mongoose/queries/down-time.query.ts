import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { DownTime } from '../schemas';
import { IDownTimeRepository } from 'src/apps/dts/Domain';

@Injectable()
export class DownTimeQuery implements IDownTimeRepository {

    constructor(
        @InjectModel(DownTime.name) private readonly downTimeModel: Model<DownTime>,
    ) { }

    // ─────────────────────── CRUD ───────────────────────────────────────────────

    async create(data: Partial<Record<string, any>>): Promise<DownTime> {
        const created = await this.downTimeModel.create(data);
        return created;
    }

    async findAll(filters?: {
        page?: number;
        limit?: number;
        week?: number;
        shift?: string;
        line?: string;
        stage?: string;
    }): Promise<{ data: DownTime[]; total: number }> {
        const page  = filters?.page  ?? 0;
        const limit = filters?.limit ?? 20;
        const skip  = page * limit;

        const query: Record<string, any> = {};
        if (filters?.week)  query.week  = filters.week;
        if (filters?.shift) query.shift = filters.shift;
        if (filters?.line)  query.line  = filters.line;
        if (filters?.stage) query.stage = filters.stage;

        const [data, total] = await Promise.all([
            this.downTimeModel.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
            this.downTimeModel.countDocuments(query),
        ]);

        return { data, total };
    }

    async findById(id: string | Types.ObjectId): Promise<DownTime> {
        const doc = await this.downTimeModel.findById(id);
        if (!doc) throw new NotFoundException(`DownTime ${id} no encontrado`);
        return doc;
    }

    async update(id: string | Types.ObjectId, data: Partial<Record<string, any>>): Promise<DownTime> {
        const updated = await this.downTimeModel.findByIdAndUpdate(id, { $set: data }, { new: true });
        if (!updated) throw new NotFoundException(`DownTime ${id} no encontrado`);
        return updated;
    }

    async delete(id: string | Types.ObjectId): Promise<DownTime> {
        const deleted = await this.downTimeModel.findByIdAndDelete(id);
        if (!deleted) throw new NotFoundException(`DownTime ${id} no encontrado`);
        return deleted;
    }

    // ─────────────────────── Classification ─────────────────────────────────────

    async addClassification(
        id: string | Types.ObjectId,
        classification: { downTimeGenerated: number; department: string; reason: string },
    ): Promise<DownTime> {
        const updated = await this.downTimeModel.findByIdAndUpdate(
            id,
            { $push: { classification } },
            { new: true },
        );
        if (!updated) throw new NotFoundException(`DownTime ${id} no encontrado`);
        return updated;
    }

    async removeClassification(id: string | Types.ObjectId, classificationIndex: number): Promise<DownTime> {
        const doc = await this.findById(id);
        doc.classification.splice(classificationIndex, 1);
        return doc.save();
    }

    // ─────────────────────── Analytics ──────────────────────────────────────────

    async findByWeek(week: number): Promise<DownTime[]> {
        return this.downTimeModel.find({ week }).sort({ startTime: 1 });
    }

    async findByShift(shift: string): Promise<DownTime[]> {
        return this.downTimeModel.find({ shift }).sort({ startTime: -1 });
    }

    async findByLine(line: string): Promise<DownTime[]> {
        return this.downTimeModel.find({ line }).sort({ startTime: -1 });
    }

    async findByDateRange(startTime: Date, endTime: Date): Promise<DownTime[]> {
        return this.downTimeModel.find({
            startTime: { $gte: startTime },
            endTime:   { $lte: endTime },
        }).sort({ startTime: 1 });
    }
}