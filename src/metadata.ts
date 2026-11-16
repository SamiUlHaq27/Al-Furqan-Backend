/* eslint-disable */
export default async () => {
  const t = {
    ['./apps/auth/flows/entities/auth.entity.js']:
      await import('./apps/auth/entities/auth.entity.js'),
    ['./apps/auth/flows/entities/user.entity.js']:
      await import('./apps/auth/entities/user.entity.js'),
  };
  return {
    '@nestjs/swagger': {
      models: [
        [
          import('./apps/auth/utilities/dtos/otp.dto.js'),
          {
            VerifyOTPBodyDto: {
              code: { required: true, type: () => String },
              purpose: { required: true, enum: ['user_registration'] },
              email: { required: true, type: () => String, format: 'email' },
            },
            VerifyRegistrationTokenBodyDto: {
              jwt: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./apps/auth/utilities/dtos/register.dto.js'),
          {
            RegisterPasswordAccountBodyDto: {
              email: { required: true, type: () => String, format: 'email' },
              password: { required: true, type: () => String },
            },
            LoginWithPasswordBodyDto: {},
          },
        ],
        [
          import('./apps/auth/entities/user.entity.js'),
          {
            UserEntity: {
              id: { required: true, type: () => Number },
              name: { required: true, type: () => String },
              profile_picture: { required: true, type: () => String },
              auth: {
                required: true,
                type: () =>
                  t['./apps/auth/flows/entities/auth.entity.js'].AuthEntity,
              },
              created_at: { required: true, type: () => Date },
              updated_at: { required: true, type: () => Date },
              deleted_at: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./apps/auth/entities/auth.entity.js'),
          {
            AuthEntity: {
              id: { required: true, type: () => Number },
              email: { required: true, type: () => String },
              password: { required: false, type: () => String },
              enabled_auth_types: {
                required: true,
                type: () => [Object],
                enum: ['password', 'google-oauth-2'],
                isArray: true,
              },
              user: {
                required: true,
                type: () =>
                  t['./apps/auth/flows/entities/user.entity.js'].UserEntity,
              },
            },
          },
        ],
        [
          import('./apps/auth/entities/otp.entity.js'),
          {
            OTPEntity: {
              id: { required: true, type: () => Number },
              target: {
                required: true,
                type: () => String,
                description:
                  'The email or phone number or reference to any source where this otp will be sent.',
              },
              code: { required: true, type: () => String },
              status: { required: true, enum: ['pending', 'claimed'] },
              purpose: { required: true, enum: ['user_registration'] },
              created_at: { required: true, type: () => Date },
              expires_at: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./apps/media/entities/file.entity.js'),
          {
            FileEntity: {
              id: { required: true, type: () => Number },
              reference: { required: true, type: () => String },
              storage_service: { required: true, enum: ['supabase'] },
              metadata: { required: false, type: () => Object },
              created_at: { required: true, type: () => Date },
            },
          },
        ],
      ],
      controllers: [
        [
          import('./app.controller.js'),
          { AppController: { getHello: { type: String } } },
        ],
        [
          import('./apps/comms/endpoints/email.controller.js'),
          { EmailController: { handleOrderCreatedEvent: {} } },
        ],
        [
          import('./apps/media/endpoints/media.controller.js'),
          { MediaController: { uploadPicture: {} } },
        ],
        [
          import('./apps/auth/endpoints/auth.controller.js'),
          { AuthController: { loginWithPassword: {} } },
        ],
        [
          import('./apps/auth/endpoints/otp.controller.js'),
          { OTPController: { verifyOTP: {}, verifyOTPWithToken: {} } },
        ],
        [
          import('./apps/auth/endpoints/register.controller.js'),
          { RegisterController: { registerPasswordBasedAccount: {} } },
        ],
      ],
    },
  };
};
