const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '../..');

test('extension links to its privacy policy and matches the task version', () => {
    const extension = JSON.parse(fs.readFileSync(path.join(root, 'vss-extension.json'), 'utf8'));
    const task = JSON.parse(fs.readFileSync(path.join(root, 'GetPostmanData/task.json'), 'utf8'));
    const policyUrl = new URL(extension.links.privacypolicy.uri);
    const prefix = '/jeffpriz/get-postman-scripts/blob/main/';

    assert.equal(policyUrl.origin, 'https://github.com');
    assert.ok(policyUrl.pathname.startsWith(prefix));
    assert.equal(policyUrl.pathname.slice(prefix.length), 'PRIVACY-POLICY.md');
    assert.ok(fs.existsSync(path.join(root, 'PRIVACY-POLICY.md')));
    assert.equal(extension.version, [task.version.Major, task.version.Minor, task.version.Patch].join('.'));
});
