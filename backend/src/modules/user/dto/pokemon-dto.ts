import { IsString, IsNotEmpty } from 'class-validator';

export class PokemonDto {
  @IsString()
  @IsNotEmpty()
  pokemonName!: string;
}
