// EE4J text, moved here from the Frameworks page.

import { Framework } from '../frameworks/frameworks.data';

export const EE4J: Framework = {
  key: 'ee4j',
  title: 'EE4J',
  logo: '/frameworks/eclipse.png',
  url: 'https://projects.eclipse.org/projects/ee4j',
  fa: {
    intro:
      'EE4J یک پروژه متن باز است که توسط بنیاد Eclipse در سال ۲۰۱۷ آغاز شد و به منظور انتقال و توسعه بیشتر Java EE (Java Enterprise Edition) تحت نظارت این بنیاد است. EE4J مخفف "Eclipse Enterprise for Java" است و هدف آن توسعه و پیشرفت Java EE به عنوان یک پروژه متن باز است.',
    features: [
      {
        name: 'انتقال به بنیاد Eclipse',
        text: 'Java EE در طول سالیان زیادی توسط شرکت Sun Microsystems و سپس Oracle توسعه یافته بود، اما با ایجاد EE4J، این پروژه به بنیاد Eclipse منتقل شد تا جامعه بزرگی از توسعه‌دهندگان و شرکت‌ها بتوانند به توسعه و پیشرفت آن کمک کنند.',
      },
      {
        name: 'مجموعه‌ای از پروژه‌های متن باز',
        text: 'EE4J شامل مجموعه‌ای از پروژه‌های متن باز است که هر کدام بر روی یکی از اجزای Java EE متمرکز شده‌اند. این پروژه‌ها شامل مواردی مانند Jakarta Servlet، Jakarta Persistence (JPA)، Jakarta RESTful Web Services، و Jakarta Server Faces است.',
      },
      {
        name: 'مشارکت جامعه',
        text: 'با توجه به EE4J، توسعه‌دهندگان می‌توانند به طور فعال در توسعه و پیشرفت استانداردهای Java EE شرکت کنند، ابزارهای جدید را برای توسعه برنامه‌های مبتنی بر این استانداردها ایجاد کنند، و به ادامه و توسعه جامعه Java EE کمک کنند.',
      },
    ],
    outro:
      'EE4J نشان از تمرکز جامعه بر روی شفافیت و مشارکت در فرآیند توسعه Java EE دارد، که این امر می‌تواند به ایجاد استانداردهای بهتر و پیشرفته‌تر برای توسعه برنامه‌های Enterprise در زمینه‌هایی مانند امنیت، کارایی، و انعطاف‌پذیری کمک کند.',
  },
  en: {
    intro:
      'EE4J (Eclipse Enterprise for Java) is an open source project the Eclipse Foundation started in 2017 to take over Java EE (Java Enterprise Edition) and keep developing it in the open.',
    features: [
      {
        name: 'A move to the Eclipse Foundation',
        text: 'Java EE was developed for many years by Sun Microsystems and then Oracle. With EE4J it moved to the Eclipse Foundation, so a wide community of developers and companies can help shape it.',
      },
      {
        name: 'A family of open source projects',
        text: 'EE4J is made up of open source projects that each focus on one part of the platform, such as Jakarta Servlet, Jakarta Persistence (JPA), Jakarta RESTful Web Services and Jakarta Server Faces.',
      },
      {
        name: 'Community driven',
        text: 'Developers can take part in evolving the standards, build new tools on top of them, and help the community around enterprise Java grow.',
      },
    ],
    outro:
      'EE4J reflects the community’s focus on transparency and participation, which helps produce better standards for enterprise applications in areas like security, performance and flexibility.',
  },
};
