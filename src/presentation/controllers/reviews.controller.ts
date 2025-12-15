
import { Controller, Post, Get, Body, Param, Request, UseGuards } from '@nestjs/common';
import { ReviewsService, CertificatesService } from '../../application/services/reviews.service';
import { CreateReviewDto } from '../../presentation/dtos/create-review.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Reviews & Certificates')
@Controller()
export class ReviewsController {
    constructor(
        private reviewsService: ReviewsService,
        private certificatesService: CertificatesService
    ) { }

    @Post('events/:id/reviews')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Avaliar evento' })
    createReview(@Param('id') eventId: string, @Body() dto: CreateReviewDto, @Request() req) {
        return this.reviewsService.create(req.user.id, +eventId, dto.nota, dto.comentario || '');
    }

    @Get('events/:id/certificate')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Obter certificado' })
    getCertificate(@Param('id') eventId: string, @Request() req) {
        return this.certificatesService.generateCertificate(req.user.id, +eventId);
    }
}
