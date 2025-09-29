import { Body, Controller, Post } from '@nestjs/common';

@Controller('/usuarios')
export class UsuarioController {
  @Post()
  criarUsuario(@Body() dadosDoUsuario) {
    return Promise.resolve(dadosDoUsuario);
  }
}
