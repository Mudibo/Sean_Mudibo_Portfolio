export const caseStudies = [
  {
    slug: 'student-payments-api',
    title: 'Student Payments API',
    year: '2026',
    oneLiner: 'A RESTful API built during my internship at Family Bank Ltd',
    tags: ['C#', 'Docker', 'GitHub Actions','PostgreSQL', 'API Development','API Documentation'],
    accent: 'pink',
    problem:
      'During my internship at Family Bank Limited, I was assigned by the Integrations Team to develop an enterprise integration project that mirrored the type of systems they build. The objective was to design an API that enabled seamless communication between a bank and a university throughout the student fee payment process. Before accepting a payment, the bank needed to verify that a student existed and was eligible to make a payment. Once the transaction was complete, the university also needed to receive a secure payment notification to reconcile its records. The challenge was to design a reliable integration that supported secure authentication, accurate data exchange, and consistent communication between two independent systems.',
    requirements:
    [
      'Implement secure machine-to-machine authentication using OAuth 2.0.',
      'Validate student enrollment before allowing payment processing.',
      'Deliver payment notifications only after successful transactions.',
      'Support secure communication between external banking systems and the university platform.',
      'Design RESTful APIs with consistent request and response contracts.',
      'Follow enterprise software practices including containerized deployment, structured error handling, authorization, and maintainable architecture.'
    ],
    whatIBuilt:
      'Designed and developed an Enterprise Student Payment Integration API using ASP.NET Core that simulated communication between banking systems and university platforms. The platform supports student registration, enrollment validation, machine-to-machine authentication using OAuth 2.0, bank client management, student dues management, and secure payment notifications. I also implemented Dockerized deployment, policy-based authorization, structured error handling, rate limiting, and interactive API documentation with Swagger. The project provided hands-on experience in designing secure RESTful APIs and applying enterprise integration practices within a banking context.',
    LinktoProject:
      'https://github.com/Mudibo/StudentPayments_API',
  }
]

// TODO: Add future case studies here and keep accent alternating between "purple" and "pink".
