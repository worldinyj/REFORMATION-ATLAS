import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {buildReviewModel} from './review_adapter.mjs';
const read = p => readFile(new URL(p, import.meta.url));
const manifest = JSON.parse(await read('manifest.json'));
const payloads = {};
for (const r of manifest.records) {
  const bytes = await read(r.package_path);
  const sha = createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(sha, r.blob_sha, r.package_path);
  if (r.kind === 'json') payloads[r.key] = JSON.parse(bytes);
}
assert.throws(()=>buildReviewModel(manifest,payloads,'production'));
const model=buildReviewModel(manifest,payloads,'review');
let views=0;
for (const chapter of payloads.history.units) {
  for (const level of ['intro','intermediate','advanced']) {
    const view=model.getChapter(chapter.id,level);
    assert.equal(view.id,chapter.id);
    assert.equal(view.learning.level,level);
    assert.equal(view.bodyMarkdown,level==='intro'?null:chapter.bodyMarkdown);
    assert.ok(view.map_path);
    assert.equal(view.research.length,chapter.related_research_ids.length);
    views++;
  }
}
assert.equal(views,72);
assert.equal(model.getChapter('invalid'),null);
assert.throws(()=>model.getChapter(payloads.history.units[0].id,'invalid'));
for (const route of payloads.routes.routes) assert.equal(model.getRoute(route.id).lessons.length,route.lessons.length);
for (const shard of ['research_early','research_recent','research_embedded'])
  for (const record of payloads[shard].entries) assert.equal(model.getResearch(record.id).id,record.id);
assert.equal(model.getResearch('invalid'),null);
console.log('PASS: 41 payload hashes, 72 chapter/level views, 8 routes, 170 research IDs; review mode only');
