import assert from "node:assert/strict";
import test from "node:test";
import { countsTowardsCapacity, normalizeRegistrationInput, validateEventBasics, validateEventImageUrl } from "../convex/rules.ts";

test("event rules reject invalid capacity and deadline",()=>{
  assert.throws(()=>validateEventBasics("2026-12-10T10:00:00Z",undefined,0),/Capacity/);
  assert.throws(()=>validateEventBasics("2026-12-10T10:00:00Z","2026-12-11T10:00:00Z",10),/before/);
  assert.doesNotThrow(()=>validateEventBasics("2026-12-10T10:00:00Z","2026-12-09T10:00:00Z",10));
});
test("event images must use valid HTTPS URLs when provided",()=>{
  assert.doesNotThrow(()=>validateEventImageUrl(undefined));
  assert.doesNotThrow(()=>validateEventImageUrl("https://images.example.edu/event.jpg"));
  assert.throws(()=>validateEventImageUrl("http://images.example.edu/event.jpg"),/HTTPS/);
  assert.throws(()=>validateEventImageUrl("not-a-url"),/valid HTTPS/);
});
test("registration input is normalized and required",()=>{
  assert.deepEqual(normalizeRegistrationInput(" Ada "," ADA@Example.COM "," 42 "),{name:"Ada",email:"ada@example.com",studentId:"42"});
  assert.throws(()=>normalizeRegistrationInput("","ada@example.com","42"),/required/);
});
test("capacity accounting excludes rejected and cancelled rows",()=>{
  assert.equal(countsTowardsCapacity("registered"),true);
  assert.equal(countsTowardsCapacity("approved"),true);
  assert.equal(countsTowardsCapacity("attended"),true);
  assert.equal(countsTowardsCapacity("rejected"),false);
  assert.equal(countsTowardsCapacity("cancelled"),false);
});
