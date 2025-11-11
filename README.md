# Aarogya Care Clinic Receptionist

AI-powered bilingual receptionist web app that simulates a professional Hindi calling agent for Aarogya Care Clinic. The agent guides patients through a polite conversation, captures appointment details, and answers quick clinic FAQs.

## 🚀 Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- React 18
- TypeScript
- Modern CSS styling (no UI framework dependency)

## 🧭 Conversation Flow

1. Warm Hindi greeting with `ji` honorifics throughout the chat.
2. Collects patient name, age, primary concern, and preferred appointment slot.
3. Confirms the booking and shares follow-up messaging details.
4. Answers common questions about doctor, services, timings, fees, and address.

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to interact with the receptionist.

### Quality Checks

```bash
npm run lint
npm run build
```

## 📦 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/). Use the production deploy command provided in your workflow or run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9d276a47
```

## 📄 License

Released under the MIT License.
