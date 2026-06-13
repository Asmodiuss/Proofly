"use client";

import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Coins, ShieldCheck } from "lucide-react";
import { useState } from "react";

const steps = [
  { label: "Goal", icon: CheckCircle2 },
  { label: "Deadline", icon: CalendarDays },
  { label: "Proof", icon: ShieldCheck },
  { label: "Stake", icon: Coins },
];

export function ContractCreationFlow() {
  const [step, setStep] = useState(0);

  return (
    <section className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#dfe7e2]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase text-[#3b82f6]">Create</p>
          <h2 className="text-lg font-black">New market</h2>
        </div>
        <span className="rounded-full bg-[#eef5f1] px-2 py-1 text-xs font-black text-[#19a974]">
          Draft
        </span>
      </div>

      <div className="mb-4 grid grid-cols-4 gap-2">
        {steps.map((item, index) => (
          <button
            key={item.label}
            onClick={() => setStep(index)}
            className={`grid h-14 place-items-center rounded-lg text-xs font-black transition active:scale-95 ${
              step === index
                ? "bg-[#14211f] text-white"
                : "bg-[#f7f9f7] text-[#63706c] hover:text-[#14211f]"
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
        className="space-y-3"
      >
        {step === 0 && (
          <>
            <label className="block text-sm font-black">Outcome question</label>
            <textarea
              className="min-h-24 w-full resize-none rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] p-3 text-sm font-medium"
              defaultValue="Will I complete 5 workouts before Sunday night?"
            />
          </>
        )}

        {step === 1 && (
          <>
            <label className="block text-sm font-black">Deadline</label>
            <input
              className="h-11 w-full rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] px-3 text-sm font-medium"
              type="datetime-local"
            />
          </>
        )}

        {step === 2 && (
          <>
            <label className="block text-sm font-black">Resolution method</label>
            <select className="h-11 w-full rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] px-3 text-sm font-medium">
              <option>Strava activity check</option>
              <option>GitHub merged pull request</option>
              <option>Photo proof</option>
              <option>Peer consensus</option>
            </select>
          </>
        )}

        {step === 3 && (
          <>
            <label className="block text-sm font-black">Creator stake</label>
            <input
              className="h-11 w-full rounded-lg border border-[#dfe7e2] bg-[#f7f9f7] px-3 text-sm font-medium"
              type="number"
              defaultValue={500}
            />
          </>
        )}
      </motion.div>

      <button
        onClick={() => setStep((value) => Math.min(value + 1, steps.length - 1))}
        className="mt-4 h-11 w-full rounded-lg bg-[#19a974] text-sm font-black text-white transition hover:bg-[#148f63] active:scale-[0.98]"
      >
        {step === steps.length - 1 ? "Publish market" : "Continue"}
      </button>
    </section>
  );
}
