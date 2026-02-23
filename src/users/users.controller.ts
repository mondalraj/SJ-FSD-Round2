import { Controller, Get, Post, Body, Param, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('api/users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // BUG: Missing @UseGuards(JwtAuthGuard) decorator
  // This endpoint should be protected but it's not!
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // BUG: Missing @UseGuards(JwtAuthGuard) decorator
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // This endpoint is actually protected (for comparison)
  @Get('protected/profile')
  getProfile(@Req() req: any) {
    return { user: req.user };
  }
}
