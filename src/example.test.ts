import { Entity, PrimaryKey  } from '@mikro-orm/decorators/es';
import { MikroORM } from '@mikro-orm/sqlite';
import { TsMorphMetadataProvider } from "@mikro-orm/reflection"

@Entity({ inheritance: 'tpt', abstract: true })
export abstract class User {
  @PrimaryKey()
  id!: number;
}

let orm: MikroORM;

beforeAll(async () => {
  orm = await MikroORM.init({
    dbName: ':memory:',
    entities: [User],
    metadataProvider: TsMorphMetadataProvider,
    debug: ['query', 'query-params'],
    allowGlobalContext: true, // only for testing
  });
  await orm.schema.refresh();
});

afterAll(async () => {
  await orm.close(true);
});

