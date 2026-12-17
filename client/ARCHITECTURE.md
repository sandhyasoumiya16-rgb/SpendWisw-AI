Spendwise AI – System Architecture

1. Project Overview

Spendwise AI is an AI-powered application that helps users estimate and optimize the cost of Large Language Model (LLM) usage. Users can enter their requirements in plain English and receive structured workload information, estimated monthly costs, and optimization recommendations.

2. System Architecture Diagram

flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Plain-English Input]
    C --> D[Backend API - Node.js]
    D --> E[Input Validation]
    E --> F[Workload Analysis]
    F --> G[Cost Calculation Engine]
    G --> H[Model Pricing Data]
    H --> I[Cost Estimation]
    I --> J[Optimization Results]
    J --> K[Final Report]
    K --> B

3. Data Flow: Plain-English Input to Final Report

1. The user enters an AI workload description in plain English.
2. The frontend collects the input and sends it to the backend API.
3. The backend validates the incoming request.
4. The application identifies relevant workload information.
5. The cost calculation engine estimates monthly usage costs.
6. Model pricing information is used to calculate estimated costs.
7. The optimizer presents suitable model recommendations.
8. The final report displays workload details, estimated costs, and optimization results.

4. Technology Stack and Why It Was Chosen

- React: Used to build a responsive and interactive user interface.
- TypeScript: Helps improve code quality through static type checking.
- Node.js: Handles backend operations and API requests.
- Express / Node.js HTTP API: Supports communication between the frontend and backend, depending on the implemented server configuration.
- CSS: Used for application styling and responsive layouts.
- Vercel: Used to deploy and host the frontend application.
- GitHub: Used for source code management and version control.

5. Controlling LLM Cost and Latency

The application uses the following approaches:

1. Input validation prevents unnecessary processing.
2. Workload descriptions are limited to a reasonable length.
3. Cost calculations are performed using application logic where possible.
4. Model pricing information is maintained separately from the calculation logic.
5. The application avoids unnecessary repeated calculations.
6. AI requests, where enabled, should use bounded input and output sizes.

6. Scaling to 10,000 Reports Per Day

To support 10,000 reports per day, the following improvements could be introduced:

- Deploy multiple backend instances behind a load balancer.
- Use a queue system for processing report-generation requests.
- Introduce Redis caching for frequently requested calculations.
- Store report data in a scalable database.
- Add database indexing for faster retrieval.
- Monitor API response times and server performance.
- Apply rate limiting to prevent excessive requests.
- Use asynchronous processing for time-consuming tasks.
- Monitor AI usage and enforce request and token limits.

7. Design Decisions and Trade-offs

1. React instead of a traditional static interface: Chosen for reusable components and interactive features.
2. TypeScript instead of plain JavaScript: Chosen for better maintainability and fewer type-related errors.
3. Application-based cost calculation: Reduces unnecessary AI calls and makes calculations more predictable.
4. Separate frontend and backend: Makes the application easier to maintain and deploy.
5. Vercel deployment: Provides a straightforward way to host and update the frontend.

8. Future Improvements

- Integrate additional LLM providers.
- Add verified and regularly updated model pricing.
- Improve AI-based workload extraction.
- Add report export and download functionality.
- Introduce user authentication and report history.
- Improve scalability and monitoring.

9. Live Application

Spendwise AI: [https://spend-wise-ai-git-main-motobond-inventory.vercel.app/]