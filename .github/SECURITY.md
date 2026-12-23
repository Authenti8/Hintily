# Security

For vulnerabilities in the original Meetingly service, contact the upstream maintainer at **support@aiprimetech.io**. For Hintily-specific issues, report privately to the maintainer of this repository. Include reproduction steps.

Hintily keeps provider credentials on the managed relay. The desktop app carries a public client identifier and an account token, and sends AI requests to the relay. Keep the OpenAI key in the relay environment and out of application builds and version control.
