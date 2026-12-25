# Project tree

```text
ijugNG/
├── public/                         # Publicly served images and icons
│   ├── draws/
│   ├── favicon/
│   ├── iduke/
│   ├── imgs/
│   └── sponsors/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── about-us/
│   │   │   ├── admin/               # Event table, add event, gallery upload
│   │   │   ├── contact-us/
│   │   │   ├── errors/error-404/
│   │   │   ├── events/             # Event list and event detail
│   │   │   ├── index/               # Landing page, header, footer
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── user/                # Profile, tickets, payments
│   │   ├── i18n/                    # Translation service and en/fa vocabularies
│   │   ├── interfaces/              # Event, payment, ticket, topic, etc.
│   │   ├── pipes/                   # Persian date pipe
│   │   ├── services/                # API and UI services
│   │   ├── app.component.{html,scss,ts}
│   │   ├── app.config.ts             # Standalone Angular providers
│   │   ├── app.routes.ts             # Route table
│   │   ├── http.interceptor.ts
│   │   └── token.interceptor.ts
│   ├── assets/                      # Fonts and CSS assets
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig*.json
└── README.md
```

Generated/dependency directories such as `node_modules`, build output, and IDE metadata are omitted.
