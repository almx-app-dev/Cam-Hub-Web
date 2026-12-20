// Cam Hub license calculator: the plan rules and the arithmetic, with no page code.
//
// Used by license-calc/calc.js on the manual's "Plans and limits" chapter.
// All numbers live in LICENSE_RULES below (plain data, JSON-compatible: null = unlimited), so a change to the plans
// only touches that object. The rules follow chapter 11 of the manual and the app (CamHubCore LicenseRules):
//
//   Free             2 cameras in all (standalone + on a recorder), at most 1 recorder.
//   Cam plans        standalone cameras 8 / 16 / unlimited; the recorder side keeps the base allowance.
//   NVR plans        recorders 2 / 4 / unlimited, every camera on them usable; the standalone side keeps the base
//                    allowance.
//   The two subscription groups each set their own side and never add up.
//   One-time pack    6 cameras in all (recorder cameras included), at most 2 recorders.
//
// The one-time pack is a permanent upgrade of the Free allowance (the same as in the app):
//   Pack alone       6 cameras in all, standalone first, then the first 2 recorders' cameras.
//   Cam plan + pack  standalone by the Cam plan; recorders: 2, with 6 cameras on them in all.
//   NVR plan + pack  recorders by the NVR plan, every camera on them; standalone: 6.
//   Both plans       the pack changes nothing. A side is never added up.
// When not every recorder fits, the app keeps the recorders in the order they were added (recorders with nothing
// switched on are skipped); the calculator uses the order of its list for that.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CamHubLicenseRules = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const LICENSE_RULES = {
    // Pooled allowance: `cameras` counts standalone cameras and cameras on recorders together.
    free: { cameras: 2, recorders: 1 },
    buyout: { id: "home62", enabled: true, cameras: 6, recorders: 2, level: 1 },
    camPlans: [
      { id: "camHome", cameras: 8 },
      { id: "camPlus", cameras: 16 },
      { id: "camMax", cameras: null }
    ],
    nvrPlans: [
      { id: "nvrStarter", recorders: 2 },
      { id: "nvrPro", recorders: 4 },
      { id: "nvrMax", recorders: null }
    ],
    // Order of the suggestions: fewest products first; then, when preferFewerSubscriptions, fewest subscriptions
    // (the one-time pack before a subscription that does the same); then the lowest tiers (a plan's level is its
    // place in its group, 1 = smallest; the pack's level is buyout.level); then this group order.
    preferFewerSubscriptions: true,
    groupOrder: ["cam", "nvr", "buyout"]
  };

  const cap = (count, limit) => (limit === null ? count : Math.min(count, limit));

  // { standalone: number, recorders: [cameras on recorder 1, ...] } with every value a whole number >= 0.
  function normalizeSetup(setup) {
    const whole = (value) => {
      const n = Math.floor(Number(value));
      return Number.isFinite(n) && n > 0 ? n : 0;
    };
    return {
      standalone: whole(setup && setup.standalone),
      recorders: ((setup && setup.recorders) || []).map(whole)
    };
  }

  function totals(setup) {
    const s = normalizeSetup(setup);
    const recorderCameras = s.recorders.reduce((a, b) => a + b, 0);
    return { standalone: s.standalone, recorders: s.recorders.length, recorderCameras, cameras: s.standalone + recorderCameras };
  }

  // Cameras that can play on each recorder, list order. `limit` recorders (null = all) with something on are kept;
  // `pool` cameras (null = every camera) are shared out among them in order.
  function shareRecorders(recorders, limit, pool) {
    const per = recorders.map(() => 0);
    let kept = 0;
    let left = pool;
    recorders.forEach((cameras, i) => {
      if (cameras === 0 || (limit !== null && kept >= limit)) return;
      kept += 1;
      const take = left === null ? cameras : Math.min(cameras, left);
      per[i] = take;
      if (left !== null) left -= take;
    });
    return per;
  }

  // combo: { cam: camPlan | null, nvr: nvrPlan | null, buyout: boolean }.
  // Returns what the combination lets the customer use with this setup, and whether that is everything.
  function evaluate(combo, setup, rules = LICENSE_RULES) {
    const s = normalizeSetup(setup);
    const t = totals(s);
    const cam = combo.cam || null;
    const nvr = combo.nvr || null;
    const base = combo.buyout && rules.buyout ? rules.buyout : rules.free;

    // Standalone side: the Cam plan, else the base (pack 6, Free 2).
    const standaloneLimit = cam ? cam.cameras : base.cameras;
    const standalone = cap(s.standalone, standaloneLimit);
    let perRecorder;
    let recordersAllowed;
    if (nvr) {
      // NVR plan: its recorders, every camera on them.
      perRecorder = shareRecorders(s.recorders, nvr.recorders, null);
      recordersAllowed = nvr.recorders;
    } else if (!cam) {
      // No subscription: one pool, standalone cameras first, then the recorders' cameras.
      perRecorder = shareRecorders(s.recorders, base.recorders, base.cameras - standalone);
      recordersAllowed = base.recorders;
    } else {
      // Cam plan without an NVR plan: the recorder side keeps the base pool, for recorder cameras only.
      perRecorder = shareRecorders(s.recorders, base.recorders, base.cameras);
      recordersAllowed = base.recorders;
    }
    const recorderCameras = perRecorder.reduce((a, b) => a + b, 0);
    const recorders = cap(s.recorders.length, recordersAllowed);
    const cameras = standalone + recorderCameras;
    return {
      standalone,
      perRecorder,
      recorders,
      recorderCameras,
      cameras,
      recordersAllowed,
      // Limits of this combination, for the page to state (null = unlimited).
      limits: !cam && !nvr
        ? { pooled: true, cameras: base.cameras, recorders: base.recorders }
        : { pooled: false, standalone: standaloneLimit, recorders: recordersAllowed, recorderCameras: nvr ? null : base.cameras },
      // Everything plays, and every recorder can be added (the app refuses a recorder past the allowance).
      coversAll: cameras === t.cameras && t.recorders <= (recordersAllowed === null ? Infinity : recordersAllowed)
    };
  }

  function allCombos(rules = LICENSE_RULES) {
    const combos = [];
    const packs = rules.buyout && rules.buyout.enabled ? [false, true] : [false];
    for (const cam of [null, ...rules.camPlans]) {
      for (const nvr of [null, ...rules.nvrPlans]) {
        for (const buyout of packs) combos.push({ cam, nvr, buyout });
      }
    }
    return combos;
  }

  function levels(combo, rules) {
    return {
      cam: combo.cam ? rules.camPlans.indexOf(combo.cam) + 1 : 0,
      nvr: combo.nvr ? rules.nvrPlans.indexOf(combo.nvr) + 1 : 0,
      buyout: combo.buyout ? rules.buyout.level : 0
    };
  }

  // Product ids of a combination, in group order.
  function productIds(combo, rules = LICENSE_RULES) {
    const ids = { cam: combo.cam && combo.cam.id, nvr: combo.nvr && combo.nvr.id, buyout: combo.buyout ? rules.buyout.id : null };
    return rules.groupOrder.map((group) => ids[group]).filter(Boolean);
  }

  // a is no bigger than b in every group (and differs): b buys more than it needs.
  function smallerOrEqual(a, b, rules) {
    const la = levels(a, rules);
    const lb = levels(b, rules);
    return ["cam", "nvr", "buyout"].every((g) => la[g] <= lb[g]);
  }

  function rankKey(combo, rules) {
    const l = levels(combo, rules);
    const count = productIds(combo, rules).length;
    const levelSum = l.cam + l.nvr + l.buyout;
    const firstGroup = rules.groupOrder.findIndex((g) => l[g] > 0);
    const subscriptions = rules.preferFewerSubscriptions ? (l.cam > 0) + (l.nvr > 0) : 0;
    return [count, subscriptions, levelSum, firstGroup];
  }

  function compareKeys(a, b) {
    for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return a[i] - b[i];
    return 0;
  }

  // The answer the page shows.
  //   free:        what Free allows with this setup
  //   freeCovers:  Free is enough
  //   options:     combinations that cover everything, best first; only those with nothing to spare (no product and
  //                no tier can be dropped), so "Cam Plus" is not offered next to "Cam Home" when Home is enough
  //   best:        when nothing covers everything: the combination that uses the most cameras
  function recommend(setup, rules = LICENSE_RULES) {
    const t = totals(setup);
    const freeCombo = { cam: null, nvr: null, buyout: false };
    const free = evaluate(freeCombo, setup, rules);
    const paid = allCombos(rules).filter((c) => c.cam || c.nvr || c.buyout);
    const covering = paid.filter((c) => evaluate(c, setup, rules).coversAll);
    const minimal = covering.filter((c) => !covering.some((o) => o !== c && smallerOrEqual(o, c, rules)));
    minimal.sort((a, b) => compareKeys(rankKey(a, rules), rankKey(b, rules)));
    const options = free.coversAll ? [] : minimal.map((combo) => ({ combo, products: productIds(combo, rules), result: evaluate(combo, setup, rules) }));

    let best = null;
    if (!free.coversAll && options.length === 0) {
      for (const combo of paid) {
        const result = evaluate(combo, setup, rules);
        const candidate = { combo, products: productIds(combo, rules), result };
        if (!best || result.cameras > best.result.cameras ||
            (result.cameras === best.result.cameras && compareKeys(rankKey(combo, rules), rankKey(best.combo, rules)) < 0)) {
          best = candidate;
        }
      }
    }
    return { totals: t, free, freeCovers: free.coversAll, options, best };
  }

  return { LICENSE_RULES, normalizeSetup, totals, evaluate, allCombos, productIds, recommend };
});
