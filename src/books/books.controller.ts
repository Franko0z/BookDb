import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { ApiTags,ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @ApiOperation({ summary: 'Creazione libro' })
  @ApiResponse({ status:201 , description:'Libro creato'})
  @ApiResponse({ status: 400, description: 'Libro non creato' })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  @ApiOperation({ summary: 'Recupera tutti i libri'})
  @ApiResponse({ status:200 , description:'Lista dei libri stampata'})
  @ApiResponse({ status: 400, description: 'Lista di libri non trovata ' })
  findAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Recupera un singolo libro' })
  @ApiResponse({ status:200 , description:'Libro trovato'})
  @ApiResponse({ status: 404, description: 'Libro non trovato' })
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Aggiorna il libro' })
  @ApiResponse({ status:200 , description:'Libro aggiornato'})
  @ApiResponse({ status: 404, description: 'Libro non trovato' })
  @ApiResponse({ status: 400, description: 'Libro non aggiornato' })
  @ApiBody({
    type:UpdateBookDto,
    description:'Campi dell utente da modificare',
  })
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(+id, updateBookDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Rimuove il libro secondo id' })
  @ApiResponse({ status:200 , description:'Libro rimosso'})
  @ApiResponse({ status: 404, description: 'Libro non trovato' })
  remove(@Param('id') id: string) {
    return this.booksService.remove(+id);
  }
}
