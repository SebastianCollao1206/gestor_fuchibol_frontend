import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css'
})
export class Faq {
  faqItems: FAQItem[] = [
    {
      id: 'faq1',
      question: '¿Cómo puedo inscribir mi equipo en un torneo?',
      answer: 'Para inscribir tu equipo, primero busca el torneo que te interese usando nuestros filtros por ubicación, categoría y fecha. Luego haz clic en "Inscribir equipo", completa la información básica de tu equipo y realiza el pago seguro. Recibirás una confirmación inmediata y todos los detalles del torneo.',
      isOpen: false
    },
    {
      id: 'faq2',
      question: '¿Qué información necesito para crear un torneo?',
      answer: 'Para crear un torneo necesitas: nombre del torneo, fecha y horarios, ubicación, categoría y nivel, número máximo de equipos, costo de inscripción, premios y reglamento. También puedes agregar fotos y descripción adicional para hacer tu torneo más atractivo.',
      isOpen: false
    },
    {
      id: 'faq3',
      question: '¿Cómo funciona el sistema de pagos?',
      answer: 'Utilizamos un sistema de pagos seguro que acepta tarjetas de crédito, débito y transferencias bancarias. Los organizadores reciben el dinero después del torneo, descontando una pequeña comisión por el uso de la plataforma. Todos los pagos están protegidos y garantizados.',
      isOpen: false
    },
    {
      id: 'faq4',
      question: '¿Puedo cancelar mi inscripción?',
      answer: 'Sí, puedes cancelar tu inscripción hasta 48 horas antes del inicio del torneo. Se aplicará una comisión del 10% por gastos administrativos. Las cancelaciones fuera de este plazo no tendrán reembolso, salvo casos excepcionales evaluados individualmente.',
      isOpen: false
    },
    {
      id: 'faq5',
      question: '¿Qué pasa si llueve el día del torneo?',
      answer: 'En caso de lluvia intensa, el organizador del torneo tiene la autoridad para postponer o cancelar el evento. Si se cancela, se reembolsará el 100% de la inscripción. Si se postpone, se reagendará para una nueva fecha acordada con los equipos participantes.',
      isOpen: false
    }
  ];

  toggleFAQ(clickedItem: FAQItem): void {
    // Cerrar todos los otros items
    this.faqItems.forEach(item => {
      if (item.id !== clickedItem.id) {
        item.isOpen = false;
      }
    });
    
    // Toggle del item clickeado
    clickedItem.isOpen = !clickedItem.isOpen;
  }

  trackByFaqId(index: number, item: FAQItem): string {
    return item.id;
  }
}
