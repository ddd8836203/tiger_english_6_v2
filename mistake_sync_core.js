/**
 * MistakeSyncCore v1.0.0
 * 全體系 14 站共用「錯題雲端同步與防污染」零依賴核心
 * 演算法：逐題版本化墓碑 CRDT（Per-Item Versioned Tombstone CRDT）
 * Zero-Build Vanilla JS UMD/IIFE — 支援瀏覽器 (window.MistakeSyncCore) 與 Node.js (module.exports)
 * 嚴禁任何外部依賴、CDN 或 backdrop-filter。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MistakeSyncCore = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '1.0.0';

  function isPlainObject(val) {
    return !!val && typeof val === 'object' && !Array.isArray(val);
  }

  function clonePlainObject(val) {
    if (!isPlainObject(val)) return {};
    const out = {};
    for (const k of Object.keys(val)) {
      out[k] = val[k];
    }
    return out;
  }

  function hasAnyKeys(obj) {
    return isPlainObject(obj) && Object.keys(obj).length > 0;
  }

  /**
   * 將 ISO 時間字串、秒或毫秒數值安全正規化為毫秒整數（非法值回傳 0）
   */
  function normalizeTimestamp(val) {
    if (val === null || val === undefined || val === '') return 0;
    if (typeof val === 'number') {
      if (!Number.isFinite(val) || val <= 0) return 0;
      // 僅將 10 位數真實秒級 Unix 時間戳（>= 1e9 且 < 1e11）轉為毫秒，避免測試小整數被放大
      return (val >= 1e9 && val < 1e11) ? Math.round(val * 1000) : Math.round(val);
    }
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (!trimmed) return 0;
      if (/^\d+(\.\d+)?$/.test(trimmed)) {
        return normalizeTimestamp(Number(trimmed));
      }
      const parsed = Date.parse(trimmed);
      return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
    }
    if (val instanceof Date) {
      const ms = val.getTime();
      return Number.isFinite(ms) && ms > 0 ? Math.round(ms) : 0;
    }
    return 0;
  }

  function normalizeStateEntry(raw) {
    if (!isPlainObject(raw)) return null;
    const v = Math.max(0, Math.floor(Number(raw.v) || 0));
    const inFlag = Number(raw.in) === 1 || raw.in === true ? 1 : 0;
    const ts = normalizeTimestamp(raw.ts);
    return { v, in: inFlag, ts };
  }

  function cloneStateMap(stateMap) {
    const out = {};
    if (!isPlainObject(stateMap)) return out;
    for (const id of Object.keys(stateMap)) {
      if (!id) continue;
      const entry = normalizeStateEntry(stateMap[id]);
      if (entry) out[id] = entry;
    }
    return out;
  }

  function normalizeIdList(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const item of list) {
      const id = typeof item === 'string'
        ? item.trim()
        : (isPlainObject(item) && (item.id || item.qId || item.qid)
          ? String(item.id || item.qId || item.qid).trim()
          : '');
      if (id && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  }

  /**
   * 單調遞增合併數值計數表（Math.max）
   */
  function mergeCountsMax(localMap, remoteMap) {
    const out = {};
    const srcA = isPlainObject(localMap) ? localMap : {};
    const srcB = isPlainObject(remoteMap) ? remoteMap : {};
    const keys = new Set([...Object.keys(srcA), ...Object.keys(srcB)]);
    for (const k of keys) {
      const va = Number(srcA[k]) || 0;
      const vb = Number(srcB[k]) || 0;
      const maxVal = Math.max(va, vb);
      if (maxVal > 0 || (k in srcA) || (k in srcB)) {
        out[k] = maxVal;
      }
    }
    return out;
  }

  /**
   * 判斷學習快照是否實質為空（守衛 1：禁止空本機覆蓋非空雲端）
   */
  function isSnapshotEmpty(snap, opts) {
    if (!isPlainObject(snap)) return true;
    const o = isPlainObject(opts) ? opts : {};

    const arrayKeys = o.arrayKeys || [
      'errorBook',
      'wrong',
      'full_history',
      'fullHistory',
      'log',
      'masteredIds',
      'masteredVocab',
      'uncertainIds',
      'clearedMistakes',
      'exams'
    ];
    for (const k of arrayKeys) {
      if (Array.isArray(snap[k]) && snap[k].length > 0) return false;
    }

    const mapKeys = o.mapKeys || [
      'errorCounts',
      'correctCounts',
      'successCounts',
      'slowCounts',
      'bad',
      'ok',
      'half',
      'streak',
      'streakState',
      'unitProgress',
      'mistakeState',
      'wrongState',
      'netErrors',
      'questionStats',
      'progress',
      'courseProgress'
    ];
    for (const k of mapKeys) {
      if (hasAnyKeys(snap[k])) return false;
    }

    if (typeof o.errorBookKey === 'string' && Array.isArray(snap[o.errorBookKey]) && snap[o.errorBookKey].length > 0) {
      return false;
    }
    if (typeof o.stateKey === 'string' && hasAnyKeys(snap[o.stateKey])) {
      return false;
    }
    return true;
  }

  /**
   * 加入錯題：v 遞增、in = 1（永不依賴陣列有無作為真相來源）
   */
  function addMistake(stateMap, id, nowTs) {
    const out = cloneStateMap(stateMap);
    const key = String(id || '').trim();
    if (!key) return out;
    const ts = normalizeTimestamp(nowTs) || Date.now();
    const cur = out[key] || { v: 0, in: 0, ts: 0 };
    out[key] = {
      v: (Number(cur.v) || 0) + 1,
      in: 1,
      ts: Math.max(ts, Number(cur.ts) || 0)
    };
    return out;
  }

  /**
   * 消除錯題：v 遞增、in = 0（保留墓碑鍵，永不 delete key）
   */
  function removeMistake(stateMap, id, nowTs) {
    const out = cloneStateMap(stateMap);
    const key = String(id || '').trim();
    if (!key) return out;
    const ts = normalizeTimestamp(nowTs) || Date.now();
    const cur = out[key] || { v: 0, in: 0, ts: 0 };
    out[key] = {
      v: (Number(cur.v) || 0) + 1,
      in: 0,
      ts: Math.max(ts, Number(cur.ts) || 0)
    };
    return out;
  }

  /**
   * 由 mistakeState 推導當前在籍錯題 ID 陣列（確定性順序，向下相容 errorBook / wrong）
   */
  function deriveErrorBook(stateMap) {
    if (!isPlainObject(stateMap)) return [];
    const out = [];
    for (const id of Object.keys(stateMap)) {
      if (!id) continue;
      const entry = normalizeStateEntry(stateMap[id]);
      if (entry && entry.in === 1) {
        out.push(id);
      }
    }
    out.sort();
    return out;
  }

  /**
   * 逐題合併兩個 mistakeState：
   * 1. v 較大者勝
   * 2. 同 v 比較 ts（較大者勝）
   * 3. 同 v 同 ts：in = 0 優先（防殭屍，保證交換律與結合律）
   */
  function mergeMistakeState(localMap, remoteMap) {
    const loc = cloneStateMap(localMap);
    const rem = cloneStateMap(remoteMap);
    const out = {};
    const keys = new Set([...Object.keys(loc), ...Object.keys(rem)]);
    for (const id of keys) {
      const a = loc[id];
      const b = rem[id];
      if (!a) {
        out[id] = { v: b.v, in: b.in, ts: b.ts };
        continue;
      }
      if (!b) {
        out[id] = { v: a.v, in: a.in, ts: a.ts };
        continue;
      }
      if (b.v > a.v) {
        out[id] = { v: b.v, in: b.in, ts: b.ts };
      } else if (a.v > b.v) {
        out[id] = { v: a.v, in: a.in, ts: a.ts };
      } else if (b.ts > a.ts) {
        out[id] = { v: b.v, in: b.in, ts: b.ts };
      } else if (a.ts > b.ts) {
        out[id] = { v: a.v, in: a.in, ts: a.ts };
      } else {
        out[id] = { v: a.v, in: (a.in === 0 || b.in === 0) ? 0 : 1, ts: a.ts };
      }
    }
    return out;
  }

  /**
   * Legacy 無痛升級：處理雙端升級、單端 Legacy、雙端 Legacy 四種情境
   * 嚴禁從歷史 errorCounts 反推錯題本！
   */
  function bootstrapMistakeState(localSnap, remoteSnap, opts) {
    const o = isPlainObject(opts) ? opts : {};
    const ebKey = o.errorBookKey || 'errorBook';
    const stKey = o.stateKey || 'mistakeState';

    const loc = isPlainObject(localSnap) ? localSnap : {};
    const rem = isPlainObject(remoteSnap) ? remoteSnap : null;

    const localTs = normalizeTimestamp(o.localUpdatedAt !== undefined ? o.localUpdatedAt : loc.updatedAt);
    const remoteTs = rem
      ? normalizeTimestamp(o.remoteUpdatedAt !== undefined ? o.remoteUpdatedAt : rem.updatedAt)
      : 0;

    const locStateRaw = loc[stKey];
    const remStateRaw = rem ? rem[stKey] : null;
    const hasLocalState = hasAnyKeys(locStateRaw);
    const hasRemoteState = hasAnyKeys(remStateRaw);

    const localEB = normalizeIdList(loc[ebKey]);
    const remoteEB = rem ? normalizeIdList(rem[ebKey]) : [];

    // 情境 1：無遠端資料（首次初始化或純本機）
    if (!rem) {
      if (hasLocalState) return cloneStateMap(locStateRaw);
      const seeded = {};
      const seedTs = localTs || 1;
      for (const id of localEB) {
        seeded[id] = { v: 1, in: 1, ts: seedTs };
      }
      return seeded;
    }

    // 情境 2：雙端皆已升級為 mistakeState
    if (hasLocalState && hasRemoteState) {
      return mergeMistakeState(locStateRaw, remStateRaw);
    }

    // 情境 3：遠端已升級、本機仍是 Legacy
    if (!hasLocalState && hasRemoteState) {
      const remState = cloneStateMap(remStateRaw);
      // 防舊電腦快取倒灌：僅在本機明確比雲端新時，補併遠端尚不存在的本機項目
      if (localTs > remoteTs && localEB.length > 0) {
        const extra = {};
        for (const id of localEB) {
          if (!remState[id]) {
            extra[id] = { v: 1, in: 1, ts: localTs };
          }
        }
        return mergeMistakeState(extra, remState);
      }
      return remState;
    }

    // 情境 4：本機已升級、遠端仍是 Legacy
    if (hasLocalState && !hasRemoteState) {
      const locState = cloneStateMap(locStateRaw);
      if (remoteTs > localTs) {
        // 遠端較新：以遠端 errorBook（undefined 視為 []）為基準更新
        const remSet = new Set(remoteEB);
        const out = cloneStateMap(locState);
        for (const id of remoteEB) {
          const cur = out[id] || { v: 0, in: 0, ts: 0 };
          out[id] = {
            v: cur.in === 1 ? Math.max(cur.v, 1) : cur.v + 1,
            in: 1,
            ts: Math.max(remoteTs, cur.ts)
          };
        }
        for (const id of Object.keys(out)) {
          if (out[id].in === 1 && !remSet.has(id)) {
            out[id] = {
              v: out[id].v + 1,
              in: 0,
              ts: Math.max(remoteTs, out[id].ts)
            };
          }
        }
        return out;
      }
      // 本機較新或同時間：保留本機 mistakeState，僅補入遠端有但本機尚未見過的項目
      const out = cloneStateMap(locState);
      const seedTs = remoteTs || 1;
      for (const id of remoteEB) {
        if (!out[id]) {
          out[id] = { v: 1, in: 1, ts: seedTs };
        }
      }
      return out;
    }

    // 情境 5：雙端皆為 Legacy（無 mistakeState）
    const out = {};
    const trustRemote = remoteTs >= localTs || localTs === 0;
    if (trustRemote) {
      // Day-1 舊電腦清洗：以雲端 errorBook（undefined 視為 []）為準，本機多出項目寫墓碑
      const seedTs = remoteTs || 1;
      const remSet = new Set(remoteEB);
      for (const id of remoteEB) {
        out[id] = { v: 1, in: 1, ts: seedTs };
      }
      for (const id of localEB) {
        if (!remSet.has(id)) {
          out[id] = { v: 1, in: 0, ts: seedTs };
        }
      }
      return out;
    }

    // 本機離線超前（localTs > remoteTs > 0）
    const seedTs = localTs || 1;
    const locSet = new Set(localEB);
    for (const id of localEB) {
      out[id] = { v: 1, in: 1, ts: seedTs };
    }
    for (const id of remoteEB) {
      if (!locSet.has(id)) {
        out[id] = { v: 1, in: 0, ts: seedTs };
      }
    }
    return out;
  }

  function statesEqual(a, b) {
    const keysA = Object.keys(a || {});
    const keysB = Object.keys(b || {});
    if (keysA.length !== keysB.length) return false;
    for (const k of keysA) {
      const ea = a[k];
      const eb = b[k];
      if (!eb || ea.v !== eb.v || ea.in !== eb.in || ea.ts !== eb.ts) return false;
    }
    return true;
  }

  function mapsEqual(a, b) {
    const oa = isPlainObject(a) ? a : {};
    const ob = isPlainObject(b) ? b : {};
    const ka = Object.keys(oa);
    const kb = Object.keys(ob);
    if (ka.length !== kb.length) return false;
    for (const k of ka) {
      if (!(k in ob) || Number(oa[k]) !== Number(ob[k])) return false;
    }
    return true;
  }

  function arraysEqual(a, b) {
    const aa = Array.isArray(a) ? a : [];
    const bb = Array.isArray(b) ? b : [];
    if (aa.length !== bb.length) return false;
    for (let i = 0; i < aa.length; i++) {
      if (aa[i] !== bb[i]) return false;
    }
    return true;
  }

  /**
   * 一站式合併函式：
   * 整合 resetAt 仲裁、空本機保護、bootstrapMistakeState、deriveErrorBook、mergeCountsMax 與 updatedAt 保真
   */
  function syncMistakePayload(localSnap, remoteSnap, opts) {
    const o = isPlainObject(opts) ? opts : {};
    const ebKey = o.errorBookKey || 'errorBook';
    const stKey = o.stateKey || 'mistakeState';
    const countKeys = Array.isArray(o.countKeys)
      ? o.countKeys
      : ['errorCounts', 'correctCounts', 'successCounts', 'slowCounts'];

    const loc = isPlainObject(localSnap) ? localSnap : {};
    const rem = isPlainObject(remoteSnap) ? remoteSnap : null;

    const localTs = normalizeTimestamp(o.localUpdatedAt !== undefined ? o.localUpdatedAt : loc.updatedAt);
    const remoteTs = rem
      ? normalizeTimestamp(o.remoteUpdatedAt !== undefined ? o.remoteUpdatedAt : rem.updatedAt)
      : 0;
    const localReset = normalizeTimestamp(loc.resetAt);
    const remoteReset = rem ? normalizeTimestamp(rem.resetAt) : 0;

    const emptyOpts = Object.assign({ errorBookKey: ebKey, stateKey: stKey }, o.emptyOpts || {});
    const localEmpty = isSnapshotEmpty(loc, emptyOpts);
    const remoteEmpty = !rem || isSnapshotEmpty(rem, emptyOpts);

    // 1. resetAt 仲裁（測試帳號跨裝置歸零）
    if (rem && remoteReset > 0 && remoteReset > localReset && remoteReset >= localTs) {
      const resetState = cloneStateMap(rem[stKey]);
      const resetEB = deriveErrorBook(resetState);
      const data = Object.assign({}, clonePlainObject(rem), {
        [stKey]: resetState,
        [ebKey]: resetEB,
        updatedAt: Math.max(remoteTs, remoteReset),
        resetAt: remoteReset
      });
      return {
        action: 'pull',
        reason: 'remote_reset',
        data,
        mistakeState: resetState,
        errorBook: resetEB,
        updatedAt: data.updatedAt
      };
    }
    if (localReset > 0 && localReset > remoteReset && localReset >= remoteTs) {
      const resetState = cloneStateMap(loc[stKey]);
      const resetEB = deriveErrorBook(resetState);
      const data = Object.assign({}, clonePlainObject(loc), {
        [stKey]: resetState,
        [ebKey]: resetEB,
        updatedAt: Math.max(localTs, localReset),
        resetAt: localReset
      });
      return {
        action: 'push',
        reason: 'local_reset',
        data,
        mistakeState: resetState,
        errorBook: resetEB,
        updatedAt: data.updatedAt
      };
    }

    // 2. 空本機 / 空雲端守衛
    if (!rem || remoteEmpty) {
      if (localEmpty) {
        return {
          action: 'noop',
          reason: 'both_empty',
          data: Object.assign({}, clonePlainObject(loc), { [stKey]: {}, [ebKey]: [], updatedAt: localTs }),
          mistakeState: {},
          errorBook: [],
          updatedAt: localTs
        };
      }
      const locState = bootstrapMistakeState(loc, null, o);
      const locEB = deriveErrorBook(locState);
      const data = Object.assign({}, clonePlainObject(loc), {
        [stKey]: locState,
        [ebKey]: locEB,
        updatedAt: localTs
      });
      return {
        action: 'push',
        reason: 'init_cloud',
        data,
        mistakeState: locState,
        errorBook: locEB,
        updatedAt: localTs
      };
    }

    if (localEmpty && !remoteEmpty && !o.allowEmptyPush) {
      const remState = hasAnyKeys(rem[stKey])
        ? cloneStateMap(rem[stKey])
        : bootstrapMistakeState({}, rem, Object.assign({}, o, { localUpdatedAt: 0, remoteUpdatedAt: remoteTs }));
      const remEB = deriveErrorBook(remState);
      const data = Object.assign({}, clonePlainObject(rem), {
        [stKey]: remState,
        [ebKey]: remEB,
        updatedAt: remoteTs
      });
      return {
        action: 'pull',
        reason: 'guard_empty_local',
        data,
        mistakeState: remState,
        errorBook: remEB,
        updatedAt: remoteTs
      };
    }

    // 3. 正式雙向 CRDT 合併
    const mergedState = bootstrapMistakeState(loc, rem, o);
    const mergedEB = deriveErrorBook(mergedState);
    // 嚴格保真 updatedAt，絕不硬寫 Date.now()
    const mergedUpdatedAt = Math.max(localTs, remoteTs);
    const mergedResetAt = Math.max(localReset, remoteReset);

    const mergedData = Object.assign({}, clonePlainObject(rem), clonePlainObject(loc), {
      [stKey]: mergedState,
      [ebKey]: mergedEB,
      updatedAt: mergedUpdatedAt
    });
    if (mergedResetAt > 0) mergedData.resetAt = mergedResetAt;

    let changedLocal = !statesEqual(cloneStateMap(loc[stKey]), mergedState) ||
      !arraysEqual(normalizeIdList(loc[ebKey]).sort(), mergedEB);
    let changedRemote = !statesEqual(cloneStateMap(rem[stKey]), mergedState) ||
      !arraysEqual(normalizeIdList(rem[ebKey]).sort(), mergedEB);

    for (const ck of countKeys) {
      const hasLoc = ck in loc;
      const hasRem = ck in rem;
      if (!hasLoc && !hasRem) continue;
      const mergedMap = mergeCountsMax(loc[ck], rem[ck]);
      mergedData[ck] = mergedMap;
      if (!mapsEqual(loc[ck], mergedMap)) changedLocal = true;
      if (!mapsEqual(rem[ck], mergedMap)) changedRemote = true;
    }

    if (changedLocal && changedRemote) {
      return {
        action: 'merge_push',
        reason: 'crdt_merge',
        data: mergedData,
        mistakeState: mergedState,
        errorBook: mergedEB,
        updatedAt: mergedUpdatedAt
      };
    }
    if (changedLocal) {
      return {
        action: 'pull',
        reason: 'remote_newer',
        data: mergedData,
        mistakeState: mergedState,
        errorBook: mergedEB,
        updatedAt: mergedUpdatedAt
      };
    }
    if (changedRemote) {
      return {
        action: 'push',
        reason: 'local_newer',
        data: mergedData,
        mistakeState: mergedState,
        errorBook: mergedEB,
        updatedAt: mergedUpdatedAt
      };
    }
    return {
      action: 'noop',
      reason: 'in_sync',
      data: mergedData,
      mistakeState: mergedState,
      errorBook: mergedEB,
      updatedAt: mergedUpdatedAt
    };
  }

  /**
   * 版本化數值計數器（供 g1_spelling streakState 使用）
   * 結構：{ [id]: { v: Number, val: Number, ts: Number } }
   */
  function bumpVersionedCounter(stateMap, id, nextVal, nowTs) {
    const out = {};
    if (isPlainObject(stateMap)) {
      for (const k of Object.keys(stateMap)) {
        const cur = stateMap[k];
        if (isPlainObject(cur)) {
          out[k] = {
            v: Math.max(0, Math.floor(Number(cur.v) || 0)),
            val: Number(cur.val) || 0,
            ts: normalizeTimestamp(cur.ts)
          };
        }
      }
    }
    const key = String(id || '').trim();
    if (!key) return out;
    const prev = out[key] || { v: 0, val: 0, ts: 0 };
    const ts = normalizeTimestamp(nowTs) || Date.now();
    out[key] = {
      v: prev.v + 1,
      val: Number(nextVal) || 0,
      ts: Math.max(ts, prev.ts)
    };
    return out;
  }

  function mergeVersionedCounters(localMap, remoteMap) {
    const loc = isPlainObject(localMap) ? localMap : {};
    const rem = isPlainObject(remoteMap) ? remoteMap : {};
    const out = {};
    const keys = new Set([...Object.keys(loc), ...Object.keys(rem)]);
    for (const k of keys) {
      const a = isPlainObject(loc[k]) ? {
        v: Math.max(0, Math.floor(Number(loc[k].v) || 0)),
        val: Number(loc[k].val) || 0,
        ts: normalizeTimestamp(loc[k].ts)
      } : null;
      const b = isPlainObject(rem[k]) ? {
        v: Math.max(0, Math.floor(Number(rem[k].v) || 0)),
        val: Number(rem[k].val) || 0,
        ts: normalizeTimestamp(rem[k].ts)
      } : null;
      if (!a && b) {
        out[k] = b;
      } else if (a && !b) {
        out[k] = a;
      } else if (a && b) {
        if (b.v > a.v) out[k] = b;
        else if (a.v > b.v) out[k] = a;
        else if (b.ts > a.ts) out[k] = b;
        else if (a.ts > b.ts) out[k] = a;
        else out[k] = a.val <= b.val ? a : b;
      }
    }
    return out;
  }

  function deriveCounterMap(versionedMap) {
    const out = {};
    if (!isPlainObject(versionedMap)) return out;
    for (const k of Object.keys(versionedMap)) {
      if (isPlainObject(versionedMap[k])) {
        out[k] = Number(versionedMap[k].val) || 0;
      }
    }
    return out;
  }

  /**
   * 劍橋 KET netErrors 墓碑式更新：
   * - 永不 delete key
   * - count 歸零保留 { ...item, count: 0, v, timestamp }
   * - 每次加減次皆遞增 v 並更新 timestamp / lastUpdated
   */
  function getNetErrorTs(item) {
    if (!isPlainObject(item)) return 0;
    const t1 = normalizeTimestamp(item.timestamp);
    if (t1 > 0) return t1;
    return normalizeTimestamp(item.lastUpdated);
  }

  function bumpNetError(netErrors, key, deltaOrPatch, nowTs) {
    const out = clonePlainObject(netErrors);
    const k = String(key || '').trim();
    if (!k) return out;
    const cur = isPlainObject(out[k]) ? Object.assign({}, out[k]) : null;
    const ts = normalizeTimestamp(nowTs) || Date.now();
    const prevV = cur ? Math.max(0, Math.floor(Number(cur.v) || 0)) : 0;
    const prevTs = cur ? getNetErrorTs(cur) : 0;
    const nextTs = Math.max(ts, prevTs);
    const nextIso = new Date(nextTs).toISOString();

    let nextItem;
    if (typeof deltaOrPatch === 'number') {
      const prevCount = cur ? Math.max(0, Number(cur.count) || 0) : 0;
      const nextCount = Math.max(0, prevCount + deltaOrPatch);
      nextItem = Object.assign({}, cur || { id: k }, {
        count: nextCount,
        v: prevV + 1,
        timestamp: nextTs,
        lastUpdated: nextIso
      });
    } else if (isPlainObject(deltaOrPatch)) {
      const nextCount = deltaOrPatch.count !== undefined
        ? Math.max(0, Number(deltaOrPatch.count) || 0)
        : (cur ? Math.max(0, Number(cur.count) || 0) : 0);
      nextItem = Object.assign({}, cur || { id: k }, deltaOrPatch, {
        count: nextCount,
        v: prevV + 1,
        timestamp: nextTs,
        lastUpdated: nextIso
      });
    } else {
      return out;
    }

    out[k] = nextItem;
    return out;
  }

  function mergeNetErrors(localMap, remoteMap) {
    const loc = isPlainObject(localMap) ? localMap : {};
    const rem = isPlainObject(remoteMap) ? remoteMap : {};
    const out = {};
    const keys = new Set([...Object.keys(loc), ...Object.keys(rem)]);
    for (const k of keys) {
      const a = isPlainObject(loc[k]) ? loc[k] : null;
      const b = isPlainObject(rem[k]) ? rem[k] : null;
      if (!a && b) {
        out[k] = Object.assign({}, b);
        continue;
      }
      if (a && !b) {
        out[k] = Object.assign({}, a);
        continue;
      }
      if (!a && !b) continue;

      const va = Math.max(0, Math.floor(Number(a.v) || 0));
      const vb = Math.max(0, Math.floor(Number(b.v) || 0));
      const ta = getNetErrorTs(a);
      const tb = getNetErrorTs(b);

      if (vb > va) {
        out[k] = Object.assign({}, b);
      } else if (va > vb) {
        out[k] = Object.assign({}, a);
      } else if (tb > ta) {
        out[k] = Object.assign({}, b);
      } else if (ta > tb) {
        out[k] = Object.assign({}, a);
      } else {
        // 同 v 同 ts：count 較小者（0 墓碑）優先，確保交換律與結合律
        const ca = Math.max(0, Number(a.count) || 0);
        const cb = Math.max(0, Number(b.count) || 0);
        out[k] = Object.assign({}, cb <= ca ? b : a);
      }
    }
    return out;
  }

  return {
    VERSION,
    normalizeTimestamp,
    mergeCountsMax,
    isSnapshotEmpty,
    addMistake,
    removeMistake,
    deriveErrorBook,
    mergeMistakeState,
    bootstrapMistakeState,
    syncMistakePayload,
    bumpVersionedCounter,
    mergeVersionedCounters,
    deriveCounterMap,
    bumpNetError,
    mergeNetErrors
  };
});
