import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const sdk = fileURLToPath(new URL('../packages/typescript/', import.meta.url));
const { operationCount } = await import('./spec-operations.mjs');
// Check real package exports, rather than importing source files directly.
const integrations = spawnSync(process.execPath, ['--input-type=module', '-e', `
  import assert from 'node:assert/strict';
  import { Relevate } from '@relevate/sdk';
  import * as react from '@relevate/sdk/react-query';
  import * as vue from '@relevate/sdk/vue-query';
  import { handlers } from '@relevate/sdk/mocks';
  import { createContact } from '@relevate/sdk/fixtures';
  assert.equal(handlers.length, ${operationCount});
  assert.equal(typeof createContact().id, 'string');
  assert.equal(typeof Relevate, 'function');
  for (const helpers of [react, vue]) {
    assert.equal(typeof helpers.useListCrmObjects, 'function');
    assert.equal(typeof helpers.useSendEmail, 'function');
    assert.deepEqual(helpers.listCrmObjectsQueryKey({}), ['listCrmObjects', 'default', { path: undefined, query: undefined, querystring: undefined, body: undefined }]);
  }
`], { cwd: sdk, encoding: 'utf8' });
assert.equal(integrations.status, 0, integrations.stderr);
// Core must also load with no framework dependencies installed.
const isolated = mkdtempSync(path.join(tmpdir(), 'relevate-core-'));
try {
  cpSync(path.join(sdk, 'package.json'), path.join(isolated, 'package.json'));
  cpSync(path.join(sdk, 'dist'), path.join(isolated, 'dist'), { recursive: true });
  const core = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import assert from 'node:assert/strict';
    import { Relevate } from '@relevate/sdk';
    const sdk = new Relevate({ baseUrl: 'https://example.com' });
    assert.ok(sdk.crm.objects && sdk.email.sends && sdk.email.contacts && sdk.email.templates && sdk.webhooks.listDeliveries);
    let captured;
    const sending = new Relevate({ baseUrl: 'https://example.com', apiKey: 'test', retry: false,
      fetch: async (input, init) => {
        captured = new Request(input, init);
        return Response.json({ id: 'email-template-check' }, { status: 202 });
      }
    });
    const body = { to: 'member@example.com', template: { id: 'order-shipped', version: 1, variables: { order: { number: 'A-1', total: 42 } } } };
    const result = await sending.email.sends.send({ body, headers: { 'Idempotency-Key': 'order-A-1' } });
    assert.equal(captured.url, 'https://example.com/email/emails');
    assert.equal(captured.headers.get('Idempotency-Key'), 'order-A-1');
    assert.deepEqual(await captured.json(), body);
    assert.equal(result.id, 'email-template-check');

    // A webhook from Relevate: Standard Webhooks headers, checked and typed.
    // The vector Poolster's verifiers are tested with, signed as Relevate signs.
    const { verifyRelevateWebhook, WebhookVerificationError } = await import('@relevate/sdk');
    const { createHmac } = await import('node:crypto');
    const secret = 'whsec_MDEyMzQ1Njc4OWFiY2RlZmdoaWprbG1u';
    const event = JSON.stringify({ id: 'evt_1', type: 'crm.record.created', version: 1, data: { record_id: 'rec_1' } });
    const t = Math.floor(Date.now() / 1000);
    const sign = (key, id, body) => 'v1,' + createHmac('sha256', Buffer.from(key.slice(6), 'base64')).update(id + '.' + t + '.' + body).digest('base64');
    const headers = new Headers({ 'webhook-id': 'evt_1', 'webhook-timestamp': String(t), 'webhook-signature': sign(secret, 'evt_1', event), 'Relevate-Event': 'crm.record.created' });
    const verified = await verifyRelevateWebhook(event, headers, secret);
    assert.equal(verified.type, 'crm.record.created');
    assert.equal(verified.data.record_id, 'rec_1');
    // Node's plain header objects, and a rotation's second secret, work too.
    const other = 'whsec_' + Buffer.alloc(32, 7).toString('base64');
    const plainHeaders = Object.fromEntries(headers);
    assert.equal((await verifyRelevateWebhook(new TextEncoder().encode(event), plainHeaders, [other, secret])).id, 'evt_1');
    await assert.rejects(verifyRelevateWebhook(event.replace('rec_1', 'rec_2'), headers, secret), WebhookVerificationError);
    await assert.rejects(verifyRelevateWebhook(event, headers, other), WebhookVerificationError);
  `], { cwd: isolated, encoding: 'utf8' });
  assert.equal(core.status, 0, core.stderr);
} finally {
  rmSync(isolated, { recursive: true, force: true });
}
console.log('Core SDK loads without frameworks; React and Vue package exports work; webhooks verify and type.');
