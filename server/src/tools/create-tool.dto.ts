import { Transform } from 'class-transformer';
import { IsIn, IsString, IsUrl, Length, Matches, MaxLength } from 'class-validator';

function trim({ value }: { value: unknown }) {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateToolDto {
  @Transform(trim)
  @IsString()
  @Length(1, 80)
  title!: string;

  @Transform(trim)
  @Matches(/^https?:\/\//i)
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true, disallow_auth: true })
  @MaxLength(500)
  url!: string;

  @IsIn(['Текст', 'Код', 'Изображения', 'Видео', 'Звук', 'Другое'])
  category!: string;

  @IsIn(['Бесплатный', 'Условно-бесплатный', 'Платный'])
  access!: string;

  @Transform(trim)
  @IsString()
  @Length(1, 240)
  description!: string;
}
