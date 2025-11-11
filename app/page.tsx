"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Sender = "agent" | "patient";

interface Message {
  id: number;
  sender: Sender;
  text: string;
}

interface PatientDetails {
  name: string;
  age: string;
  issue: string;
  appointmentTime: string;
}

const clinicName = "Aarogya Care Clinic";
const initialPrompt =
  `Namaste ji! Main ${clinicName} se bol rahi hoon. Aap kaise hain ji?`;

const conversationSteps: Array<{
  field: keyof PatientDetails;
  prompt: string;
}> = [
  {
    field: "name",
    prompt: "Bahut accha ji. Aapka naam bataiye ji?"
  },
  {
    field: "age",
    prompt: "Dhanyavaad ji. Aapki umar kya hai ji?"
  },
  {
    field: "issue",
    prompt: "Aap kis samasya ke liye consult karna chahte hain ji?"
  },
  {
    field: "appointmentTime",
    prompt:
      "Appointment ke liye aapko kaunsa din aur time sabse theek lagega ji?"
  }
];

const clinicAnswers: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ["fees", "fee", "charge", "charges", "kimat", "price", "cost"],
    answer:
      "Ji, consultation fees ₹800 hai jis me detailed check-up shamil hai ji."
  },
  {
    keywords: ["doctor", "dr", "specialist"],
    answer:
      "Hamare senior dermatologist Dr. Kavya Mehra ji aapka ilaaj dekhenge ji."
  },
  {
    keywords: ["time", "timing", "timings", "khula", "kab", "hours"],
    answer:
      "Clinic weekdays me subah 9 baje se shaam 7 baje tak, aur Saturday ko 10 se 5 baje tak khula rehta hai ji."
  },
  {
    keywords: ["service", "services", "treatment", "ilaaj", "therapy"],
    answer:
      "Hum hair fall, skin rejuvenation, laser treatments aur pain management jaise specialised services provide karte hain ji."
  },
  {
    keywords: ["address", "location", "kahan", "kahaan", "kahaan", "kidhar"],
    answer:
      "Clinic ka address 24, Green Park Main Road, New Delhi hai ji. Appointment confirm hone ke baad SMS/WhatsApp me bhi bhej diya jayega ji."
  },
  {
    keywords: ["contact", "phone", "number", "call"],
    answer:
      "Aap humse 011-4520-7784 par contact kar sakte hain ji, par appointment ke liye yahi conversation kaafi hai ji."
  }
];

const buildFollowUp = (prompt: string) =>
  `Chaliye ji, ${prompt.replace(/^[A-Z]/, (char) => char.toLowerCase())}`;

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: "agent", text: initialPrompt }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [stage, setStage] = useState<number>(-1);
  const [patientDetails, setPatientDetails] = useState<PatientDetails>({
    name: "",
    age: "",
    issue: "",
    appointmentTime: ""
  });
  const messageIdRef = useRef(2);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isConversationComplete = stage >= conversationSteps.length;

  const appendMessage = (sender: Sender, text: string) => {
    const id = messageIdRef.current;
    messageIdRef.current += 1;
    setMessages((prev) => [...prev, { id, sender, text }]);
  };

  const findClinicAnswer = (text: string) => {
    const normalised = text.toLowerCase();
    for (const entry of clinicAnswers) {
      if (entry.keywords.some((keyword) => normalised.includes(keyword))) {
        return entry.answer;
      }
    }
    if (text.includes("?")) {
      return "Main samajh gayi ji. Clinic ka poora jaankari aapko WhatsApp/SMS par mil jayega ji.";
    }
    return null;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }

    appendMessage("patient", trimmed);
    setInputValue("");

    const potentialAnswer = findClinicAnswer(trimmed);
    if (potentialAnswer) {
      const followUpPrompt =
        stage === -1 || stage >= conversationSteps.length
          ? "kya main aapki appointment details le sakti hoon ji?"
          : conversationSteps[stage].prompt;

      const followUpMessage =
        stage >= conversationSteps.length
          ? `${potentialAnswer}`
          : `${potentialAnswer}\n\n${buildFollowUp(followUpPrompt)}`;

      appendMessage("agent", followUpMessage);
      return;
    }

    if (stage === -1) {
      appendMessage("agent", conversationSteps[0].prompt);
      setStage(0);
      return;
    }

    if (stage >= conversationSteps.length) {
      appendMessage(
        "agent",
        "Appointment confirm ho chuka hai ji. Kisi bhi update ke liye bas bataye ji."
      );
      return;
    }

    const step = conversationSteps[stage];
    const updatedDetails: PatientDetails = {
      ...patientDetails,
      [step.field]: trimmed
    };

    setPatientDetails(updatedDetails);

    const nextStage = stage + 1;

    if (nextStage < conversationSteps.length) {
      appendMessage("agent", conversationSteps[nextStage].prompt);
      setStage(nextStage);
      return;
    }

    setStage(nextStage);

    const finalMessage = `Bahut dhanyavaad ji ${
      updatedDetails.name || "aap"
    }. Aapka appointment ${updatedDetails.appointmentTime} ke liye confirm kar diya gaya hai. Doctor Dr. Kavya Mehra ji honge aur consultation fees ₹800 hai ji.\n\nClinic ka address aur timing WhatsApp/SMS me bhej diya jayega ji. Koi aur sawal ho to zaroor puchhiye ji.`;

    appendMessage("agent", finalMessage);
  };

  return (
    <div className="app-shell">
      <div className="conversation-card">
        <header>
          <h1>{clinicName} Receptionist</h1>
          <p>
            Professional Hindi calling agent jo har patient se vinamr taur par
            appointment confirm karti hai ji.
          </p>
        </header>

        <div className="chat-window">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`bubble ${message.sender === "agent" ? "agent" : "patient"}`}
            >
              {message.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <form className="input-row" onSubmit={handleSubmit}>
          <input
            type="text"
            name="message"
            autoComplete="off"
            placeholder={
              isConversationComplete
                ? "Aap apna agla prashn yahan likh sakte hain ji..."
                : "Yahan likhiye ji..."
            }
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            aria-label="Patient response"
          />
          <button type="submit">Send</button>
        </form>

        {isConversationComplete && (
          <div className="summary-card">
            <strong>Appointment Summary</strong>
            <span>
              Patient: {patientDetails.name || "Details pending"}
              {patientDetails.age ? ` (${patientDetails.age} saal)` : ""}
            </span>
            <span>Concern: {patientDetails.issue || "—"}</span>
            <span>Preferred Slot: {patientDetails.appointmentTime || "—"}</span>
            <span>Doctor: Dr. Kavya Mehra · Fees: ₹800</span>
            <span>
              Address aur timing WhatsApp/SMS me bhej diye gaye hain ji.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
