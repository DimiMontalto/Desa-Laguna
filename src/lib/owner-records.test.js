import { test } from "node:test";
import assert from "node:assert/strict";
import { ownerRecordFor } from "./owner-records.js";
const records = JSON.stringify({
  "one@example.test": { active: true, userId: "one", name: "One", villas: [{name: "Villa 1", progress: 50, currency:"USD", payments:[{label:"Deposit", amount:100, paidAmount:100, status:"paid"}]}] },
  "two@example.test": { active: true, userId: "two", name: "Two", villas:[{name:"Villa 2", progress:-1, payments:[{amount:-4,status:"wrong"}]}] },
  "disabled@example.test": { active:false, userId:"disabled" },
});
test("anonymous, unlisted, disabled and mismatched identities get no data", () => {
  for (const identity of [null, {id:"one"}, {email:"one@example.test"}, {id:"two",email:"one@example.test"}, {id:"unknown",email:"unknown@example.test"}, {id:"disabled",email:"disabled@example.test"}]) assert.equal(ownerRecordFor(identity,records),null);
});
test("each authenticated owner receives only their own villas", () => {
  const one=ownerRecordFor({id:"one",email:"ONE@example.test"},records);
  const two=ownerRecordFor({id:"two",email:"two@example.test"},records);
  assert.equal(one.villas.length,1); assert.equal(one.villas[0].name,"Villa 1"); assert.equal(one.villas[0].payments[0].paidAmount,100);
  assert.equal(two.villas[0].name,"Villa 2"); assert.equal(two.villas[0].progress,null); assert.equal(two.villas[0].payments[0].amount,null); assert.equal(two.villas[0].payments[0].status,"pending");
  assert.equal("userId" in one,false);
});
test("missing configuration denies access; malformed configuration fails closed", () => {
  assert.equal(ownerRecordFor({id:"one",email:"one@example.test"},""),null);
  assert.throws(()=>ownerRecordFor({id:"one",email:"one@example.test"},"[]"));
  assert.throws(()=>ownerRecordFor({id:"one",email:"one@example.test"},"{"));
});
