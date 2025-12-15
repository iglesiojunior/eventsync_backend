
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewsService, CertificatesService } from './application/services/reviews.service';
import { ReviewsController } from './presentation/controllers/reviews.controller';
import { Review } from './domain/entities/review.entity';
import { Registration } from './domain/entities/registration.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Review, Registration])],
    controllers: [ReviewsController],
    providers: [ReviewsService, CertificatesService],
})
export class ReviewsModule { }
