import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// BUG: This guard exists but is never used!
// Controllers don't have @UseGuards(JwtAuthGuard) decorator
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
