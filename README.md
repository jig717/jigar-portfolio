# Jigar Mandal — Portfolio

Source code of my developer portfolio: projects, experience, skills and a contact form.

## Stack

- TanStack Start, React, TypeScript
- Tailwind CSS
- PostgreSQL for contact form messages

## Run locally

```sh
bun install
cp .env.example .env   # fill in your own backend values
bun run dev
```

## Tests

```sh
bun run test
```

## Notes

- All content lives in `src/data/*.ts`; components only render it.
- This public copy ships placeholder contact details and no resume file. Set your own in `src/data/portfolio.ts` and add `public/resume.pdf`.
