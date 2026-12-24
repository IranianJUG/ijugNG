// Tools shown on the Tools page (/tools), grouped into tabs.
// Logos are in public/tools/.

export type ToolLicense = 'open' | 'free' | 'freemium' | 'commercial';

export interface Tool {
  key: string;
  title: string;
  vendor: string;
  logo: string;
  url: string;
  license: ToolLicense;
  /** JDKs only: the JVM the distribution ships with. */
  jvm?: string;
  summary: { fa: string; en: string };
}

export interface ToolCategory {
  key: 'ide' | 'jdk' | 'server';
  tools: Tool[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    key: 'ide',
    tools: [
      {
        key: 'intellij', title: 'IntelliJ IDEA', vendor: 'JetBrains', logo: '/tools/jetbrains.png',
        url: 'https://www.jetbrains.com/idea/', license: 'freemium',
        summary: {
          fa: 'محیط توسعه هوشمند JetBrains برای جاوا و کاتلین با تکمیل کد دقیق، ری‌فکتورینگ قدرتمند و پشتیبانی گسترده از Spring، Jakarta EE و ابزارهای ساخت. هسته آن رایگان است و قابلیت‌های حرفه‌ای در نسخه Ultimate ارائه می‌شود.',
          en: 'JetBrains’ IDE for Java and Kotlin, with smart code completion, powerful refactoring and deep support for Spring, Jakarta EE and build tools. The core is free; professional features come with Ultimate.',
        },
      },
      {
        key: 'eclipse', title: 'Eclipse IDE', vendor: 'Eclipse Foundation', logo: '/tools/eclipseide.png',
        url: 'https://eclipseide.org/', license: 'open',
        summary: {
          fa: 'محیط توسعه متن باز و افزونه‌پذیر بنیاد Eclipse که سال‌هاست در پروژه‌های سازمانی جاوا استفاده می‌شود و با هزاران افزونه برای Jakarta EE، Maven، Git و زبان‌های دیگر گسترش می‌یابد.',
          en: 'The Eclipse Foundation’s open source, extensible IDE, a long-time staple of enterprise Java, extended by thousands of plugins for Jakarta EE, Maven, Git and other languages.',
        },
      },
      {
        key: 'netbeans', title: 'Apache NetBeans', vendor: 'Apache Software Foundation', logo: '/tools/netbeans.png',
        url: 'https://netbeans.apache.org/', license: 'open',
        summary: {
          fa: 'محیط توسعه متن باز بنیاد Apache با پشتیبانی آماده از جاوا، Maven، Gradle و Jakarta EE که بدون نصب افزونه اضافی قابل استفاده است.',
          en: 'The Apache Software Foundation’s open source IDE, with built-in support for Java, Maven, Gradle and Jakarta EE that works without extra plugins.',
        },
      },
    ],
  },
  {
    key: 'jdk',
    tools: [
      {
        key: 'openjdk', title: 'OpenJDK (HotSpot)', vendor: 'OpenJDK Community', logo: '/tools/openjdk.png',
        url: 'https://openjdk.org/', license: 'open', jvm: 'HotSpot',
        summary: {
          fa: 'پیاده‌سازی مرجع و متن باز جاوا. ماشین مجازی HotSpot آن، با کامپایلر JIT و جمع‌آورهای زباله مختلف، پایه اغلب توزیع‌های JDK است.',
          en: 'The open source reference implementation of Java. Its HotSpot JVM, with JIT compilation and several garbage collectors, is the base of most JDK distributions.',
        },
      },
      {
        key: 'oracle-jdk', title: 'Oracle JDK', vendor: 'Oracle', logo: '/tools/oracle.png',
        url: 'https://www.oracle.com/java/', license: 'commercial', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع Oracle از JDK مبتنی بر OpenJDK با پشتیبانی تجاری. نسخه‌های جدید آن با شرایط رایگان Oracle عرضه می‌شوند و به‌روزرسانی‌های بلندمدت نیاز به اشتراک دارند.',
          en: 'Oracle’s OpenJDK-based JDK with commercial support. Current releases are free under Oracle’s terms; long-term updates need a subscription.',
        },
      },
      {
        key: 'temurin', title: 'Eclipse Temurin', vendor: 'Adoptium (Eclipse Foundation)', logo: '/tools/temurin.png',
        url: 'https://adoptium.net/', license: 'open', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع رایگان و متن باز OpenJDK از پروژه Adoptium که با تست‌های کیفیت گسترده ساخته می‌شود و یکی از پراستفاده‌ترین JDKها است.',
          en: 'A free, open source OpenJDK build from the Adoptium project, built with extensive quality testing and one of the most widely used JDKs.',
        },
      },
      {
        key: 'zulu', title: 'Azul Zulu', vendor: 'Azul', logo: '/tools/azul.png',
        url: 'https://www.azul.com/downloads/', license: 'freemium', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع OpenJDK شرکت Azul برای پلتفرم‌ها و نسخه‌های متعدد جاوا. رایگان است و پشتیبانی تجاری و JVM پرکارایی Azul Platform Prime نیز ارائه می‌شود.',
          en: 'Azul’s OpenJDK build for many platforms and Java versions. Free to use, with commercial support and the high-performance Azul Platform Prime JVM available.',
        },
      },
      {
        key: 'corretto', title: 'Amazon Corretto', vendor: 'Amazon', logo: '/tools/corretto.png',
        url: 'https://aws.amazon.com/corretto/', license: 'free', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع رایگان OpenJDK آمازون با پشتیبانی بلندمدت که در سرویس‌های AWS در مقیاس بزرگ استفاده می‌شود.',
          en: 'Amazon’s free OpenJDK distribution with long-term support, used at scale across AWS services.',
        },
      },
      {
        key: 'semeru', title: 'IBM Semeru (OpenJ9)', vendor: 'IBM', logo: '/tools/openj9.png',
        url: 'https://developer.ibm.com/languages/java/semeru-runtimes/', license: 'free', jvm: 'Eclipse OpenJ9',
        summary: {
          fa: 'توزیع IBM که به جای HotSpot از ماشین مجازی Eclipse OpenJ9 استفاده می‌کند؛ با مصرف حافظه کمتر و راه‌اندازی سریع، مناسب کانتینرها و محیط‌های ابری.',
          en: 'IBM’s distribution that uses the Eclipse OpenJ9 JVM instead of HotSpot, with lower memory use and fast startup for containers and the cloud.',
        },
      },
      {
        key: 'graalvm', title: 'GraalVM', vendor: 'Oracle', logo: '/tools/graalvm.png',
        url: 'https://www.graalvm.org/', license: 'free', jvm: 'HotSpot + Graal JIT',
        summary: {
          fa: 'JDK با کامپایلر پیشرفته Graal که امکان ساخت باینری‌های بومی (Native Image) با راه‌اندازی بسیار سریع و اجرای چندزبانه را فراهم می‌کند.',
          en: 'A JDK with the advanced Graal compiler, able to build native images with near-instant startup and to run multiple languages.',
        },
      },
      {
        key: 'microsoft', title: 'Microsoft Build of OpenJDK', vendor: 'Microsoft', logo: '/tools/microsoft.png',
        url: 'https://www.microsoft.com/openjdk', license: 'free', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع رایگان OpenJDK مایکروسافت که در Azure و محصولات خود مایکروسافت استفاده می‌شود.',
          en: 'Microsoft’s free OpenJDK distribution, used across Azure and Microsoft’s own products.',
        },
      },
      {
        key: 'redhat', title: 'Red Hat build of OpenJDK', vendor: 'Red Hat', logo: '/tools/redhat.png',
        url: 'https://developers.redhat.com/products/openjdk/overview', license: 'free', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع OpenJDK شرکت Red Hat که برای RHEL و OpenShift بهینه شده و برای مشترکین Red Hat پشتیبانی می‌شود.',
          en: 'Red Hat’s OpenJDK build, tuned for RHEL and OpenShift and supported for Red Hat subscribers.',
        },
      },
      {
        key: 'liberica', title: 'BellSoft Liberica', vendor: 'BellSoft', logo: '/tools/liberica.png',
        url: 'https://bell-sw.com/libericajdk/', license: 'free', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع رایگان OpenJDK شرکت BellSoft با پشتیبانی از پلتفرم‌های متنوع و نسخه‌های کامل همراه با JavaFX؛ JDK پیش‌فرض Spring Boot در ساخت ایمیج.',
          en: 'BellSoft’s free OpenJDK build for many platforms, with full editions that bundle JavaFX; the default JDK in Spring Boot’s image builds.',
        },
      },
      {
        key: 'sapmachine', title: 'SapMachine', vendor: 'SAP', logo: '/tools/sapmachine.png',
        url: 'https://sapmachine.io/', license: 'open', jvm: 'HotSpot',
        summary: {
          fa: 'توزیع متن باز OpenJDK شرکت SAP که برای اجرای برنامه‌های جاوای SAP و مشتریان آن نگهداری می‌شود.',
          en: 'SAP’s open source OpenJDK build, maintained for running SAP’s Java applications and its customers’.',
        },
      },
    ],
  },
  {
    key: 'server',
    tools: [
      {
        key: 'glassfish', title: 'Eclipse GlassFish', vendor: 'Eclipse Foundation', logo: '/tools/glassfish.png',
        url: 'https://glassfish.org/', license: 'open',
        summary: {
          fa: 'سرور برنامه متن باز و سازگار با Jakarta EE که از دیرباز پیاده‌سازی مرجع این پلتفرم بوده است.',
          en: 'An open source, Jakarta EE compatible application server, long the reference implementation of the platform.',
        },
      },
      {
        key: 'weblogic', title: 'Oracle WebLogic Server', vendor: 'Oracle', logo: '/tools/oracle.png',
        url: 'https://www.oracle.com/java/weblogic/', license: 'commercial',
        summary: {
          fa: 'سرور برنامه تجاری Oracle برای برنامه‌های سازمانی بزرگ، با خوشه‌بندی، مدیریت تراکنش و یکپارچگی با محصولات Oracle.',
          en: 'Oracle’s commercial application server for large enterprise apps, with clustering, transaction management and integration with Oracle products.',
        },
      },
      {
        key: 'websphere', title: 'IBM WebSphere', vendor: 'IBM', logo: '/tools/ibm.png',
        url: 'https://www.ibm.com/products/websphere-application-server', license: 'commercial',
        summary: {
          fa: 'سرور برنامه سازمانی IBM. نسخه سبک و مدرن آن، WebSphere Liberty، بر پایه پروژه متن باز Open Liberty ساخته شده است.',
          en: 'IBM’s enterprise application server. Its lightweight, modern edition, WebSphere Liberty, is built on the open source Open Liberty project.',
        },
      },
      {
        key: 'jboss', title: 'JBoss EAP / WildFly', vendor: 'Red Hat', logo: '/tools/wildfly.png',
        url: 'https://www.wildfly.org/', license: 'open',
        summary: {
          fa: 'WildFly سرور برنامه متن باز و سریع سازگار با Jakarta EE است و JBoss EAP نسخه پشتیبانی‌شده تجاری آن توسط Red Hat است.',
          en: 'WildFly is a fast, open source Jakarta EE application server; JBoss EAP is Red Hat’s commercially supported version of it.',
        },
      },
      {
        key: 'jetty', title: 'Eclipse Jetty', vendor: 'Eclipse Foundation', logo: '/tools/jetty.png',
        url: 'https://jetty.org/', license: 'open',
        summary: {
          fa: 'وب‌سرور و کانتینر Servlet سبک و متن باز که به راحتی درون برنامه‌ها جاسازی می‌شود و در ابزارها و فریمورک‌های زیادی به کار رفته است.',
          en: 'A lightweight, open source web server and servlet container that embeds easily in applications and is used by many tools and frameworks.',
        },
      },
      {
        key: 'tomcat', title: 'Apache Tomcat', vendor: 'Apache Software Foundation', logo: '/tools/tomcat.png',
        url: 'https://tomcat.apache.org/', license: 'open',
        summary: {
          fa: 'پرکاربردترین کانتینر Servlet متن باز که مشخصه‌های Servlet، Pages و WebSocket را پیاده‌سازی می‌کند و سرور پیش‌فرض Spring Boot است.',
          en: 'The most widely used open source servlet container, implementing Servlet, Pages and WebSocket, and the default server in Spring Boot.',
        },
      },
    ],
  },
];
