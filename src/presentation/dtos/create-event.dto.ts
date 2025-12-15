
import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEventDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    titulo: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    descricao: string;

    @ApiProperty()
    @Type(() => Date)
    @IsDate()
    data_inicio: Date;

    @ApiProperty()
    @Type(() => Date)
    @IsDate()
    data_fim: Date;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    local: string;

    @ApiProperty()
    @IsNumber()
    @Min(0)
    preco: number;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    tipo: string;

    @ApiProperty()
    @IsNumber()
    @Min(1)
    n_checkins_permitidos: number;

    @ApiProperty({
        required: false,
        description: 'Chave CPF, Email, Telefone ou Aleatória para receber pagamentos via PIX. Obrigatório se o evento não for gratuito.'
    })
    @IsOptional()
    @IsString()
    chave_pix?: string;
}
