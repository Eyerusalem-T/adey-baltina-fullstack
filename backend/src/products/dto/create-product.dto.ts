import { IsString, IsNumber, IsOptional, IsBoolean, IsArray, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  slug: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsNumber()
  compareAtPrice?: number;

  @IsNumber()
  @Min(0)
  stock: number;

  @IsArray()
  images: string[];

  @IsOptional()
  @IsBoolean()
  isBestSeller?: boolean;

  @IsString()
  categoryId: string;
}
