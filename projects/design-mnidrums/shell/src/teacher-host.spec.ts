import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { DEFAULT_API_BASE, TEACHER_HOST, TeacherHost } from './teacher-host';
import { Message } from './message';

describe('TEACHER_HOST', () => {
  it('hands the provided host to whoever injects it', async () => {
    const navigate = vi.fn();
    const host: TeacherHost = {
      user: signal({ name: 'Ana', email: 'ana@example.com', role: 'teacher' }),
      idToken: () => Promise.resolve('token'),
      language: signal('pt-BR'),
      apiBase: DEFAULT_API_BASE,
      navigate,
    };
    TestBed.configureTestingModule({ providers: [{ provide: TEACHER_HOST, useValue: host }] });

    const injected = TestBed.inject(TEACHER_HOST);
    expect(injected.user()?.role).toBe('teacher');
    expect(injected.language()).toBe('pt-BR');
    expect(injected.apiBase).toBe('/api');
    expect(await injected.idToken()).toBe('token');
    injected.navigate('/teacher/books');
    expect(navigate).toHaveBeenCalledWith('/teacher/books');
  });

  it('types messages as callable templates', () => {
    const hello = Object.assign((name: string) => `Hello ${name}`, { template: 'Hello {0}' }) as Message<[string]>;
    expect(hello('Ana')).toBe('Hello Ana');
    expect(hello.template).toBe('Hello {0}');
  });
});
