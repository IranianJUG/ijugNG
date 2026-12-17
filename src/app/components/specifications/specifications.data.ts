// Specification lists from https://jakarta.ee/specifications/ and
// https://microprofile.io/specifications/ . English summaries follow those
// sites; Persian summaries are translations. "version" is the latest final
// release listed there (empty if none has shipped yet).

import { FrameworkText } from '../frameworks/frameworks.data';

export type SpecGroup = 'profile' | 'coreprofile' | 'webprofile' | 'platform' | 'standalone';

export interface Specification {
  key: string;
  title: string;
  group: SpecGroup;
  version: string;
  url: string;
  summary: { fa: string; en: string };
}

export interface SpecFamily {
  key: 'jakartaee' | 'microprofile';
  title: string;
  logo: string;
  url: string;
  groups: SpecGroup[];
  fa: FrameworkText;
  en: FrameworkText;
  specs: Specification[];
}

const JAKARTA_SPECS: Specification[] = [
  { key: 'platform', title: 'Jakarta EE Platform', group: 'profile', version: '11', url: 'https://jakarta.ee/specifications/platform/',
    summary: { fa: 'بستری کامل برای میزبانی و اجرای برنامه‌های Jakarta EE', en: 'Defines a platform for hosting Jakarta EE applications' } },
  { key: 'webprofile', title: 'Jakarta EE Web Profile', group: 'profile', version: '11', url: 'https://jakarta.ee/specifications/webprofile/',
    summary: { fa: 'پروفایل وب پلتفرم برای میزبانی برنامه‌های وب Jakarta EE', en: 'Web profile of platform for hosting Jakarta EE applications' } },
  { key: 'coreprofile', title: 'Jakarta EE Core Profile', group: 'profile', version: '11', url: 'https://jakarta.ee/specifications/coreprofile/',
    summary: { fa: 'پروفایل هسته پلتفرم برای ران‌تایم‌های کوچک‌تر و میکروسرویس‌ها', en: 'Core profile of platform for smaller runtimes' } },
  { key: 'annotations', title: 'Jakarta Annotations', group: 'coreprofile', version: '3.0', url: 'https://jakarta.ee/specifications/annotations/',
    summary: { fa: 'انوتیشن‌های اعلانی برای مفاهیم معنایی رایج', en: 'Declarative style annotations for common semantic concepts' } },
  { key: 'cdi', title: 'Jakarta Contexts and Dependency Injection', group: 'coreprofile', version: '5.0', url: 'https://jakarta.ee/specifications/cdi/',
    summary: { fa: 'تزریق وابستگی اعلانی و سرویس‌های پشتیبان آن', en: 'Declarative dependency injection and supporting services' } },
  { key: 'dependency-injection', title: 'Jakarta Dependency Injection', group: 'coreprofile', version: '2.0', url: 'https://jakarta.ee/specifications/dependency-injection/',
    summary: { fa: 'انوتیشن‌های مشترک برای تزریق وابستگی اعلانی', en: 'Common declarative dependency injection annotations' } },
  { key: 'interceptors', title: 'Jakarta Interceptors', group: 'coreprofile', version: '2.2', url: 'https://jakarta.ee/specifications/interceptors/',
    summary: { fa: 'سازوکاری برای رهگیری متدهای تجاری و رویدادها', en: 'Defines a means of interposing on business method/events' } },
  { key: 'jsonb', title: 'Jakarta JSON Binding', group: 'coreprofile', version: '3.0', url: 'https://jakarta.ee/specifications/jsonb/',
    summary: { fa: 'تبدیل اشیاء POJO به JSON و برعکس', en: 'Binding framework for converting POJOs to/from JSON docs' } },
  { key: 'jsonp', title: 'Jakarta JSON Processing', group: 'coreprofile', version: '2.1', url: 'https://jakarta.ee/specifications/jsonp/',
    summary: { fa: 'API برای پردازش، تولید، تبدیل و پرس‌وجوی اسناد JSON', en: 'API to parse, generate, transform, and query JSON docs' } },
  { key: 'restful-ws', title: 'Jakarta RESTful Web Services', group: 'coreprofile', version: '4.0', url: 'https://jakarta.ee/specifications/restful-ws/',
    summary: { fa: 'API برای توسعه سرویس‌های وب مبتنی بر الگوی REST', en: 'API to develop web services following the REST pattern' } },
  { key: 'authentication', title: 'Jakarta Authentication', group: 'webprofile', version: '3.1', url: 'https://jakarta.ee/specifications/authentication/',
    summary: { fa: 'SPI سطح پایین کانتینر برای سازوکارهای احراز هویت', en: 'Low-level container SPI for authentication mechanisms' } },
  { key: 'concurrency', title: 'Jakarta Concurrency', group: 'webprofile', version: '3.1', url: 'https://jakarta.ee/specifications/concurrency/',
    summary: { fa: 'API همروندی در سطح برنامه که با کانتینر یکپارچه است', en: 'API for app level concurrency that integrates with container' } },
  { key: 'data', title: 'Jakarta Data', group: 'webprofile', version: '1.0', url: 'https://jakarta.ee/specifications/data/',
    summary: { fa: 'دسترسی استاندارد به داده با الگوی Repository', en: 'Standardized Data Access with the Repository pattern' } },
  { key: 'debugging', title: 'Jakarta Debugging Support for Other Languages', group: 'webprofile', version: '2.0', url: 'https://jakarta.ee/specifications/debugging/',
    summary: { fa: 'پشتیبانی از دیباگ زبان‌های غیر جاوا', en: 'non-Java language debugging support' } },
  { key: 'enterprise-beans', title: 'Jakarta Enterprise Beans', group: 'webprofile', version: '4.0', url: 'https://jakarta.ee/specifications/enterprise-beans/',
    summary: { fa: 'معماری و API برای برنامه‌های تجاری مبتنی بر کامپوننت', en: 'Architecture/API for component-based business applications' } },
  { key: 'expression-language', title: 'Jakarta Expression Language', group: 'webprofile', version: '6.0', url: 'https://jakarta.ee/specifications/expression-language/',
    summary: { fa: 'زبان عبارات برای برنامه‌های جاوا', en: 'Defines an expression language for Java applications' } },
  { key: 'faces', title: 'Jakarta Faces', group: 'webprofile', version: '4.1', url: 'https://jakarta.ee/specifications/faces/',
    summary: { fa: 'فریمورک MVC برای ساخت رابط کاربری برنامه‌های وب', en: 'MVC framework for building user interfaces for web apps' } },
  { key: 'pages', title: 'Jakarta Pages', group: 'webprofile', version: '4.0', url: 'https://jakarta.ee/specifications/pages/',
    summary: { fa: 'موتور قالب برای برنامه‌های وب', en: 'Defines a template engine for web applications' } },
  { key: 'persistence', title: 'Jakarta Persistence', group: 'webprofile', version: '3.2', url: 'https://jakarta.ee/specifications/persistence/',
    summary: { fa: 'مدیریت ماندگاری داده و نگاشت شیء-رابطه‌ای (ORM)', en: 'Management of persistence and object/relational mapping' } },
  { key: 'query', title: 'Jakarta Query', group: 'webprofile', version: '', url: 'https://jakarta.ee/specifications/query/',
    summary: { fa: 'زبان پرس‌وجوی شیءگرا', en: 'An object-oriented query language' } },
  { key: 'security', title: 'Jakarta Security', group: 'webprofile', version: '4.0', url: 'https://jakarta.ee/specifications/security/',
    summary: { fa: 'استانداردی برای ساخت برنامه‌های سازمانی امن', en: 'Defines a standard for creating secure EE applications' } },
  { key: 'servlet', title: 'Jakarta Servlet', group: 'webprofile', version: '6.1', url: 'https://jakarta.ee/specifications/servlet/',
    summary: { fa: 'API سمت سرور برای پردازش درخواست‌ها و پاسخ‌های HTTP', en: 'A server-side API for handling HTTP requests and responses' } },
  { key: 'tags', title: 'Jakarta Standard Tag Library', group: 'webprofile', version: '3.0', url: 'https://jakarta.ee/specifications/tags/',
    summary: { fa: 'مجموعه‌ای از تگ‌ها برای ساده‌سازی توسعه JSP', en: 'Provides a set of tags to simplify the JSP development' } },
  { key: 'transactions', title: 'Jakarta Transactions', group: 'webprofile', version: '2.0', url: 'https://jakarta.ee/specifications/transactions/',
    summary: { fa: 'مدیریت تراکنش‌ها مطابق با استاندارد X/Open XA', en: 'Allows handling transactions consistent with X/Open XA-spec' } },
  { key: 'bean-validation', title: 'Jakarta Validation', group: 'webprofile', version: '3.1', url: 'https://jakarta.ee/specifications/bean-validation/',
    summary: { fa: 'تعریف و اعتبارسنجی قیدها در سطح اشیاء', en: 'Object level constraint declaration and validation facility' } },
  { key: 'websocket', title: 'Jakarta WebSocket', group: 'webprofile', version: '2.2', url: 'https://jakarta.ee/specifications/websocket/',
    summary: { fa: 'API نقاط پایانی سرور و کلاینت برای پروتکل WebSocket', en: 'API for Server and Client Endpoints for WebSocket protocol' } },
  { key: 'activation', title: 'Jakarta Activation', group: 'platform', version: '2.1', url: 'https://jakarta.ee/specifications/activation/',
    summary: { fa: 'سرویس‌های استاندارد برای دسترسی به داده‌ها بر اساس نوع MIME', en: 'Defines standard services for MIME type data access' } },
  { key: 'authorization', title: 'Jakarta Authorization', group: 'platform', version: '3.0', url: 'https://jakarta.ee/specifications/authorization/',
    summary: { fa: 'SPI سطح پایین کانتینر برای ماژول‌های مجوزدهی', en: 'Low-level container SPI for authorization modules' } },
  { key: 'batch', title: 'Jakarta Batch', group: 'platform', version: '2.1', url: 'https://jakarta.ee/specifications/batch/',
    summary: { fa: 'API و زبانی مبتنی بر XML برای تعریف و اجرای کارهای دسته‌ای', en: 'API plus an XML-based batch job specification language' } },
  { key: 'connectors', title: 'Jakarta Connectors', group: 'platform', version: '2.1', url: 'https://jakarta.ee/specifications/connectors/',
    summary: { fa: 'معماری اتصال برنامه‌ها به سیستم‌های اطلاعاتی سازمانی', en: 'Architecture for connecting apps to enterprise info systems' } },
  { key: 'mail', title: 'Jakarta Mail', group: 'platform', version: '2.1', url: 'https://jakarta.ee/specifications/mail/',
    summary: { fa: 'چارچوبی برای ساخت برنامه‌های ایمیل و پیام‌رسانی', en: 'Framework to build mail and messaging applications' } },
  { key: 'messaging', title: 'Jakarta Messaging', group: 'platform', version: '3.1', url: 'https://jakarta.ee/specifications/messaging/',
    summary: { fa: 'پیام‌رسانی ناهمگام، قابل اطمینان و با وابستگی کم', en: 'Messaging via loosely coupled, reliable asynch services' } },
  { key: 'nosql', title: 'Jakarta NoSQL', group: 'platform', version: '1.0', url: 'https://jakarta.ee/specifications/nosql/',
    summary: { fa: 'استانداردی برای کار با پایگاه‌داده‌های NoSQL', en: 'A standard for working with NoSQL databases' } },
  { key: 'agentic-ai', title: 'Jakarta Agentic Artificial Intelligence', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/agentic-ai/',
    summary: { fa: 'API جاکارتا برای هوش مصنوعی عامل‌محور (Agentic AI)', en: 'Jakarta API for Agentic AI' } },
  { key: 'crac', title: 'Jakarta CRaC', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/crac/',
    summary: { fa: 'استانداردسازی رفتار رویدادهای checkpoint و restore', en: 'Standardizes the behaviour for checkpoint and restore events' } },
  { key: 'config', title: 'Jakarta Config', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/config/',
    summary: { fa: 'استانداردسازی پیکربندی خارجی برنامه‌ها', en: 'Standardizes externalized configuration' } },
  { key: 'deployment', title: 'Jakarta Deployment', group: 'standalone', version: '1.7', url: 'https://jakarta.ee/specifications/deployment/',
    summary: { fa: 'APIهای استقرار برای برنامه‌های Jakarta EE', en: 'Deployment APIs for assembled Jakarta EE applications' } },
  { key: 'enterprise-ws', title: 'Jakarta Enterprise Web Services', group: 'standalone', version: '2.0', url: 'https://jakarta.ee/specifications/enterprise-ws/',
    summary: { fa: 'معماری سرویس‌های وب برای Jakarta EE', en: 'Web Services for Jakarta EE architecture' } },
  { key: 'mvc', title: 'Jakarta MVC', group: 'standalone', version: '3.0', url: 'https://jakarta.ee/specifications/mvc/',
    summary: { fa: 'استانداردسازی الگوی MVC مبتنی بر اکشن', en: 'Standardizes the action-based model-view-controller pattern' } },
  { key: 'managedbeans', title: 'Jakarta Managed Beans', group: 'standalone', version: '2.0', url: 'https://jakarta.ee/specifications/managedbeans/',
    summary: { fa: 'سرویس‌های پایه برای اشیاء مدیریت‌شده توسط کانتینر', en: 'Defines set of basic services for container-managed objects' } },
  { key: 'management', title: 'Jakarta Management', group: 'standalone', version: '1.1', url: 'https://jakarta.ee/specifications/management/',
    summary: { fa: 'مدل مدیریتی برای ارائه و دسترسی به اطلاعات', en: 'Management model for exposing and accessing information' } },
  { key: 'portlet', title: 'Jakarta Portlet', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/portlet/',
    summary: { fa: 'APIها و الزامات برنامه‌ها و کانتینرهای پورتلت', en: 'APIs and requirements for portlet apps and containers' } },
  { key: 'portlet-bridge', title: 'Jakarta Portlet Bridge', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/portlet-bridge/',
    summary: { fa: 'پلی برای اجرای برنامه‌های Faces در کانتینرهای پورتلت', en: 'Bridge API for running Faces webapps in portlet containers' } },
  { key: 'rpc', title: 'Jakarta RPC', group: 'standalone', version: '', url: 'https://jakarta.ee/specifications/rpc/',
    summary: { fa: 'استانداردسازی gRPC در Jakarta EE', en: 'Standardizes gRPC within Jakarta EE' } },
  { key: 'soap-attachments', title: 'Jakarta SOAP with Attachments', group: 'standalone', version: '3.0', url: 'https://jakarta.ee/specifications/soap-attachments/',
    summary: { fa: 'API برای SOAP 1.1، SOAP 1.2 و پیوست‌های SOAP', en: 'API for SOAP 1.1, SOAP 1.2, and SOAP Attachments Feature' } },
  { key: 'web-services-metadata', title: 'Jakarta Web Services Metadata', group: 'standalone', version: '3.0', url: 'https://jakarta.ee/specifications/web-services-metadata/',
    summary: { fa: 'تعریف سرویس‌های وب برای اتصال WSDL و پیکربندی', en: 'Defines web services for WSDL binding, and configuration' } },
  { key: 'xml-binding', title: 'Jakarta XML Binding', group: 'standalone', version: '4.0', url: 'https://jakarta.ee/specifications/xml-binding/',
    summary: { fa: 'نگاشت خودکار بین اسناد XML و اشیاء POJO', en: 'API and tools automate mapping between XML docs and POJOs' } },
  { key: 'xml-rpc', title: 'Jakarta XML RPC', group: 'standalone', version: '1.1', url: 'https://jakarta.ee/specifications/xml-rpc/',
    summary: { fa: 'APIهای جاوا برای استانداردهای RPC مبتنی بر XML', en: 'Defines consistent Java APIs for XML based RPC standards' } },
  { key: 'xml-registries', title: 'Jakarta XML Registries', group: 'standalone', version: '1.0', url: 'https://jakarta.ee/specifications/xml-registries/',
    summary: { fa: 'API برای مجموعه‌ای تعامل‌پذیر از سرویس‌های رجیستری', en: 'API for interoperable set of registry services' } },
  { key: 'xml-web-services', title: 'Jakarta XML Web Services', group: 'standalone', version: '4.0', url: 'https://jakarta.ee/specifications/xml-web-services/',
    summary: { fa: 'سرویس‌های وب مبتنی بر XML و SOAP', en: 'Defines a means for XML-Based Web Services based on SOAP' } },
];

const MICROPROFILE_SPECS: Specification[] = [
  { key: 'config', title: 'MicroProfile Config', group: 'platform', version: '', url: 'https://microprofile.io/specifications/config/',
    summary: { fa: 'پیکربندی خارجی برنامه از منابع مختلف بدون نیاز به بسته‌بندی مجدد', en: 'Externalized configuration from many sources without repackaging the app' } },
  { key: 'fault-tolerance', title: 'MicroProfile Fault Tolerance', group: 'platform', version: '', url: 'https://microprofile.io/specifications/fault-tolerance/',
    summary: { fa: 'الگوهای تحمل خطا مانند Retry، Timeout، Circuit Breaker و Fallback', en: 'Resilience patterns such as retry, timeout, circuit breaker and fallback' } },
  { key: 'graphql', title: 'MicroProfile GraphQL', group: 'platform', version: '', url: 'https://microprofile.io/specifications/graphql/',
    summary: { fa: 'ساخت APIهای GraphQL با رویکرد code-first', en: 'Code-first API for building GraphQL services' } },
  { key: 'health', title: 'MicroProfile Health', group: 'platform', version: '', url: 'https://microprofile.io/specifications/health/',
    summary: { fa: 'بررسی سلامت سرویس (liveness، readiness و startup) برای ارکستریتورهایی مانند Kubernetes', en: 'Liveness, readiness and startup checks for orchestrators like Kubernetes' } },
  { key: 'jakartaee-core', title: 'Jakarta EE (Core Profile)', group: 'platform', version: '', url: 'https://jakarta.ee/specifications/coreprofile/',
    summary: { fa: 'MicroProfile بر پایه Jakarta EE Core Profile (CDI، REST، JSON) ساخته شده است', en: 'MicroProfile builds on the Jakarta EE Core Profile (CDI, REST, JSON)' } },
  { key: 'jwt', title: 'MicroProfile JWT Authentication', group: 'platform', version: '', url: 'https://microprofile.io/specifications/jwt/',
    summary: { fa: 'احراز هویت و کنترل دسترسی مبتنی بر نقش با توکن‌های JWT', en: 'Role-based access control using JSON Web Tokens' } },
  { key: 'open-api', title: 'MicroProfile OpenAPI', group: 'platform', version: '', url: 'https://microprofile.io/specifications/open-api/',
    summary: { fa: 'تولید مستندات OpenAPI برای سرویس‌های REST', en: 'Generates OpenAPI documents for REST services' } },
  { key: 'reactive-messaging', title: 'MicroProfile Reactive Messaging', group: 'platform', version: '', url: 'https://microprofile.io/specifications/reactive-messaging/',
    summary: { fa: 'پیام‌رسانی ناهمگام و رویدادمحور بین سرویس‌ها، مثلاً با Kafka', en: 'Asynchronous, event-driven messaging between services, e.g. with Kafka' } },
  { key: 'rest-client', title: 'MicroProfile Rest Client', group: 'platform', version: '', url: 'https://microprofile.io/specifications/rest-client/',
    summary: { fa: 'فراخوانی نوع‌امن سرویس‌های REST از طریق اینترفیس‌های جاوا', en: 'Type-safe calls to REST services through Java interfaces' } },
  { key: 'telemetry', title: 'MicroProfile Telemetry', group: 'platform', version: '', url: 'https://microprofile.io/specifications/telemetry/',
    summary: { fa: 'ردیابی، متریک و لاگ با OpenTelemetry', en: 'Tracing, metrics and logs with OpenTelemetry' } },
  { key: 'lra', title: 'MicroProfile LRA', group: 'platform', version: '', url: 'https://microprofile.io/specifications/lra/',
    summary: { fa: 'هماهنگی تراکنش‌های طولانی‌مدت (Long Running Actions) بین میکروسرویس‌ها', en: 'Coordinates Long Running Actions across microservices' } },
  { key: 'metrics', title: 'MicroProfile Metrics', group: 'standalone', version: '', url: 'https://microprofile.io/specifications/metrics/',
    summary: { fa: 'ثبت و ارائه معیارهای عملکردی سرویس', en: 'Records and exposes service metrics' } },
];

export const SPEC_FAMILIES: SpecFamily[] = [
  {
    key: 'jakartaee',
    title: 'Jakarta EE',
    logo: '/frameworks/jakarta.png',
    url: 'https://jakarta.ee/specifications/',
    groups: ['profile', 'coreprofile', 'webprofile', 'platform', 'standalone'],
    fa: {
      intro:
        'Jakarta EE (Enterprise Edition) یک پلتفرم قوی و جامع برای توسعه و اجرای برنامه‌های سازمانی جاوا است. این پلتفرم که به عنوان جانشین Java EE توسعه یافته، تحت نظارت بنیاد Eclipse قرار دارد و شامل مجموعه‌ای از استانداردها و APIهای مورد نیاز برای ساخت برنامه‌های سازمانی بزرگ و پیچیده است.',
      features: [
        {
          name: 'توسعه سریع و آسان',
          text: 'Jakarta EE با ارائه مجموعه‌ای از APIها و سرویس‌های استاندارد، فرآیند توسعه برنامه‌های سازمانی را ساده و سریع می‌کند. این استانداردها شامل مواردی مانند مدیریت تراکنش، امنیت، سرویس‌های وب، و ارتباط با دیتابیس هستند.',
        },
        {
          name: 'پشتیبانی از استانداردهای صنعتی',
          text: 'Jakarta EE مجموعه‌ای از مشخصات استاندارد صنعتی را فراهم می‌کند که توسط بسیاری از سرورهای برنامه سازمانی پشتیبانی می‌شوند؛ از جمله Servlet، JPA، EJB، JAX-RS و بسیاری دیگر.',
        },
        {
          name: 'مقیاس‌پذیری و استقرار',
          text: 'برنامه‌های توسعه‌یافته با Jakarta EE به راحتی می‌توانند در محیط‌های مختلف از جمله سرورهای برنامه سازمانی و محیط‌های ابری مستقر شوند.',
        },
        {
          name: 'مدیریت تراکنش‌ها',
          text: 'Jakarta EE امکانات قدرتمندی برای مدیریت تراکنش‌ها فراهم می‌کند که توسعه‌دهندگان را قادر می‌سازد تراکنش‌های پیچیده را به صورت دکلاراتیو یا برنامه‌نویسی مدیریت کنند.',
        },
        {
          name: 'امنیت',
          text: 'Jakarta EE ابزارها و APIهایی برای مدیریت امنیت، احراز هویت و مجوزدهی ارائه می‌دهد.',
        },
        {
          name: 'پشتیبانی از میکروسرویس‌ها',
          text: 'Jakarta EE در کنار استانداردهایی مانند MicroProfile به توسعه‌دهندگان کمک می‌کند تا برنامه‌های میکروسرویس قوی و مقیاس‌پذیر ایجاد کنند.',
        },
        {
          name: 'توسعه مبتنی بر کامپوننت',
          text: 'Jakarta EE از مدل‌های کامپوننتی مانند EJB و CDI (Contexts and Dependency Injection) پشتیبانی می‌کند که به ساخت برنامه‌هایی انعطاف‌پذیر و قابل نگهداری کمک می‌کند.',
        },
      ],
      outro:
        'با توجه به این ویژگی‌ها، Jakarta EE یک پلتفرم ایده‌آل برای توسعه برنامه‌های سازمانی بزرگ، مقیاس‌پذیر و پایدار است.',
    },
    en: {
      intro:
        'Jakarta EE is a robust, comprehensive platform for building and running enterprise Java applications. The successor to Java EE, it is governed by the Eclipse Foundation and provides the standards and APIs needed for large, complex enterprise systems.',
      features: [
        { name: 'Fast, simple development', text: 'Standard APIs and services for transactions, security, web services and database access make enterprise development quicker.' },
        { name: 'Industry standards', text: 'Specifications such as Servlet, JPA, EJB and JAX-RS are supported by many application servers.' },
        { name: 'Scalable deployment', text: 'Applications deploy easily to application servers and cloud environments alike.' },
        { name: 'Transaction management', text: 'Complex transactions can be managed declaratively or programmatically.' },
        { name: 'Security', text: 'Tools and APIs for authentication and authorization.' },
        { name: 'Microservices', text: 'Together with standards such as MicroProfile, it supports building robust, scalable microservices.' },
        { name: 'Component based', text: 'Component models like EJB and CDI (Contexts and Dependency Injection) keep applications flexible and maintainable.' },
      ],
      outro: 'These qualities make Jakarta EE a strong platform for large, scalable and stable enterprise applications.',
    },
    specs: JAKARTA_SPECS,
  },
  {
    key: 'microprofile',
    title: 'MicroProfile',
    logo: '/frameworks/micro.png',
    url: 'https://microprofile.io/specifications/',
    groups: ['platform', 'standalone'],
    fa: {
      intro:
        'MicroProfile مجموعه‌ای از مشخصات و استانداردها برای توسعه میکروسرویس‌های جاوا است که به طور خاص برای برنامه‌های میکروسرویس بومی ابری طراحی شده است. این پروژه در سال ۲۰۱۶ با همکاری چندین شرکت بزرگ صنعت نرم‌افزار آغاز شد.',
      features: [
        { name: 'Config', text: 'مدیریت پیکربندی‌ها به صورت پویا و مرکزی.' },
        { name: 'Fault Tolerance', text: 'ارائه الگوهای تحمل خطا مانند تلاش مجدد و زمان‌بندی.' },
        { name: 'JWT Propagation', text: 'مدیریت هویت و امنیت با استفاده از JSON Web Tokens.' },
        { name: 'Metrics', text: 'جمع‌آوری و گزارش‌دهی معیارهای عملکردی.' },
        { name: 'Health Checks', text: 'بررسی وضعیت سلامت سرویس‌ها برای اطمینان از عملکرد صحیح آنها.' },
        { name: 'OpenAPI', text: 'مستندسازی و تعامل با APIها.' },
        { name: 'REST Client', text: 'ساده‌سازی ارتباط با سرویس‌های RESTful.' },
        { name: 'OpenTracing', text: 'ردگیری درخواست‌ها در سراسر سیستم برای یافتن نقاط ضعف و بهبود عملکرد.' },
      ],
      outro:
        'این استانداردها به توسعه‌دهندگان کمک می‌کند تا میکروسرویس‌های پایدار، مقیاس‌پذیر و قابل نگهداری بسازند و آنها را به راحتی در محیط‌هایی مانند Kubernetes و OpenShift مستقر کنند.',
    },
    en: {
      intro:
        'MicroProfile is a set of specifications for building cloud-native Java microservices. It started in 2016 as a collaboration between several major software companies.',
      features: [
        { name: 'Config', text: 'Dynamic, centralized configuration.' },
        { name: 'Fault Tolerance', text: 'Patterns such as retry and timeout.' },
        { name: 'JWT Propagation', text: 'Identity and security with JSON Web Tokens.' },
        { name: 'Metrics', text: 'Collecting and reporting performance metrics.' },
        { name: 'Health Checks', text: 'Checking that services are healthy and working correctly.' },
        { name: 'OpenAPI', text: 'Documenting and exploring APIs.' },
        { name: 'REST Client', text: 'Simpler calls to RESTful services.' },
        { name: 'OpenTracing', text: 'Tracing requests across the system to find bottlenecks.' },
      ],
      outro:
        'These standards help developers build stable, scalable, maintainable microservices and deploy them to platforms like Kubernetes and OpenShift.',
    },
    specs: MICROPROFILE_SPECS,
  },
];
