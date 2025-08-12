import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PreguntaFrecuente {
  id: string;
  pregunta: string;
  respuesta: string;
  abierta: boolean;
}

@Component({
  selector: 'app-faq-component',
  imports: [CommonModule],
  templateUrl: './faq-component.html',
  styleUrl: './faq-component.css'
})

export class FaqComponent {
  preguntas: PreguntaFrecuente[] = [
    {
      id: 'p1',
      pregunta: '¿Cómo puedo inscribir mi equipo en un torneo?',
      respuesta: 'Para inscribir tu equipo, primero busca el torneo que te interese usando nuestros filtros por ubicación, categoría y fecha. Luego haz clic en "Inscribir equipo", completa la información básica de tu equipo y realiza el pago seguro. Recibirás una confirmación inmediata y todos los detalles del torneo.',
      abierta: false
    },
    {
      id: 'p2',
      pregunta: '¿Qué información necesito para crear un torneo?',
      respuesta: 'Para crear un torneo necesitas: nombre del torneo, fecha y horarios, ubicación, categoría y nivel, número máximo de equipos, costo de inscripción, premios y reglamento.',
      abierta: false
    },
    {
      id: 'p3',
      pregunta: '¿Cómo funciona el sistema de pagos?',
      respuesta: 'Utilizamos un sistema de pagos seguro que acepta tarjetas de crédito, débito y transferencias bancarias. Los organizadores reciben el dinero después del torneo, descontando una pequeña comisión.',
      abierta: false
    },
    {
      id: 'p4',
      pregunta: '¿Puedo cancelar mi inscripción?',
      respuesta: 'Sí, puedes cancelar tu inscripción hasta 48 horas antes del inicio del torneo. Se aplicará una comisión del 10%.',
      abierta: false
    },
    {
      id: 'p5',
      pregunta: '¿Qué pasa si llueve el día del torneo?',
      respuesta: 'En caso de lluvia intensa, el organizador puede postergar o cancelar. Si se cancela, se reembolsa el 100%.',
      abierta: false
    },
    {
      id: 'p6',
      pregunta: '¿Qué pasa si llueve el día del torneo?',
      respuesta: 'En caso de lluvia intensa, el organizador puede postergar o cancelar. Si se cancela, se reembolsa el 100%.',
      abierta: false
    }
  ];

  togglePregunta(pregunta: PreguntaFrecuente) {
    this.preguntas.forEach(p => {
      if (p !== pregunta) {
        p.abierta = false;
      }
    });
    pregunta.abierta = !pregunta.abierta;
  }
}
