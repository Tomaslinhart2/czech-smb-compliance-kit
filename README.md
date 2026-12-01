# 🇨🇿 Czech SMB Compliance & Operations Kit

Open-source schemas, validation rules, and structured document templates for Czech small businesses, freelancers (OSVČ), and local hospitality operators.

## Why This Project Exists
Most AI compliance and documentation tools are built around US/UK legal frameworks and fail to reflect Czech regulatory terminology, operational workflows, and local requirements. This project provides a transparent, developer-friendly foundation for generating and validating everyday business documentation without vendor lock-in.

## Core Modules
- **Structured JSON Schemas (`/schemas`)** – Machine-readable definitions for internal operational rules, workplace safety (BOZP/PO) checklists, and basic GDPR disclosures.
- **Template Library (`/templates`)** – Modular Markdown templates for small shops, cafés, and service providers.
- **Validation & Parsing Engine (`/src`)** – Lightweight TypeScript utilities to validate input parameters and render localized Czech outputs.

## Example Schema Structure
```json
{
  "documentType": "operational_guidelines",
  "locale": "cs-CZ",
  "sector": "hospitality_small",
  "sections": [
    "opening_and_closing_checklist",
    "hygiene_and_temperature_logs",
    "emergency_contacts_and_po"
  ]
}
