import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import metadata from '../../metadata';

SwaggerModule.loadPluginMetadata(metadata);

export function getSwaggerConfig() {
  const config = new DocumentBuilder()
    .setTitle('Al Furqan | API Docs')
    .setDescription(
      'It will provide endpoint guide to developers integrating the API to other systems.',
    )
    .setVersion('0.1')
    .addTag('api')
    .addGlobalParameters({
      name: 'x-api-version',
      in: 'header',
      required: true,
      description: 'API version (e.g., 0.1, 1)',
      schema: {
        type: 'string',
        default: '0.1',
      },
    })
    .build();

  return config;
}
