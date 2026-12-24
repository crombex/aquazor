import { Type } from 'class-transformer';
import { IsOptional, Min, Max, IsInt } from 'class-validator';

export class GetHistoryDTO {
  @IsOptional()
  @IsInt()
  @Max(50)
  @Min(10)
  @Type(() => Number)
  limit!: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  offset!: number;
}
