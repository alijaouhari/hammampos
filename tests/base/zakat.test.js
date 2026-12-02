'use strict';
/** Zakat: 2.5% of each day's income; set aside only once the day is over; late tickets leave a remainder. */
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { newStorage, cleanup, cleanupAll } = require('./helpers');
after(() => cleanupAll());

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
let serial = 1;
const sell = (s, price, date, time = '10:00:00', refunded = false) => s.db.run(
  `INSERT INTO tickets (serial_number, year, category_id, category_name, price, date, time, timestamp, refunded_at)
   VALUES (?, 2026, 1, 'ر', ?, ?, ?, ?, ?)`, [serial++, price, date, time, date + ' ' + time, refunded ? date + ' 11:00:00' : null]);

test('today and future days cannot be set aside; a past day can, with its amount', async () => {
  const s = await newStorage();
  try {
    sell(s, 1000, day(-1)); sell(s, 400, day(0));
    assert.equal(s.setZakatDay(day(0), true).success, false);
    assert.equal(s.setZakatDay(day(1), true).success, false);
    assert.equal(s.setZakatDay('bad', true).success, false);
    const r = s.setZakatDay(day(-1), true);
    assert.deepEqual([r.success, r.amount], [true, 25]);
    const h = s.getZakatDaysHistory();
    const y = h.find(x => x.date === day(-1)), t = h.find(x => x.date === day(0));
    assert.deepEqual([y.status, y.aside, y.remaining, y.canTick], ['done', 25, 0, true]);
    assert.deepEqual([t.status, t.remaining, t.canTick, t.today], ['none', 10, false, true]);
    assert.equal(s.setZakatDay(day(0), false).success, true); // unticking is always allowed
  } finally { cleanup(s); }
});

test('a ticket added after the tick leaves a remainder; ticking again sets aside the rest', async () => {
  const s = await newStorage();
  try {
    sell(s, 1000, day(-2));
    s.setZakatDay(day(-2), true);
    sell(s, 200, day(-2), '18:00:00'); // late ticket for that day
    let d = s.getZakatDaysHistory().find(x => x.date === day(-2));
    assert.deepEqual([d.status, d.zakat, d.aside, d.remaining], ['partial', 30, 25, 5]);
    assert.equal(s.getZakatRemaining(day(-2), day(-2)), 5);
    s.setZakatDay(day(-2), true);
    d = s.getZakatDaysHistory().find(x => x.date === day(-2));
    assert.deepEqual([d.status, d.remaining], ['done', 0]);
    // a refund after the tick: more was set aside than due, nothing owed
    sell(s, 500, day(-3)); s.setZakatDay(day(-3), true);
    s.db.run("UPDATE tickets SET refunded_at = ? WHERE date = ?", [day(-3) + ' 12:00:00', day(-3)]);
    sell(s, 100, day(-3));
    assert.equal(s.getZakatDaysHistory().find(x => x.date === day(-3)).status, 'done');
  } finally { cleanup(s); }
});

test('old ticks without an amount: the amount is what the day had at the tick', async () => {
  const s = await newStorage();
  try {
    const d = day(-1);
    sell(s, 585, d, '15:00:00'); sell(s, 127, d, '17:00:00');
    s.db.run('INSERT INTO zakat_days (date, set_aside, set_aside_at, amount) VALUES (?, 1, ?, NULL)', [d, d + 'T15:53:54.282Z']);
    s.save();
    await s.initialize(); // start-up again: runs the migration on the saved file
    const r = s.getZakatDaysHistory().find(x => x.date === d);
    assert.deepEqual([r.status, r.zakat, r.aside, r.remaining], ['partial', 17.8, 14.63, 3.17]);
  } finally { cleanup(s); }
});

test('years and the year filter', async () => {
  const s = await newStorage();
  try {
    sell(s, 100, '2025-12-31'); sell(s, 200, day(-1));
    const thisYear = day(-1).slice(0, 4);
    assert.deepEqual(s.getZakatYears(), [thisYear, '2025'].filter((v, i, a) => a.indexOf(v) === i));
    assert.deepEqual(s.getZakatDaysHistory('2025').map(x => x.date), ['2025-12-31']);
  } finally { cleanup(s); }
});
