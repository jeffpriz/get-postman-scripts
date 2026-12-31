const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const taskDirectory = process.env.TASK_DIRECTORY || path.resolve(__dirname, '..');

test('declares both supported handlers using the Postman entry point', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(taskDirectory, 'task.json'), 'utf8'));
    assert.equal(manifest.minimumAgentVersion, '4.248.0');
    assert.deepEqual(Object.keys(manifest.execution).sort(), ['Node20_1', 'Node24']);
    for (const handler of Object.values(manifest.execution)) {
        assert.equal(handler.target, './dist/taskEntry.js');
        assert.ok(fs.existsSync(path.join(taskDirectory, handler.target)));
    }
});

for (const downloadEnvironments of [false, true]) {
    test(`downloads collections with environments ${downloadEnvironments ? 'enabled' : 'disabled'}`, (t) => {
        const output = fs.mkdtempSync(path.join(os.tmpdir(), 'postman-task-'));
        t.after(() => fs.rmSync(output, { recursive: true, force: true }));
        const result = spawnSync(process.execPath, [
            '--require', path.join(__dirname, 'mock-postman.js'),
            path.join(taskDirectory, 'dist/taskEntry.js')
        ], {
            encoding: 'utf8',
            timeout: 10000,
            cwd: output,
            env: {
                ...process.env,
                INPUT_APIKEY: 'test-key',
                INPUT_FILELOCATION: `${output}/`,
                INPUT_PAUSEDURATION: '0',
                INPUT_DOWNLOADENVIRONMENTS: String(downloadEnvironments),
                INPUT_ENVIRONMENTFOLDER: 'environments/'
            }
        });
        assert.equal(result.error, undefined);
        assert.equal(result.status, 0, result.stderr);
        assert.doesNotMatch(result.stdout, /##vso\[task\.complete result=Failed/);
        const read = (file) => JSON.parse(fs.readFileSync(path.join(output, file), 'utf8'));
        assert.deepEqual(read('collectionlist.json'), {
            collections: [{ name: 'Example', uid: 'collection-id' }]
        });
        assert.deepEqual(read('Example.json'), {
            collection: { info: { name: 'Example' }, item: [{ name: 'Request', values: [1, 2] }] }
        });
        if (downloadEnvironments) {
            assert.deepEqual(read('environments/environments.json'), {
                environments: [{ name: 'Local', uid: 'environment-id' }]
            });
            assert.deepEqual(read('environments/Local.json'), {
                environment: { name: 'Local', values: [{ key: 'host', value: 'localhost' }] }
            });
        } else {
            assert.equal(fs.existsSync(path.join(output, 'environments')), false);
        }
    });
}
