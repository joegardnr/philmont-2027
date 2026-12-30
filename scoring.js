(function () {
  window.PhilmontApp = window.PhilmontApp || {};

  const SCALE_MULT = {
    must: 1.35,
    like: 0.85,
    neutral: 0.0,
    avoid: -0.95
  };

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function joinList(items) {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    if (items.length === 2) return items[0] + " and " + items[1];
    return items.slice(0, -1).join(", ") + ", and " + items[items.length - 1];
  }

  window.PhilmontApp.scoreTreks = function scoreTreks(answers) {
    const treks = window.PhilmontApp.TREKS || [];
    const questions = window.PhilmontApp.QUESTIONS || [];
    const safeAnswers = answers || {};

    const buckets = {};
    const stats = {};

    treks.forEach((t) => {
      stats[t.id] = {
        trek: t,
        rawScore: 0,
        maxPositivePossible: 0,
        mustHaveHits: 0,
        dealbreakerCount: 0,
        matchedReasons: [],
        tradeoffReasons: [],
        catEarned: { activities: 0, terrainAndPeaks: 0, paceAndComfort: 0 },
        catMax: { activities: 0, terrainAndPeaks: 0, paceAndComfort: 0 }
      };
      buckets[t.id] = stats[t.id];
    });

    let globalMaxPossible = 0;
    const globalCatMax = { activities: 0, terrainAndPeaks: 0, paceAndComfort: 0 };

    questions.forEach((q) => {
      const ans = safeAnswers[q.id];
      const bucket = q.scoringBucket || "activities";

      if (q.type === "scale") {
        if (!ans || !(ans in SCALE_MULT)) return;
        const mult = SCALE_MULT[ans];
        if (mult === 0) return;

        if (mult > 0) {
          const pts = q.weight * mult;
          globalMaxPossible += pts;
          globalCatMax[bucket] += pts;
        }

        treks.forEach((t) => {
          const st = stats[t.id];
          const aff = q.affinities[t.id] || { score: 0, note: "" };
          const score = aff.score;

          if (mult > 0) {
            const earned = q.weight * mult * score;
            st.rawScore += earned;
            st.catEarned[bucket] += earned;

            if (ans === "must" && score >= 0.7) {
              st.mustHaveHits += 1;
              st.matchedReasons.push({
                label: q.shortLabel,
                detail: aff.note,
                strength: "must",
                sortWeight: earned + 5
              });
            } else if (score >= 0.7) {
              st.matchedReasons.push({
                label: q.shortLabel,
                detail: aff.note,
                strength: "strong",
                sortWeight: earned
              });
            } else if (score >= 0.3) {
              st.matchedReasons.push({
                label: q.shortLabel,
                detail: aff.note,
                strength: "good",
                sortWeight: earned
              });
            } else if (ans === "must") {
              st.tradeoffReasons.push({
                label: "Missing Must-Have: " + q.shortLabel,
                detail: aff.note || "Not featured on this trek.",
                severity: "missed_must",
                sortWeight: 10
              });
            } else if (ans === "like" && score === 0) {
              st.tradeoffReasons.push({
                label: "No " + q.shortLabel,
                detail: aff.note || "Not offered on this itinerary.",
                severity: "tradeoff",
                sortWeight: 3
              });
            }
          } else {
            // ans === "avoid"
            if (score >= 0.6) {
              const penalty = q.weight * mult * score;
              st.rawScore += penalty;
              st.catEarned[bucket] += penalty;
              st.dealbreakerCount += 1;
              st.tradeoffReasons.push({
                label: "Includes Avoided Feature: " + q.shortLabel,
                detail: aff.note,
                severity: "dealbreaker",
                sortWeight: Math.abs(penalty) + 8
              });
            } else if (score <= 0.1) {
              const tinyBonus = 0.25;
              st.rawScore += tinyBonus;
              st.matchedReasons.push({
                label: "Skips " + q.shortLabel,
                detail: "Matches your preference to skip this activity.",
                strength: "good",
                sortWeight: 0.4
              });
            }
          }
        });
      } else if (q.type === "single") {
        if (!ans) return;
        const opt = q.options.find((o) => o.id === ans);
        if (!opt) return;
        const effectiveWeight = typeof opt.weight === "number" ? opt.weight : q.weight;
        if (!effectiveWeight || effectiveWeight === 0) return;

        globalMaxPossible += effectiveWeight;
        globalCatMax[bucket] += effectiveWeight;

        treks.forEach((t) => {
          const st = stats[t.id];
          const aff = (opt.affinities && opt.affinities[t.id]) || { score: 0, note: "" };
          const earned = effectiveWeight * aff.score;
          st.rawScore += earned;
          st.catEarned[bucket] += earned;

          if (aff.score >= 0.85) {
            st.mustHaveHits += q.id === "peaks" ? 1 : 0;
            st.matchedReasons.push({
              label: q.shortLabel + ": " + opt.label.split("—")[0].trim(),
              detail: aff.note,
              strength: q.id === "peaks" ? "must" : "strong",
              sortWeight: earned + (q.id === "peaks" ? 3 : 1)
            });
          } else if (aff.score >= 0.45) {
            st.matchedReasons.push({
              label: q.shortLabel,
              detail: aff.note,
              strength: "good",
              sortWeight: earned
            });
          } else if (aff.score <= 0.2 && aff.note) {
            st.tradeoffReasons.push({
              label: q.shortLabel + " Mismatch",
              detail: aff.note,
              severity: q.id === "peaks" && aff.score === 0 ? "missed_must" : "tradeoff",
              sortWeight: (1 - aff.score) * effectiveWeight
            });
          }
        });
      } else if (q.type === "multi") {
        const selected = Array.isArray(ans) ? ans : [];
        if (selected.length === 0 || (selected.length === 1 && selected[0] === "none")) return;

        selected.forEach((optId) => {
          if (optId === "none") return;
          const opt = q.options.find((o) => o.id === optId);
          if (!opt || !opt.weight) return;

          if (!opt.penalty) {
            globalMaxPossible += opt.weight;
            globalCatMax[bucket] += opt.weight;
          }

          treks.forEach((t) => {
            const st = stats[t.id];
            const aff = opt.affinities && opt.affinities[t.id];

            if (opt.penalty) {
              if (!aff) return;
              const delta = opt.weight * aff.score;
              st.rawScore += delta;
              st.catEarned[bucket] += delta;
              if (aff.score < 0) {
                st.dealbreakerCount += 1;
                st.tradeoffReasons.push({
                  label: opt.id === "avoid_burro" ? "Dealbreaker: Mandatory Burro" : "Watch Out: " + opt.label,
                  detail: aff.note,
                  severity: "dealbreaker",
                  sortWeight: Math.abs(delta) + 12
                });
              } else if (aff.score > 0.15) {
                st.matchedReasons.push({
                  label: opt.label,
                  detail: aff.note,
                  strength: "good",
                  sortWeight: delta
                });
              }
            } else {
              const score = aff ? aff.score : 0;
              const earned = opt.weight * score;
              st.rawScore += earned;
              st.catEarned[bucket] += earned;

              if (score >= 0.7) {
                st.mustHaveHits += 1;
                st.matchedReasons.push({
                  label: opt.label,
                  detail: aff.note,
                  strength: "must",
                  sortWeight: earned + 3
                });
              } else if (score >= 0.45) {
                st.matchedReasons.push({
                  label: opt.label,
                  detail: aff.note,
                  strength: "good",
                  sortWeight: earned
                });
              } else {
                st.tradeoffReasons.push({
                  label: "Missing Pick: " + opt.label,
                  detail: "Not offered on Trek " + t.id + ".",
                  severity: "tradeoff",
                  sortWeight: opt.weight * 0.9
                });
              }
            }
          });
        });
      }
    });

    // Add a concise non-scoring guidebook watch-out if not already surfaced
    treks.forEach((t) => {
      const st = stats[t.id];
      const existingText = st.tradeoffReasons.map((r) => r.detail.toLowerCase()).join(" ");
      if (t.flags.burnScar && !existingText.includes("burn")) {
        st.tradeoffReasons.push({
          label: "Guidebook Note: Burn Recovery Zone",
          detail: "Crosses the 2018 Ute Park Fire area — expect extra sun exposure and early morning starts.",
          severity: "tradeoff",
          sortWeight: 0.5
        });
      }
      if (t.flags.burroMandatory && !existingText.includes("burro")) {
        st.tradeoffReasons.push({
          label: "Guidebook Note: Mandatory Burro",
          detail: "Your crew MUST take a burro on Days 4–6 (check for allergies/crew willingness).",
          severity: "tradeoff",
          sortWeight: 0.8
        });
      }
      if (t.id === "9-8" && !existingText.includes("passthrough")) {
        st.tradeoffReasons.push({
          label: "Guidebook Note: Quick Passthroughs",
          detail: "Several staffed camps (Indian Writings, Head of Dean, French Henry, Baldy Town) are passthroughs with limited time.",
          severity: "tradeoff",
          sortWeight: 0.6
        });
      }
      if (t.flags.horseRide && !existingText.includes("height/weight")) {
        st.tradeoffReasons.push({
          label: "Guidebook Note: Horse Ride Limits",
          detail: "Horseback rides require Day 1 Logistics reservation and have strict height/weight limits.",
          severity: "tradeoff",
          sortWeight: 0.4
        });
      }
    });

    const results = treks.map((t) => {
      const st = stats[t.id];
      st.matchedReasons.sort((a, b) => b.sortWeight - a.sortWeight);
      st.tradeoffReasons.sort((a, b) => b.sortWeight - a.sortWeight);

      const matchPct =
        globalMaxPossible <= 0
          ? 50
          : clamp(Math.round((st.rawScore / globalMaxPossible) * 100), 5, 99);

      const categoryScores = {
        activities:
          globalCatMax.activities <= 0
            ? 50
            : clamp(Math.round((st.catEarned.activities / globalCatMax.activities) * 100), 0, 100),
        terrainAndPeaks:
          globalCatMax.terrainAndPeaks <= 0
            ? 50
            : clamp(Math.round((st.catEarned.terrainAndPeaks / globalCatMax.terrainAndPeaks) * 100), 0, 100),
        paceAndComfort:
          globalCatMax.paceAndComfort <= 0
            ? 50
            : clamp(Math.round((st.catEarned.paceAndComfort / globalCatMax.paceAndComfort) * 100), 0, 100)
      };

      return {
        trek: t,
        rawScore: Number(st.rawScore.toFixed(3)),
        matchPct,
        mustHaveHits: st.mustHaveHits,
        dealbreakerCount: st.dealbreakerCount,
        categoryScores,
        matchedReasons: st.matchedReasons.slice(0, 6),
        tradeoffReasons: st.tradeoffReasons.slice(0, 4)
      };
    });

    // Deterministic tie-breaking
    results.sort((a, b) => {
      if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
      if (b.mustHaveHits !== a.mustHaveHits) return b.mustHaveHits - a.mustHaveHits;
      if (a.dealbreakerCount !== b.dealbreakerCount) return a.dealbreakerCount - b.dealbreakerCount;
      if (b.trek.campsSummary.staffed !== a.trek.campsSummary.staffed) {
        return b.trek.campsSummary.staffed - a.trek.campsSummary.staffed;
      }
      if (a.trek.miles !== b.trek.miles) return a.trek.miles - b.trek.miles;
      return a.trek.id.localeCompare(b.trek.id);
    });

    const topScore = results[0] ? results[0].matchPct : 50;
    const isAllNeutral = globalMaxPossible <= 0;

    function humanizeReason(label) {
      return String(label || "")
        .replace(/^Missing Must-Have:\s*/i, "")
        .replace(/^[^:]+:\s*/, "")
        .replace(/\s+Mismatch$/i, "")
        .replace(/^Backcountry Showers Are a Huge Plus$/i, "Backcountry Showers")
        .replace(/^Love a Layover Day.*$/i, "a Layover Day")
        .replace(/^Avoid Exposed Wildfire Burn Recovery Zones$/i, "no burn recovery zones")
        .replace(/^Prefer Lower Camp Elevations.*$/i, "milder camp elevations");
    }

    results.forEach((r, idx) => {
      r.rank = idx + 1;
      const topMatches = r.matchedReasons
        .filter((m) => m.strength !== "good" || r.matchedReasons.length <= 2)
        .slice(0, 3)
        .map((m) => humanizeReason(m.label));
      const dealbreakers = r.tradeoffReasons.filter((x) => x.severity === "dealbreaker");
      const missedMusts = r.tradeoffReasons.filter((x) => x.severity === "missed_must");

      if (isAllNeutral) {
        r.narrative =
          "You kept every question neutral, so Treks 9-1 through 9-8 are ordered as a starting baseline using staffed camp count and shorter mileage. Go back and pick a few Must Haves to personalize this ranking!";
        return;
      }

      if (dealbreakers.length > 0) {
        const dbLabel = dealbreakers[0].label.replace(/^(Dealbreaker|Includes Avoided Feature):\s*/i, "");
        r.narrative =
          "Ranked #" + r.rank + " mainly because it includes something you wanted to avoid (" + dbLabel + ")." +
          (topMatches.length > 0
            ? " Even though it still offers " + joinList(topMatches.slice(0, 2)) + ", that conflict dropped it below the treks ahead of it."
            : " Other treks fit your preferences without that conflict.");
        return;
      }

      if (r.rank === 1) {
        r.narrative =
          "Your #1 overall match! Trek " + r.trek.id + " hits the best combination of your top picks" +
          (topMatches.length > 0 ? " — especially " + joinList(topMatches) : "") +
          " — with a " + r.trek.difficultyLabel + " " + r.trek.miles + "-mile route through the " + r.trek.region + ".";
      } else if (r.rank <= 4) {
        let gapNote = "";
        if (missedMusts.length > 0) {
          gapNote = " It trails higher-ranked treks mainly because it lacks " + humanizeReason(missedMusts[0].label) + ".";
        } else if (topScore - r.matchPct >= 8) {
          gapNote = " It sits slightly behind #" + (r.rank - 1) + " because higher picks hit a couple more of your high-weight choices.";
        } else {
          gapNote = " It's very close to the top of your list and a strong Top 4 contender for your crew's selections!";
        }
        r.narrative =
          "A strong Top 4 choice!" +
          (topMatches.length > 0
            ? " Trek " + r.trek.id + " stands out for " + joinList(topMatches) + "."
            : " Trek " + r.trek.id + " gives you a solid " + r.trek.difficultyLabel + " " + r.trek.miles + "-mile adventure.") +
          gapNote;
      } else {
        const missedLabels = missedMusts.slice(0, 2).map((m) =>
          m.label === "Mountain Summit Goal Mismatch"
            ? "your preferred summit goal"
            : humanizeReason(m.label)
        );
        const whyLower =
          missedLabels.length > 0
            ? "it skips " + joinList(missedLabels)
            : "it hits fewer of your top-weighted activities and summit goals than your Top 4";
        r.narrative =
          "Ranked #" + r.rank + " because " + whyLower + "." +
          (topMatches.length > 0
            ? " It still brings nice perks like " + joinList(topMatches.slice(0, 2)) + ", so keep it in mind as a backup."
            : " Consider your Top 4 first before picking Trek " + r.trek.id + ".");
      }
    });

    return {
      results,
      summaryStats: {
        isAllNeutral,
        globalMaxPossible: Number(globalMaxPossible.toFixed(2)),
        answeredCount: questions.filter((q) => {
          const v = safeAnswers[q.id];
          if (Array.isArray(v)) return v.length > 0;
          return Boolean(v);
        }).length,
        totalQuestions: questions.length
      }
    };
  };
})();
