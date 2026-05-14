import { IsString, IsNotEmpty, IsInt, Min, Max, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({
    description: 'Titolo del libro',
    example: '1984',
})
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: ' Nome autore del libro',
    example: 'George Orwell',

})
  @IsString()
  @IsOptional()
  author?: string;
  @ApiProperty({
    description:'Anno di pubblicazione',
    example:'1949',
  })
  @IsInt()
  @Min(0)
  @Max(2026)
  year: number;
}
