// main.ts or app.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { UserTable } from './app/user-table/user-table';
import { appConfig } from './app/app.config';

bootstrapApplication(UserTable, appConfig)
  .catch((err) => console.error(err));
