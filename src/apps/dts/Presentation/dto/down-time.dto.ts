import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsDate, IsNumber, IsOptional, IsString, Min, ValidateNested } from 'class-validator';

export class ClassificationDto {
    @ApiProperty({ example: 30, description: 'Minutos de downtime generado' })
    @Type(() => Number)
    @IsNumber()
    downTimeGenerated: number;

    @ApiProperty({ example: 'Mantenimiento', description: 'Departamento responsable' })
    @IsString()
    department: string;

    @ApiProperty({ example: 'Falla mecánica', description: 'Razón del downtime' })
    @IsString()
    reason: string;
}

export class CreateDownTimeDto {
    @ApiProperty({ example: '2026-03-02T06:00:00.000Z' })
    @Type(() => Date)
    @IsDate()
    startTime: Date;

    @ApiProperty({ example: '2026-03-02T07:00:00.000Z' })
    @Type(() => Date)
    @IsDate()
    endTime: Date;

    @ApiPropertyOptional({ example: 9 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    week?: number;

    @ApiPropertyOptional({ example: 'Morning' })
    @IsOptional()
    @IsString()
    shift?: string;

    @ApiPropertyOptional({ example: 'Línea 1' })
    @IsOptional()
    @IsString()
    line?: string;

    @ApiPropertyOptional({ example: 'FA' })
    @IsOptional()
    @IsString()
    stage?: string;

    @ApiPropertyOptional({ example: 'Juan Pérez' })
    @IsOptional()
    @IsString()
    supervisor?: string;

    @ApiPropertyOptional({ example: 'Maria López' })
    @IsOptional()
    @IsString()
    registeredBy?: string;

    @ApiPropertyOptional({ example: 100 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    standardOutput?: number;

    @ApiPropertyOptional({ example: 78 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    currentOutput?: number;

    @ApiPropertyOptional({ example: 78 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    efficiency?: number;

    @ApiPropertyOptional({ example: 60 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    downTimeGenerated?: number;

    @ApiPropertyOptional({ example: 10 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    downTimeUnreported?: number;

    @ApiPropertyOptional({ example: 50 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    downTimeReported?: number;

    @ApiPropertyOptional({ type: [ClassificationDto] })
    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ClassificationDto)
    classification?: ClassificationDto[];
}

export class UpdateDownTimeDto {
    @ApiPropertyOptional({ example: '2026-03-02T06:00:00.000Z' })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    startTime?: Date;

    @ApiPropertyOptional({ example: '2026-03-02T07:00:00.000Z' })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    endTime?: Date;

    @ApiPropertyOptional({ example: 9 })
    @IsOptional()
    @IsNumber()
    week?: number;

    @ApiPropertyOptional({ example: 'Morning' })
    @IsOptional()
    @IsString()
    shift?: string;

    @ApiPropertyOptional({ example: 'Línea 1' })
    @IsOptional()
    @IsString()
    line?: string;

    @ApiPropertyOptional({ example: 'FA' })
    @IsOptional()
    @IsString()
    stage?: string;

    @ApiPropertyOptional({ example: 'Juan Pérez' })
    @IsOptional()
    @IsString()
    supervisor?: string;

    @ApiPropertyOptional({ example: 'Maria López' })
    @IsOptional()
    @IsString()
    registeredBy?: string;

    @ApiPropertyOptional({ example: 100 })
    @IsOptional()
    @IsNumber()
    standardOutput?: number;

    @ApiPropertyOptional({ example: 78 })
    @IsOptional()
    @IsNumber()
    currentOutput?: number;

    @ApiPropertyOptional({ example: 78 })
    @IsOptional()
    @IsNumber()
    efficiency?: number;

    @ApiPropertyOptional({ example: 60 })
    @IsOptional()
    @IsNumber()
    downTimeGenerated?: number;

    @ApiPropertyOptional({ example: 10 })
    @IsOptional()
    @IsNumber()
    downTimeUnreported?: number;

    @ApiPropertyOptional({ example: 50 })
    @IsOptional()
    @IsNumber()
    downTimeReported?: number;
}

export class AddClassificationDto extends ClassificationDto {}

export class FilterDownTimeDto {
    @ApiPropertyOptional({ example: 0 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    page?: number;

    @ApiPropertyOptional({ example: 20 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    limit?: number;

    @ApiPropertyOptional({ example: 9 })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    week?: number;

    @ApiPropertyOptional({ example: 'Morning' })
    @IsOptional()
    @IsString()
    shift?: string;

    @ApiPropertyOptional({ example: 'Línea 1' })
    @IsOptional()
    @IsString()
    line?: string;

    @ApiPropertyOptional({ example: 'FA' })
    @IsOptional()
    @IsString()
    stage?: string;
}

export class DateRangeDto {
    @ApiProperty({ example: '2026-03-01T00:00:00.000Z' })
    @Type(() => Date)
    @IsDate()
    startTime: Date;

    @ApiProperty({ example: '2026-03-02T23:59:59.999Z' })
    @Type(() => Date)
    @IsDate()
    endTime: Date;
}
