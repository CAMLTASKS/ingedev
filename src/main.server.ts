import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';
import { AleatorioComponent } from './app/aleatorio/aleatorio.component';
import { CybersecurityDashboardComponent } from './app/cybersecurity-dashboard/cybersecurity-dashboard.component';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(CybersecurityDashboardComponent, config, context);

export default bootstrap;
