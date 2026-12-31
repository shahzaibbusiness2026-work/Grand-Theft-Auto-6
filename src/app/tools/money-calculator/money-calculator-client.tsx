"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Calculator, RotateCcw, Copy, Check, Sparkles, HelpCircle, TrendingUp, Calendar, Clock, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { savingsScenario } from "@/lib/calculators";

export function MoneyCalculatorClient() {
  const [currentMoney, setCurrentMoney] = useState<number>(50000);
  const [targetMoney, setTargetMoney] = useState<number>(2850000); // illustrative goal, not a GTA VI price
  const [incomePerMission, setIncomePerMission] = useState<number>(35000);
  const [incomePerHour, setIncomePerHour] = useState<number>(120000);
  const [hoursPerDay, setHoursPerDay] = useState<number>(2.5);
  const [copied, setCopied] = useState(false);

  // Target presets
  const PRESETS = [
    { label: "Goal ($1.25M)", target: 1250000 },
    { label: "Goal ($2.85M)", target: 2850000 },
    { label: "Goal ($3.5M)", target: 3500000 },
    { label: "Goal ($2.2M)", target: 2200000 },
    { label: "Goal ($150K)", target: 150000 },
  ];

  // Mathematical Calculations
  const calculations = useMemo(
    () =>
      savingsScenario(
        currentMoney,
        targetMoney,
        incomePerMission,
        incomePerHour,
        hoursPerDay,
      ),
    [currentMoney, targetMoney, incomePerMission, incomePerHour, hoursPerDay],
  );

  const handleReset = () => {
    setCurrentMoney(0);
    setTargetMoney(1000000);
    setIncomePerMission(25000);
    setIncomePerHour(90000);
    setHoursPerDay(2);
  };

  const handleCopySummary = () => {
    const summary = `Illustrative savings scenario (not verified GTA VI economy data).
Goal: $${targetMoney.toLocaleString()}
Current Cash: $${currentMoney.toLocaleString()}
Gap Remaining: $${calculations.remaining.toLocaleString()} (${calculations.progressPct}% achieved)
Missions Required: ~${calculations.missionsNeeded}
Hours Required: ~${typeof calculations.hoursNeeded === "number" ? calculations.hoursNeeded + "h" : calculations.hoursNeeded}
Estimated Goal Date: ${calculations.completionDateStr} (playing ${hoursPerDay}h/day)`;

    navigator.clipboard.writeText(summary).catch(() => setCopied(false));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-10">
      {/* Top Presets Bar */}
      <div className="card-surface p-4 rounded-xl border border-border flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-muted-foreground mr-2 flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-foreground" />{" "}
          Try a goal:
        </span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setTargetMoney(p.target)}
            className={cn(
              "rounded-xl px-3 py-1.5 text-xs font-semibold transition-all border",
              targetMoney === p.target
                ? "border-accent bg-accent/20 text-foreground font-bold shadow-sm"
                : "border-border bg-muted/60 text-muted-foreground hover:border-border hover:text-foreground",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Main Calculator Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* INPUTS COLUMN (5 cols) */}
        <div className="lg:col-span-5 card-surface p-6 rounded-xl border border-border space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h2 className="text-foreground flex items-center gap-2">Your numbers
            </h2>
            <button
              onClick={handleReset}
              className="min-h-[44px] inline-flex items-center px-3 text-xs text-muted-foreground hover:text-foreground gap-1 transition-colors"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          {/* Current Money */}
          <div>
            <label
              htmlFor="savings-input-1"
              className="block text-xs font-bold text-muted-foreground mb-1.5 flex justify-between"
            >
              <span>Cash you have</span>
              <span className="tabular-nums text-foreground font-bold">
                ${currentMoney.toLocaleString()}
              </span>
            </label>
            <input
              id="savings-input-1"
              type="number"
              min={0}
              step={5000}
              value={currentMoney}
              onChange={(e) =>
                setCurrentMoney(Math.max(0, Number(e.target.value)))
              }
              className="w-full rounded-xl border border-border bg-muted/70 p-3 text-sm tabular-nums text-foreground focus:border-accent focus:outline-none"
            />
          </div>

          {/* Target Money */}
          <div>
            <label
              htmlFor="savings-input-2"
              className="block text-xs font-bold text-muted-foreground mb-1.5 flex justify-between"
            >
              <span>Cash you want</span>
              <span className="tabular-nums text-accent font-bold">
                ${targetMoney.toLocaleString()}
              </span>
            </label>
            <input
              id="savings-input-2"
              type="number"
              min={0}
              step={10000}
              value={targetMoney}
              onChange={(e) =>
                setTargetMoney(Math.max(0, Number(e.target.value)))
              }
              className="w-full rounded-xl border border-border bg-muted/70 p-3 text-sm tabular-nums text-foreground focus:border-accent focus:outline-none"
            />
          </div>

          {/* Income Per Mission */}
          <div>
            <label
              htmlFor="savings-input-3"
              className="block text-xs font-bold text-muted-foreground mb-1.5 flex justify-between"
            >
              <span>What one job pays you</span>
              <span className="tabular-nums text-foreground font-bold">
                ${incomePerMission.toLocaleString()}
              </span>
            </label>
            <input
              id="savings-input-3"
              type="number"
              min={0}
              step={5000}
              value={incomePerMission}
              onChange={(e) =>
                setIncomePerMission(Math.max(0, Number(e.target.value)))
              }
              className="w-full rounded-xl border border-border bg-muted/70 p-3 text-sm tabular-nums text-foreground focus:border-accent focus:outline-none"
            />
          </div>

          {/* Income Per Hour */}
          <div>
            <label
              htmlFor="savings-input-4"
              className="block text-xs font-bold text-muted-foreground mb-1.5 flex justify-between"
            >
              <span>What you earn per hour</span>
              <span className="tabular-nums text-foreground font-bold">
                ${incomePerHour.toLocaleString()} / hr
              </span>
            </label>
            <input
              id="savings-input-4"
              type="number"
              min={0}
              step={10000}
              value={incomePerHour}
              onChange={(e) =>
                setIncomePerHour(Math.max(0, Number(e.target.value)))
              }
              className="w-full rounded-xl border border-border bg-muted/70 p-3 text-sm tabular-nums text-foreground focus:border-accent focus:outline-none"
            />
          </div>

          {/* Hours per day */}
          <div>
            <label
              htmlFor="savings-input-5"
              className="block text-xs font-bold text-muted-foreground mb-1.5 flex justify-between"
            >
              <span>Hours you play each day</span>
              <span className="tabular-nums text-foreground font-bold">
                {hoursPerDay} hrs/day
              </span>
            </label>
            <input
              id="savings-input-5"
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-gold py-3"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1 tabular-nums">
              <span>0</span>
              <span>2.5</span>
              <span>6</span>
              <span>12</span>
            </div>
          </div>
        </div>

        {/* OUTPUTS / STATS (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Progress Card */}
          <div className="card-surface p-6 rounded-xl border border-border bg-gradient-to-br from-card via-card to-primary/5 dark:from-[#0e0717] dark:via-[#070b15] dark:to-[#040810]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-muted-foreground">
                  Still to earn
                </span>
                <div className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-0.5">
                  ${calculations.remaining.toLocaleString()}
                </div>
              </div>
              <div className="text-right">
                <span className="tabular-nums text-2xl font-bold text-accent">
                  {calculations.progressPct}%
                </span>
                <span className="block text-xs font-bold text-muted-foreground">
                  Achieved
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-muted/80 border border-border">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${calculations.progressPct}%` }}
              />
            </div>

            {/* 4 Output Metrics */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-border bg-muted/60 p-3.5 text-center">
                <Briefcase className="h-4 w-4 text-accent mx-auto mb-1" />
                <span className="tabular-nums text-lg font-bold text-foreground">
                  {calculations.missionsNeeded}
                </span>
                <span className="block text-xs font-bold text-muted-foreground">
                  Jobs
                </span>
              </div>

              <div className="rounded-xl border border-border bg-muted/60 p-3.5 text-center">
                <Clock className="h-4 w-4 text-accent mx-auto mb-1" />
                <span className="tabular-nums text-lg font-bold text-foreground">
                  {typeof calculations.hoursNeeded === "number"
                    ? calculations.hoursNeeded + "h"
                    : calculations.hoursNeeded}
                </span>
                <span className="block text-xs font-bold text-muted-foreground">
                  Hours
                </span>
              </div>

              <div className="rounded-xl border border-border bg-muted/60 p-3.5 text-center">
                <Calendar className="h-4 w-4 text-foreground mx-auto mb-1" />
                <span className="tabular-nums text-lg font-bold text-foreground">
                  {calculations.daysNeeded}
                </span>
                <span className="block text-xs font-bold text-muted-foreground">
                  Days
                </span>
              </div>

              <div className="rounded-xl border border-border bg-muted/60 p-3.5 text-center">
                <TrendingUp className="h-4 w-4 text-foreground mx-auto mb-1" />
                <span className="tabular-nums text-xs font-bold text-foreground block truncate">
                  {calculations.completionDateStr}
                </span>
                <span className="block text-xs font-bold text-muted-foreground">
                  Done by
                </span>
              </div>
            </div>

            {/* Copy & Share actions */}
            <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <Button
                onClick={handleCopySummary}
                className="bg-muted/50 hover:bg-muted/60 text-foreground text-xs font-bold"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 mr-1 text-foreground" />
                ) : (
                  <Copy className="h-3.5 w-3.5 mr-1" />
                )}
                <span>
                  {copied ? "Calculations Copied!" : "Copy result"}
                </span>
              </Button>

              <Link
                href="/guides/make-money-fast"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-foreground transition-colors"
              >
                <span>Ways to make money</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* FORMULA EXPLANATION & FAQ */}
      <div className="grid gap-6 md:grid-cols-2 pt-6 border-t border-border">
        <div className="card-surface p-6 rounded-xl border border-border space-y-3">
          <h3 className="text-foreground flex items-center gap-2">
            How it is worked out
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            What is left to earn is your goal minus the cash you have. Hours are that amount divided by what you earn per hour, and days are those hours divided by how long you play each day.
          </p>
        </div>

        <div className="card-surface p-6 rounded-xl border border-border space-y-3">
          <h3 className="text-foreground flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-accent" /> Money Calculator FAQ
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong>Are these payout values guaranteed?</strong> No. Every
            preset is an illustrative savings target. Income, prices and playing
            time are your assumptions, not verified GTA VI payouts or purchase
            prices. A zero earning rate cannot reach a higher goal.
          </p>
        </div>
      </div>
    </div>
  );
}
