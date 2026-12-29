---
name: masjid-al-falah-development
description: Project-specific development guidelines for the Masjid Al-Falah website using Next.js, Django, Supabase, and PostgreSQL. Use when developing features, modifying APIs, database schemas, authentication, mosque agenda, news, prayer schedules, and mosque cash management.
---

# Masjid Al-Falah Development Guidelines

## Project Identity

Project: Website Profil Masjid Al-Falah Baluwarti.

Location: Baluwarti, Pasar Kliwon, Surakarta, Central Java, Indonesia.

Frontend: Next.js.

Backend: Django.

Database: Supabase PostgreSQL, subject to repository verification.

## Core Development Principles

1. Always inspect existing source code before making changes.
2. Follow the existing project architecture.
3. Avoid unnecessary architectural changes.
4. Prioritize clean code and maintainability.
5. Reuse existing components and services.
6. Follow established naming conventions.
7. Avoid duplicate business logic.
8. Keep frontend and backend responsibilities separated.
9. Verify dependency versions before using new APIs.
10. Never assume an undocumented implementation exists.

## Frontend Guidelines

- Follow Next.js best practices.
- Use reusable components.
- Implement responsive layouts.
- Prioritize accessibility.
- Maintain consistent design tokens.
- Implement loading, error, and empty states.
- Optimize images and data fetching.
- Avoid unnecessary client-side rendering.

## Backend Guidelines

- Follow Django conventions.
- Separate business logic from views.
- Use appropriate serializers and validation if Django REST Framework is installed.
- Implement consistent API responses.
- Apply authentication and authorization server-side.
- Handle exceptions appropriately.
- Avoid unnecessary database queries.

## Database Guidelines

- Inspect the existing Supabase schema before modifications.
- Preserve existing relationships.
- Use migrations where appropriate.
- Apply RLS policies.
- Never expose service_role or secret keys.
- Avoid destructive database operations without explicit approval.
- Maintain data integrity.

## Mosque Features

### Prayer Schedule

- Use Masjid Al-Falah's geographic location.
- Use Asia/Jakarta timezone.
- Verify the prayer schedule data source.
- Handle external API failures.
- Do not fabricate prayer times.

### Mosque Agenda

- Maintain valid event dates.
- Validate publication status.
- Preserve existing agenda relationships.

### Mosque News

- Validate article content.
- Maintain publication status.
- Handle image uploads securely.

### Mosque Cash Management

This feature is planned and must not be considered implemented until verified.

Requirements:

- Public cash information.
- Income and expense records.
- Financial categories.
- Transaction history.
- Financial reports.
- Audit trail.
- Role-based permissions.

Financial calculations must maintain consistency and accuracy.

Do not expose internal financial records without publication authorization.

## Security Rules

- Never expose credentials.
- Never bypass authentication.
- Never trust frontend-only authorization.
- Validate all incoming data.
- Protect administrative endpoints.
- Review RLS policies before database changes.
- Preserve auditability of financial transactions.

## Development Workflow

Before implementation:

1. Inspect relevant files.
2. Read applicable project documentation.
3. Identify dependencies.
4. Identify potential side effects.
5. Propose an implementation plan.

After implementation:

1. Run relevant tests.
2. Review changed files.
3. Check frontend/backend integration.
4. Verify database consistency.
5. Report incomplete work and known limitations.

Never claim that a feature is complete without verification.