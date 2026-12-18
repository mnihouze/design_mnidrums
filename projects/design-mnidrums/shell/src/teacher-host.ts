import { InjectionToken, Signal } from '@angular/core';

/** What the signed-in user may see. */
export type HostRole = 'visitor' | 'teacher' | 'admin';

/** Languages of the site. */
export type HostLanguage = 'en' | 'pt-BR';

/** The signed-in user as the core shares it with micro frontends. */
export interface HostUser {
  name: string;
  email: string;
  role: HostRole;
}

/** Default base path of the MniDrums REST API (same domain as the site). */
export const DEFAULT_API_BASE = '/api';

/**
 * What the core shell gives the Teacher area micro frontend. The core provides
 * it; the remote only injects it, so sign-in, language and routing stay in the core.
 */
export interface TeacherHost {
  /** The signed-in user, or null when nobody is signed in. */
  readonly user: Signal<HostUser | null>;
  /** A fresh ID token for `Authorization: Bearer …` calls to the API, or null when signed out. */
  idToken(): Promise<string | null>;
  /** The language the user picked in the core. */
  readonly language: Signal<HostLanguage>;
  /** Base path of the REST API, normally `/api`. */
  readonly apiBase: string;
  /** Navigates the core router, e.g. `navigate('/teacher/books')`. */
  navigate(url: string): void | Promise<boolean>;
}

/** Injection token for the {@link TeacherHost}. Provided by the core, shared as a singleton. */
export const TEACHER_HOST = new InjectionToken<TeacherHost>('TEACHER_HOST');
