// src/app/app.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { UserTable } from './user-table/user-table';
import { appConfig } from './app.config';

bootstrapApplication(UserTable, appConfig)
  .catch((err) => console.error(err));
