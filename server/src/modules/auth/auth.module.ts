import { BadRequestException, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { CookiesModule } from '../cookies/cookies.module';
import { AuthGuardModule } from '../guards/auth-guard.module';
import { FilesModule } from '../files/files.module';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    AuthGuardModule,
    UsersModule,
    CookiesModule,
    FilesModule,
    MulterModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const maxImageSize =
          Number(configService.getOrThrow<number>('MAX_IMAGE_SIZE')) *
          1024 *
          1024;
        const allowedTypes = configService.getOrThrow<string>(
          'ALLOWED_IMAGE_TYPES',
        );

        return {
          limits: {
            fileSize: maxImageSize,
          },
          fileFilter: (req, file, callback) => {
            const regex = new RegExp(`\\.(${allowedTypes})$`, 'i');
            if (!file.originalname.match(regex)) {
              return callback(
                new BadRequestException(
                  `Invalid file type. Allowed: ${allowedTypes}`,
                ),
                false,
              );
            }
            callback(null, true);
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
