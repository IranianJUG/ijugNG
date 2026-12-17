// Framework descriptions, adapted from IranianJUG/ijug pages/about.vue.
// Persian text follows the original; English is a translation of it.
//
// Versions below are only a fallback. The page loads current versions from
// environment.VERSIONS_URL (public/versions.json, refreshed weekly by
// .github/workflows/update-framework-versions.yml). See docs/framework-versions.md.

export const FALLBACK_VERSIONS_UPDATED_ON = '2026-12-17';

export interface FrameworkFeature {
  name: string;
  text: string;
}

export interface FrameworkText {
  intro: string;
  features: FrameworkFeature[];
  outro?: string;
}

export interface Framework {
  key: string;
  title: string;
  logo: string;
  url: string;
  /** Latest stable release, e.g. '4.0.2.1' (or 'GlassFish 8.0.5' for a vendor). */
  version?: string;
  fa: FrameworkText;
  en: FrameworkText;
}

export const FRAMEWORKS: Framework[] = [
  {
    key: 'quarkus',
    title: 'Quarkus',
    logo: '/frameworks/quarkus.png',
    url: 'https://quarkus.io/',
    version: '4.0.2.1',
    fa: {
      intro:
        'Quarkus یک فریمورک نوآورانه برای توسعه برنامه‌های جاوا است که به طور خاص برای محیط‌های بومی ابری و میکروسرویس‌ها طراحی شده است. این فریمورک توسط Red Hat توسعه یافته و بر بهره‌وری توسعه‌دهندگان، زمان راه‌اندازی سریع، و مصرف بهینه حافظه تمرکز دارد.',
      features: [
        { name: 'بهینه‌سازی بومی ابری', text: 'Quarkus برای اجرا در محیط‌های Kubernetes و OpenShift بهینه‌سازی شده است و از مقیاس‌پذیری خودکار و مدیریت کانتینرها پشتیبانی می‌کند.' },
        { name: 'راه‌اندازی سریع و مصرف کم حافظه', text: 'با استفاده از GraalVM و کامپایل Ahead-of-Time (AOT)، برنامه‌های Quarkus به سرعت راه‌اندازی می‌شوند و حافظه کمی مصرف می‌کنند؛ ویژگی‌ای حیاتی برای محیط‌های ابری و سرورلس.' },
        { name: 'توسعه‌دهنده پسند', text: 'قابلیت‌هایی مانند hot-reload به توسعه‌دهندگان اجازه می‌دهد تغییرات خود را به سرعت مشاهده کنند.' },
        { name: 'اکوسیستم گسترده', text: 'پشتیبانی از Hibernate، RESTEasy، Kafka و بسیاری دیگر از فریمورک‌ها و ابزارهای محبوب.' },
        { name: 'تزریق وابستگی', text: 'پشتیبانی از CDI برای مدیریت مؤثر وابستگی‌ها.' },
        { name: 'پشتیبانی از MicroProfile', text: 'پشتیبانی کامل از مشخصات Eclipse MicroProfile برای ساخت میکروسرویس‌های بومی ابری.' },
      ],
      outro:
        'Quarkus به یکی از فریمورک‌های محبوب برای ساخت میکروسرویس‌ها و برنامه‌های سبک و کارآمد در محیط‌های مدرن ابری تبدیل شده است.',
    },
    en: {
      intro:
        'Quarkus is a Java framework built for cloud-native environments and microservices. Developed by Red Hat, it focuses on developer productivity, fast startup and low memory use.',
      features: [
        { name: 'Cloud native', text: 'Optimized for Kubernetes and OpenShift, with support for autoscaling and containers.' },
        { name: 'Fast startup, small footprint', text: 'GraalVM and ahead-of-time (AOT) compilation give quick startup and low memory use, which matters for cloud and serverless workloads.' },
        { name: 'Developer friendly', text: 'Features like hot reload let developers see changes right away.' },
        { name: 'Rich ecosystem', text: 'Supports Hibernate, RESTEasy, Kafka and many other popular libraries.' },
        { name: 'Dependency injection', text: 'Built on CDI for managing dependencies.' },
        { name: 'MicroProfile', text: 'Full support for the Eclipse MicroProfile specifications.' },
      ],
      outro: 'Quarkus has become a popular choice for lightweight, efficient services in modern cloud environments.',
    },
  },
  {
    key: 'helidon',
    title: 'Helidon',
    logo: '/frameworks/helidon.png',
    url: 'https://helidon.io/',
    version: '27.0.3',
    fa: {
      intro:
        'Helidon یک فریمورک جاوا است که برای توسعه میکروسرویس‌های بومی ابری طراحی شده است. این فریمورک توسط Oracle توسعه یافته و دارای دو نسخه اصلی است: Helidon SE و Helidon MP.',
      features: [
        { name: 'Helidon SE', text: 'فریمورکی سبک با طراحی مینیمالیستی که به توسعه‌دهندگان اجازه می‌دهد با الگوی برنامه‌نویسی تابعی، میکروسرویس‌های کارآمد و سریع بسازند و کنترل دقیقی بر هر جنبه از سرویس داشته باشند.' },
        { name: 'Helidon MP', text: 'از مشخصات Eclipse MicroProfile پیروی می‌کند و با استانداردهای Jakarta EE یکپارچه است؛ مناسب برای کسانی که به دنبال تزریق وابستگی، امنیت، مدیریت پیکربندی و تحمل خطا هستند.' },
        { name: 'پیکربندی انعطاف‌پذیر', text: 'مدیریت پیکربندی از منابع مختلف مانند فایل‌های YAML، properties و محیط‌های ابری.' },
        { name: 'OpenAPI و استانداردها', text: 'پشتیبانی از OpenAPI برای مستندسازی و تست APIها.' },
        { name: 'امنیت و تحمل خطا', text: 'ابزارهایی برای احراز هویت، مجوزدهی و تحمل خطا.' },
      ],
      outro:
        'Helidon با ترکیب انعطاف‌پذیری و کارایی، به توسعه‌دهندگان جاوا اجازه می‌دهد میکروسرویس‌های سبک و کارآمدی بسازند که به خوبی در محیط‌های بومی ابری اجرا شوند.',
    },
    en: {
      intro:
        'Helidon is a Java framework for cloud-native microservices, developed by Oracle. It comes in two flavors: Helidon SE and Helidon MP.',
      features: [
        { name: 'Helidon SE', text: 'A lightweight, minimal framework with a functional programming style that gives fine-grained control over every part of a service.' },
        { name: 'Helidon MP', text: 'Implements Eclipse MicroProfile and integrates with Jakarta EE standards, for teams that want dependency injection, security, configuration and fault tolerance out of the box.' },
        { name: 'Flexible configuration', text: 'Load configuration from YAML, properties files and cloud environments.' },
        { name: 'OpenAPI', text: 'Document and test APIs with OpenAPI.' },
        { name: 'Security and fault tolerance', text: 'Authentication, authorization and resilience features.' },
      ],
      outro: 'Helidon combines flexibility and performance for lightweight services that run well in cloud-native environments.',
    },
  },
  {
    key: 'spring',
    title: 'Spring',
    logo: '/frameworks/spring.png',
    url: 'https://spring.io/projects/spring-framework',
    version: '7.1.1',
    fa: {
      intro:
        'Spring Framework یک چارچوب جامع و پرکاربرد برای توسعه برنامه‌های جاوا است. این چارچوب به توسعه‌دهندگان کمک می‌کند تا برنامه‌های پیچیده و قوی را با بهترین شیوه‌ها و الگوهای طراحی به‌صورت مدولار و قابل نگهداری ایجاد کنند.',
      features: [
        { name: 'Inversion of Control (IoC)', text: 'مدیریت و تزریق خودکار وابستگی‌ها، که بخش‌های مختلف کد را از هم جدا و تست‌پذیری را بیشتر می‌کند.' },
        { name: 'Aspect-Oriented Programming (AOP)', text: 'جداسازی نگرانی‌های مقطعی مانند امنیت، تراکنش‌ها و لاگ.' },
        { name: 'Data Access', text: 'پشتیبانی از JDBC، JPA، Hibernate و سایر فناوری‌های دسترسی به داده.' },
        { name: 'Transaction Management', text: 'مدیریت تراکنش‌ها به‌صورت دکلاراتیو و برنامه‌نویسی.' },
        { name: 'Spring MVC', text: 'فریمورک قدرتمند برای برنامه‌های وب مبتنی بر الگوی Model-View-Controller.' },
        { name: 'Spring Security', text: 'قابلیت‌های امنیتی برای احراز هویت و مجوزدهی.' },
        { name: 'Spring Cloud', text: 'ابزارهایی برای ساخت میکروسرویس‌ها در محیط‌های ابری، شامل کشف سرویس و پیکربندی متمرکز.' },
      ],
      outro:
        'Spring به دلیل انعطاف‌پذیری، قابلیت ادغام با سایر فناوری‌ها و اکوسیستم گسترده‌اش، یکی از محبوب‌ترین گزینه‌ها برای توسعه برنامه‌های سازمانی و میکروسرویس‌ها است.',
    },
    en: {
      intro:
        'The Spring Framework is a comprehensive, widely used framework for Java applications. It helps developers build complex, robust applications in a modular, maintainable way using proven patterns.',
      features: [
        { name: 'Inversion of Control (IoC)', text: 'Automatic dependency management and injection, which decouples code and makes it easier to test.' },
        { name: 'Aspect-Oriented Programming (AOP)', text: 'Separates cross-cutting concerns such as security, transactions and logging.' },
        { name: 'Data Access', text: 'Support for JDBC, JPA, Hibernate and other data technologies.' },
        { name: 'Transaction Management', text: 'Declarative and programmatic transactions.' },
        { name: 'Spring MVC', text: 'A web framework based on the Model-View-Controller pattern.' },
        { name: 'Spring Security', text: 'Authentication and authorization.' },
        { name: 'Spring Cloud', text: 'Tools for cloud microservices, including service discovery and centralized configuration.' },
      ],
      outro: 'Its flexibility, integrations and large ecosystem make Spring one of the most popular choices for enterprise applications and microservices.',
    },
  },
  {
    key: 'springboot',
    title: 'Spring Boot',
    logo: '/frameworks/springboot.png',
    url: 'https://spring.io/projects/spring-boot',
    version: '4.2.1',
    fa: {
      intro:
        'Spring Boot یکی از پروژه‌های اصلی اکوسیستم Spring است که برای ساخت برنامه‌های مستقل و قابل اجرا با حداقل پیکربندی طراحی شده است.',
      features: [
        { name: 'راه‌اندازی سریع', text: 'با وابستگی‌های از پیش پیکربندی شده و پیکربندی خودکار، ایجاد یک پروژه جدید بسیار ساده می‌شود.' },
        { name: 'اجرای مستقل', text: 'برنامه‌ها به صورت فایل‌های JAR یا WAR با سرور داخلی (مانند Tomcat یا Jetty) ساخته می‌شوند و با یک دستور اجرا می‌شوند.' },
        { name: 'پیکربندی حداقلی', text: 'تنظیمات پیش‌فرض هوشمند که به راحتی با فایل‌های properties یا YAML قابل تغییرند.' },
        { name: 'مدیریت وابستگی‌ها', text: 'با «starter»ها، مجموعه‌ای از وابستگی‌های متداول از طریق Maven یا Gradle به صورت یکجا اضافه می‌شوند.' },
        { name: 'نظارت و مدیریت', text: 'Spring Boot Actuator نقاط انتهایی برای سلامت برنامه، معیارهای عملکرد و پیکربندی فراهم می‌کند.' },
        { name: 'تست آسان', text: 'ابزارهایی برای تست واحد و تست یکپارچگی.' },
      ],
      outro:
        'Spring Boot به دلیل سهولت استفاده، پیکربندی خودکار و اکوسیستم قدرتمند، به یکی از محبوب‌ترین فریمورک‌های جاوا تبدیل شده است و به توسعه‌دهندگان کمک می‌کند بر منطق کسب‌وکار تمرکز کنند.',
    },
    en: {
      intro:
        'Spring Boot is a core project of the Spring ecosystem for building standalone, runnable applications with minimal configuration.',
      features: [
        { name: 'Quick start', text: 'Preconfigured dependencies and auto-configuration make new projects simple to set up.' },
        { name: 'Standalone', text: 'Apps ship as JAR or WAR files with an embedded server such as Tomcat or Jetty, and run with one command.' },
        { name: 'Minimal configuration', text: 'Sensible defaults that are easy to override in properties or YAML files.' },
        { name: 'Dependency management', text: '“Starters” pull in common dependencies through Maven or Gradle in one go.' },
        { name: 'Monitoring', text: 'Spring Boot Actuator exposes endpoints for health, metrics and configuration.' },
        { name: 'Easy testing', text: 'Tooling for unit and integration tests.' },
      ],
      outro: 'Ease of use, auto-configuration and a strong ecosystem have made Spring Boot one of the most popular Java frameworks, letting developers focus on business logic.',
    },
  },
  {
    key: 'micronaut',
    title: 'Micronaut',
    logo: '/frameworks/micronaut.png',
    url: 'https://micronaut.io/',
    version: '5.2.10',
    fa: {
      intro:
        'Micronaut یک فریمورک مدرن برای توسعه میکروسرویس‌ها و برنامه‌های سروری است که برای محیط‌های بومی ابری و کم‌حافظه طراحی شده است و بر عملکرد بالا، راه‌اندازی سریع، و مصرف کم حافظه تمرکز دارد.',
      features: [
        { name: 'پردازش در زمان کامپایل', text: 'بر خلاف بسیاری از فریمورک‌ها که از reflection استفاده می‌کنند، Micronaut وابستگی‌ها و پیکربندی‌ها را در زمان کامپایل پردازش می‌کند؛ که زمان راه‌اندازی و مصرف حافظه را کاهش می‌دهد.' },
        { name: 'پیکربندی آسان', text: 'سیستم پیکربندی انعطاف‌پذیر با پشتیبانی از فایل‌های properties، YAML و متغیرهای محیطی.' },
        { name: 'تزریق وابستگی', text: 'تزریق وابستگی که به طور کامل در زمان کامپایل پردازش می‌شود.' },
        { name: 'پشتیبانی از GraalVM', text: 'سازگاری کامل با GraalVM و امکان ساخت باینری‌های بومی (native images).' },
        { name: 'برنامه‌نویسی واکنشی', text: 'پشتیبانی از Reactive Programming برای برنامه‌های پاسخگو و مقیاس‌پذیر.' },
        { name: 'امنیت', text: 'ماژول‌های امنیتی برای احراز هویت و مجوزدهی.' },
      ],
      outro:
        'Micronaut به توسعه‌دهندگان کمک می‌کند تا میکروسرویس‌های سریع، کارآمد و مقیاس‌پذیر برای محیط‌های مدرن ابری و منابع محدود بسازند.',
    },
    en: {
      intro:
        'Micronaut is a modern framework for microservices and server applications, designed for cloud-native, low-memory environments with a focus on performance, fast startup and small footprint.',
      features: [
        { name: 'Compile-time processing', text: 'Unlike reflection-based frameworks, Micronaut handles dependency injection and configuration at compile time, cutting startup time and memory use.' },
        { name: 'Easy configuration', text: 'Flexible configuration from properties, YAML and environment variables.' },
        { name: 'Dependency injection', text: 'Fully resolved at compile time.' },
        { name: 'GraalVM', text: 'Fully compatible with GraalVM native images.' },
        { name: 'Reactive', text: 'Supports reactive programming for responsive, scalable apps.' },
        { name: 'Security', text: 'Modules for authentication and authorization.' },
      ],
      outro: 'Micronaut helps developers build fast, efficient, scalable services for modern cloud environments with limited resources.',
    },
  },
  {
    key: 'payara',
    title: 'Payara',
    logo: '/frameworks/payara.png',
    url: 'https://www.azul.com/products/payara-server/',
    version: '7.2026.12',
    fa: {
      intro:
        'Payara Server یک سرور برنامه متن باز و سازگار با Jakarta EE و MicroProfile است که از GlassFish منشعب شده و برای محیط‌های تولید، با به‌روزرسانی‌های منظم و پشتیبانی تجاری، توسعه داده می‌شود. Payara اکنون بخشی از شرکت Azul است.',
      features: [
        { name: 'سازگار با Jakarta EE و MicroProfile', text: 'پیاده‌سازی کامل مشخصه‌های Jakarta EE به همراه MicroProfile برای ساخت برنامه‌های سازمانی و میکروسرویس‌ها.' },
        { name: 'Payara Micro', text: 'نسخه‌ای سبک که برنامه را به صورت یک فایل اجرایی کوچک و مناسب کانتینر اجرا می‌کند.' },
        { name: 'آماده برای تولید', text: 'خوشه‌بندی، پایش، مدیریت پیکربندی و انتشار منظم وصله‌های امنیتی.' },
        { name: 'ابری و کانتینری', text: 'اجرای ساده روی Docker و Kubernetes و پشتیبانی از محیط‌های ابری.' },
      ],
      outro: 'Payara گزینه‌ای محبوب برای تیم‌هایی است که می‌خواهند برنامه‌های Jakarta EE را با اطمینان در محیط تولید اجرا کنند.',
    },
    en: {
      intro:
        'Payara Server is an open source application server compatible with Jakarta EE and MicroProfile. It started as a fork of GlassFish and is built for production, with regular releases and commercial support. Payara is now part of Azul.',
      features: [
        { name: 'Jakarta EE and MicroProfile', text: 'Implements Jakarta EE together with MicroProfile for enterprise apps and microservices.' },
        { name: 'Payara Micro', text: 'A lightweight edition that runs an app as a small, container-friendly executable.' },
        { name: 'Production ready', text: 'Clustering, monitoring, configuration management and regular security patches.' },
        { name: 'Cloud and containers', text: 'Runs easily on Docker and Kubernetes and in cloud environments.' },
      ],
      outro: 'Payara is a popular choice for teams that want to run Jakarta EE applications reliably in production.',
    },
  },
  {
    key: 'omnifish',
    title: 'OmniFish',
    logo: '/frameworks/omnifish.png',
    url: 'https://omnifish.ee/',
    version: 'GlassFish 8.0.5',
    fa: {
      intro:
        'OmniFish شرکتی است که توسط توسعه‌دهندگان اصلی Eclipse GlassFish بنیان گذاشته شده و پشتیبانی تجاری، مشاوره و توسعه برای GlassFish و Jakarta EE ارائه می‌دهد. نسخه نمایش داده شده، آخرین نسخه پایدار Eclipse GlassFish است.',
      features: [
        { name: 'Eclipse GlassFish', text: 'GlassFish پیاده‌سازی مرجع و متن باز Jakarta EE است و OmniFish یکی از مشارکت‌کنندگان اصلی آن است.' },
        { name: 'پشتیبانی تجاری', text: 'پشتیبانی سازمانی، رفع اشکال و وصله‌های امنیتی برای GlassFish در محیط تولید.' },
        { name: 'مشارکت در Jakarta EE', text: 'عضو Jakarta EE Working Group و مشارکت فعال در توسعه مشخصه‌ها.' },
        { name: 'پروژه‌های متن باز', text: 'مشارکت در پروژه‌های متن باز و ابزارهای اکوسیستم Jakarta EE.' },
      ],
      outro: 'OmniFish به سازمان‌ها کمک می‌کند تا برنامه‌های Jakarta EE را با GlassFish به شکلی پایدار و پشتیبانی‌شده اجرا کنند.',
    },
    en: {
      intro:
        'OmniFish is a company founded by core developers of Eclipse GlassFish. It offers commercial support, consulting and development for GlassFish and Jakarta EE. The version shown is the latest stable Eclipse GlassFish release.',
      features: [
        { name: 'Eclipse GlassFish', text: 'GlassFish is the open source compatible implementation of Jakarta EE, and OmniFish is one of its main contributors.' },
        { name: 'Commercial support', text: 'Enterprise support, bug fixes and security patches for GlassFish in production.' },
        { name: 'Jakarta EE contributor', text: 'A member of the Jakarta EE Working Group that actively helps develop the specifications.' },
        { name: 'Open source projects', text: 'Contributes to open source projects and tooling across the Jakarta EE ecosystem.' },
      ],
      outro: 'OmniFish helps organizations run Jakarta EE applications on GlassFish in a stable, supported way.',
    },
  },
];
