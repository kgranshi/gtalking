# G Talking — Advanced Build Brief for Gemini

> **Read this file before changing any code.** This repository contains an early prototype, not a finished product. Your task is to inspect the entire project and turn it into the most complete, reliable, secure, mobile-first version that can realistically be built with the existing codebase and free-tier services. Do not merely redesign the screen or write a plan: implement the improvements in working code, test them, and document exactly what remains.

## 1. Product vision

Build **G Talking**, a friendly Nepali-first AI companion with an animated robot character named **G**. The experience should feel like a natural two-way conversation:

1. The user speaks or types.
2. G listens and visibly enters a listening state.
3. G shows a thinking state while generating a reply.
4. G responds in natural Nepali text and, when supported, voice.
5. The robot's expression and animation reflect the conversation and its current state.

The app must be excellent on Android phones and small screens first, while also working on desktop browsers. Keep the interface simple, attractive, fast, accessible, and easy for a Nepali-speaking person to understand.

## 2. Important working rules

- First inspect **all existing files**, understand how they work together, and identify bugs and missing pieces.
- Preserve working functionality and the existing project identity. Do not delete or replace features just to make implementation easier.
- Make changes in small, coherent steps. Avoid a risky complete rewrite unless technically necessary.
- Keep the app deployable as a **web app and an Android APK/PWA using the same backend and user data**. Do not create two separate products or duplicate business logic.
- Prefer free/open-source technologies and Cloudflare free-tier-compatible services where practical. Do not introduce paid services as mandatory dependencies.
- Be truthful about limitations: free quotas are limited and may change; browser speech recognition and Nepali voices vary by device; background notifications and calling features may require native Android support.
- Do not claim a feature is complete unless it is implemented and tested.
- Do not hard-code secrets, API keys, passwords, private tokens, or credentials in frontend files, Git history, README examples, or APK assets.
- Never ask the project owner to paste secrets into source code. Use environment secrets and explain setup safely.
- Do not make a public deployment, publish an APK, or change live production settings without explicit approval.
- Keep the default branch `main` stable. If possible, develop substantial changes on a separate feature branch and provide a clear reviewable diff/PR; do not force-push or overwrite history.

## 3. Core conversation features

Implement and improve:

- Text chat with clear user/assistant message bubbles, timestamps, loading state, retry on recoverable errors, and a friendly empty state.
- Voice input with a large, easy-to-use microphone control, clear permission handling, recording/listening indicator, stop/cancel behavior, and editable transcription before sending where supported.
- Voice output with play/stop controls, selectable available voice options (for example masculine/feminine only if the device/provider actually offers them), and a setting to turn speech on/off.
- Natural Nepali-first conversation. Understand Nepali Unicode, Romanized Nepali, and common Nepali-English mixed messages. Reply in the user's language/style where appropriate.
- Graceful fallback to text when speech recognition or speech synthesis is unavailable. Never leave the interface stuck in listening or speaking state.
- Conversation history only when implemented with clear privacy controls and secure storage. Do not store sensitive conversations by default without clear user consent.
- Image upload and image understanding only if it can be implemented securely with supported APIs, file validation, size limits, and clear user consent. Do not expose provider keys in the browser.
- Optional web search only when configured and clearly labelled as sourced/current information. Do not invent search results.

## 4. G robot and interaction design

Improve the existing robot into a polished, consistent character:

- Distinct states: idle, listening, thinking, speaking, happy, sad, surprised, confused, and error/offline.
- Smooth animation and subtle gestures; avoid distracting constant motion.
- Speaking animation should synchronize as closely as practical with speech playback. If true phoneme-level lip-sync is not available, implement a clearly described lightweight mouth animation and do not call it full lip-sync.
- Expressions must remain friendly and respectful, not frightening or manipulative.
- Support reduced-motion accessibility preferences.
- Keep the robot responsive and visually clear on low-end Android devices.
- If an image or 3D model is needed, use assets with documented licenses and keep asset sizes optimized.

## 5. Age-appropriate behavior and safety

Provide a clear age-group setting (child, teen, adult, senior) only as a **self-declared preference**, not as verified age. Explain this honestly.

- Child and teen experiences must use stricter age-appropriate language and content boundaries.
- Do not provide sexual content, grooming-like behavior, dangerous instructions, or encouragement of secrecy to minors.
- Do not create romantic dependency, claim to be human, claim exclusive love, or discourage real-world relationships and trusted adults.
- For serious distress or danger, respond supportively and encourage contacting a trusted person or appropriate local emergency support.
- For older users, use patient, respectful, readable interaction and optional slower speech where supported.
- Adapt tone to the user's conversational style without stereotyping based on age.
- Add a clear privacy notice and explain what data is sent to the AI provider.
- Prompt instructions alone are not sufficient child-safety protection. Add server-side validation/moderation where practical and document remaining limitations. Do not market the app as certified or fully child-safe.

## 6. Backend, AI provider, and security

The current prototype uses a Cloudflare Worker as a Gemini API proxy. Review and improve this architecture.

- Keep all Gemini/provider API keys on the server as Cloudflare Worker secrets (for example `GEMINI_API_KEY`); never expose them to client JavaScript.
- Validate request methods, content types, JSON structure, message length, conversation length, and upload types/sizes.
- Add practical rate limiting and abuse protection suitable for a public service. Do not rely only on frontend checks.
- Restrict CORS to the real app origin(s), not wildcard `*` in production.
- Return safe, structured error messages and appropriate HTTP status codes. Never return secrets or raw internal stack traces.
- Add timeouts, retry rules only where safe, and graceful handling for provider quota exhaustion, network failure, invalid API keys, and unavailable models.
- Make model selection configurable using server-side environment variables. Verify model names against current provider support instead of assuming they remain valid.
- Add usage/cost controls and clear user-facing quota messages. Do not promise unlimited AI usage.
- Add security headers and protect against XSS, injection, and unsafe rendering. Render user/AI text as text by default; sanitize any intentionally supported rich content.
- Do not log full private conversations or sensitive personal data unnecessarily. Redact secrets and minimize logs.
- Add a health endpoint that reveals service status without exposing configuration or secrets.

## 7. Accounts, database, privacy, and admin (phased implementation)

Design a safe architecture for future multi-user use, but do not pretend these features exist until complete.

**Accounts**
- If adding accounts, use secure authentication, hashed passwords or a reputable supported identity provider, secure sessions, logout, and account deletion.
- Do not store passwords in plain text.
- Do not create a shared default account or expose one user's history to another.

**Database**
- If using Cloudflare D1, provide versioned SQL migrations and document how to apply them.
- Store only data needed for the feature and define retention/deletion behavior.
- Ensure every user's records are isolated by authenticated user ID and enforced server-side.

**Privacy**
- Give users clear controls to delete conversations and account data.
- Explain whether messages are sent to Gemini or another external provider.
- Do not claim end-to-end encryption unless it is actually implemented and independently justified.
- Do not store voice recordings unless the user explicitly opts in and the feature is properly secured.

**Admin dashboard**
- If implemented, restrict it to authorized administrators with secure authentication and role checks.
- Show service health, aggregate usage, quota/errors, and abuse signals.
- Admins should not be able to casually browse private user conversations. Default to privacy-preserving aggregate diagnostics.
- Never put admin credentials or privileged access logic in frontend code.

Implement the smallest secure useful version first. If full accounts/database/admin would make the project unstable, deliver a sound documented foundation and list the remaining work rather than adding fake buttons or insecure shortcuts.

## 8. Web + Android packaging

- Make the web app installable as a PWA where supported (manifest, icons, service worker, offline app shell).
- Ensure the web app and Android wrapper use the same hosted frontend/backend and same account/data system.
- If preparing Android packaging, prefer a maintainable Capacitor-based wrapper or another clearly documented approach. Do not claim an APK has been built unless an actual build artifact is produced and tested.
- Explain Android microphone permissions and any native permissions required.
- Do not cache private chat content in the service worker or local storage in a way that exposes it after logout.
- Offline mode should show a clear offline state; do not pretend AI chat works without a connection.

## 9. Accessibility and performance

- Mobile-first responsive layout, large touch targets, readable Nepali Unicode fonts, good contrast, keyboard support, and screen-reader labels.
- Optimize for low-memory Android phones and slower mobile data.
- Lazy-load large assets, minimize dependencies, and avoid unnecessary animation or background requests.
- Provide clear loading, empty, offline, permission-denied, and error states.
- Respect reduced motion and browser accessibility preferences.

## 10. Testing and quality requirements

Before calling the work complete:

- Check every route and UI interaction.
- Test on narrow mobile dimensions and desktop dimensions.
- Test Nepali Unicode and Romanized Nepali input.
- Test microphone permission granted/denied, unsupported speech APIs, voice playback, stop/cancel, and network loss.
- Test empty input, very long input, malformed requests, provider errors, quota exhaustion, and rate limiting.
- Verify API keys are not present in built frontend assets or browser network responses.
- Verify CORS is restricted correctly.
- Add automated tests for backend validation/security-critical logic where practical.
- Run available lint/build/test commands and report exact results. If no test setup exists, add a lightweight one where practical.
- Fix errors introduced by your changes. Do not hide failing tests or mark untested behavior as passed.

## 11. Required deliverables

Please work directly in this repository and provide:

1. A short audit of the existing code and the main risks found.
2. Implemented code changes, not just recommendations.
3. A list of changed/added files and what each does.
4. Exact local test/build commands and their actual results.
5. Phone-friendly, step-by-step Cloudflare deployment instructions.
6. A list of required Cloudflare bindings, variables, and secrets, clearly separating public variables from secret values. Never include actual secret values.
7. A feature status table: **working and tested / implemented but not tested / not implemented / blocked by provider or device**.
8. Remaining limitations, especially free-tier quotas, Nepali speech support, child-safety limitations, and Android background behavior.
9. If a change is too large to complete safely in one pass, prioritize a stable working milestone and explain the next milestone. Do not generate fake placeholder features.

## 12. Recommended implementation order

Use this order unless the existing code reveals a strong technical reason to change it:

**Milestone 1 — Stable foundation**
- Audit current files, fix bugs, improve mobile UI and accessibility.
- Harden the Worker proxy, request validation, CORS, error handling, rate limits, and secret handling.
- Make text chat reliably work with Gemini.

**Milestone 2 — Voice experience**
- Improve Nepali speech input/output, permission and unsupported-browser fallbacks, and robot state transitions.
- Test on Android browsers and document device-dependent behavior.

**Milestone 3 — Character and conversation quality**
- Improve robot expressions/animations, speaking animation, Nepali language handling, and safe age-aware behavior.

**Milestone 4 — Persistence and user controls**
- Add secure accounts and D1-backed history only after defining authentication, data isolation, retention, and deletion.

**Milestone 5 — PWA and Android**
- Add installable PWA support and a documented Android wrapper/build process.

**Milestone 6 — Admin and advanced features**
- Add privacy-preserving admin diagnostics, optional image understanding, and other advanced features only after core reliability and security are proven.

## Final instruction

Aim for the **best practical, production-minded version**, not the biggest feature list. Make thoughtful engineering decisions, explain trade-offs, and keep the app secure, usable, and affordable. Never sacrifice privacy or stability just to claim that more features are finished.
