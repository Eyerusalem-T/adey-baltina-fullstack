import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  deliveryAddress: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  deliveryZone?: string;

  @IsIn(['TELEBIRR', 'CBE_BIRR', 'BANK_TRANSFER', 'CASH_ON_DELIVERY'])
  paymentMethod: string;
}
