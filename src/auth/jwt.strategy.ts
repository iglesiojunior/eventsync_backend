
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            // Em produção, usar process.env.JWT_SECRET
            secretOrKey: 'SEGREDO_SUPER_SECRETO',
        });
    }

    async validate(payload: any) {
        // payload.sub é o userId
        return { id: payload.sub, email: payload.email };
    }
}
