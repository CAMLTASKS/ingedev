import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cybersecurity-dashboard.component.html',
  styleUrls: ['./cybersecurity-dashboard.component.scss']
})
export class CybersecurityDashboardComponent {
  title = 'Cybersecurity Control Center';
  subtitle = '>> Security Operations Command Terminal';
  
  templates = [
    { name: 'Incident Response Playbook', content: 'Contenido IRP...' },
    { name: 'Pentest Checklist', content: 'Contenido Checklist...' },
    { name: 'SOC Runbook', content: 'Contenido SOC...' }
  ];

  logs: string[] = [
    '⚡ Boot sequence initialized...',
    '🔐 Firewall Rule Sync: OK',
    '🛰️ Threat Intel Feeds Connected',
    '🟢 System Secure — Monitoring Active'
  ];

  showTemplate(content: string) {
    alert(content);
  }
}
