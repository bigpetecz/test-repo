import { Test, type TestingModule } from '@nestjs/testing';
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { AppController } from './app.controller';
import { AppModule } from './app.module';
import { AppService } from './app.service';

describe('Health components', () => {
  let moduleRef: TestingModule;

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await moduleRef?.close();
  });

  it('returns the healthy status from the provider', () => {
    expect(moduleRef.get(AppService).getHealth()).toEqual({ status: 'ok' });
  });

  it('delegates the health response to the injected provider', () => {
    const getHealth = vi.spyOn(moduleRef.get(AppService), 'getHealth');

    expect(moduleRef.get(AppController).getHealth()).toEqual({ status: 'ok' });
    expect(getHealth).toHaveBeenCalledOnce();
  });
});
