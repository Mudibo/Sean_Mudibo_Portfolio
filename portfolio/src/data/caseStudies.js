export const caseStudies = [
  {
    slug: 'student-payments-api',
    title: 'Student Payments API',
    year: '2026',
    oneLiner: 'A RESTful API built during my internship at Family Bank Ltd',
    tags: ['C#', 'Docker', 'GitHub Actions','PostgreSQL', 'API Development','API Documentation'],
    accent: 'pink',
    problem:
      'Smallholder farmers often decide when to sell produce using fragmented market signals, hearsay, and delayed local reports. That creates avoidable income swings, especially for households that depend on one or two seasonal crops. The goal of this project was to turn noisy data into practical guidance that supports timing decisions without requiring farmers to learn model internals.',
    constraints:
      'The data had missing intervals, inconsistent naming across markets, and sparse records during transport disruptions. Hardware and connectivity constraints also meant recommendations needed to be interpretable and lightweight rather than dependent on heavy real-time infrastructure. The timeline was fixed to one semester, so model complexity had to be balanced against deployment realism.',
    whatIBuilt:
      'I built a forecasting pipeline combining cleaned historical price series with weather and regional event indicators, then layered SHAP explanations to surface which factors were driving each prediction. The interface focused on actionable summaries rather than confidence-heavy dashboards, and every output included plain-language rationale. I chose simpler ensemble models over deep architectures to improve stability under irregular data quality.',
    LinktoProject:
      'https://github.com/Mudibo/StudentPayments_API',
  }
]

// TODO: Add future case studies here and keep accent alternating between "purple" and "pink".
