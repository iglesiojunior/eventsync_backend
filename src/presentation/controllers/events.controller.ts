
import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { EventsService } from '../../application/services/events.service';
import { CreateEventDto } from '../../presentation/dtos/create-event.dto';
import { UpdateEventDto } from '../../presentation/dtos/update-event.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Events')
@Controller('events')
export class EventsController {
    constructor(private readonly eventsService: EventsService) { }

    @Post()
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({
        summary: 'Criar novo evento',
        description: 'Cria um evento inicialmente com status "rascunho". Lembre-se de definir a `chave_pix` se o evento for pago.'
    })
    create(@Body() createEventDto: CreateEventDto, @Request() req) {
        return this.eventsService.create(createEventDto, req.user);
    }

    @Get()
    @ApiOperation({ summary: 'Listar eventos públicos', description: 'Retorna todos os eventos com status "publicado".' })
    findAll() {
        // Ideally filter by query params (limit, offset, published, etc)
        return this.eventsService.findAll();
    }

    @Get('me')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar meus eventos (organizador)', description: 'Retorna eventos onde o usuário logado é o organizador.' })
    findMyEvents(@Request() req) {
        return this.eventsService.findAllByOrganizer(req.user.id);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar evento por ID' })
    findOne(@Param('id') id: string) {
        return this.eventsService.findOne(+id);
    }

    @Patch(':id')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Editar evento', description: 'Atualiza dados do evento. Apenas o organizador pode fazer isso.' })
    update(@Param('id') id: string, @Body() updateEventDto: UpdateEventDto, @Request() req) {
        return this.eventsService.update(+id, updateEventDto, req.user.id);
    }

    @Post(':id/publish')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Publicar evento', description: 'Muda o status do evento para "publicado", tornando-o visível para todos.' })
    publish(@Param('id') id: string, @Request() req) {
        return this.eventsService.changeStatus(+id, req.user.id, 'publicado');
    }

    // Could allow open/close inscriptions too
}
