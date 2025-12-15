
import { Injectable } from '@nestjs/common';
import { Payload } from 'pix-payload';

@Injectable()
export class PaymentService {

    generatePayload(chave: string, nome: string, cidade: string, valor: number, idUnico: string): string {
        const payload = new Payload(
            nome,
            chave,
            valor.toString(),
            cidade || 'Teresina', // Cidade é obrigatória no padrão BR Code
            idUnico // TXID: Identificador da transação (pode ser o ID da inscrição)
        );

        return payload.payload(); // Retorna a string mágica (ex: 000201...)
    }
}
